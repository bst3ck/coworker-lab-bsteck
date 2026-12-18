import { loadCSS } from './aem.js';

const TRUE_VALUES = new Set(['true', 'yes', 'on', '1']);
let modalState;

function isEggEnabled(value) {
  return value === true || TRUE_VALUES.has(String(value).trim().toLowerCase());
}

function isYouTubeHost(hostname) {
  return hostname === 'youtu.be'
    || hostname === 'youtube.com'
    || hostname === 'www.youtube.com'
    || hostname === 'm.youtube.com';
}

function extractId(value) {
  return /^[a-zA-Z0-9_-]{11}$/.test(value) ? value : null;
}

export function parseYouTubeId(input) {
  const value = String(input || '').trim();
  if (!value) return null;

  const bareId = extractId(value);
  if (bareId) return bareId;

  let url;
  try {
    url = new URL(value);
  } catch {
    return null;
  }

  if (!['http:', 'https:'].includes(url.protocol) || !isYouTubeHost(url.hostname)) {
    return null;
  }

  if (url.hostname === 'youtu.be') {
    return extractId(url.pathname.split('/').filter(Boolean)[0] || '');
  }

  const parts = url.pathname.split('/').filter(Boolean);
  if (url.pathname === '/watch') {
    return extractId(url.searchParams.get('v') || '');
  }
  if (parts[0] === 'embed') {
    return extractId(parts[1] || '');
  }
  return null;
}

function trapFocus(event, modal) {
  if (event.key !== 'Tab') return;

  const focusable = [...modal.querySelectorAll(
    'button:not([disabled]), a[href], iframe, [tabindex]:not([tabindex="-1"])',
  )];
  if (!focusable.length) return;

  const first = focusable[0];
  const last = focusable[focusable.length - 1];
  if (event.shiftKey && document.activeElement === first) {
    event.preventDefault();
    last.focus();
  } else if (!event.shiftKey && document.activeElement === last) {
    event.preventDefault();
    first.focus();
  }
}

function closeModal() {
  if (!modalState) return;

  const {
    modal,
    iframe,
    trigger,
    isNativeDialog,
  } = modalState;
  iframe?.removeAttribute('src');
  if (isNativeDialog && modal.open) modal.close();
  else modal.hidden = true;

  if (trigger?.isConnected) trigger.focus();
  modalState.trigger = null;
}

function createModal() {
  const existing = document.querySelector('.video-modal');
  if (existing) {
    const iframe = existing.querySelector('iframe');
    const closeButton = existing.querySelector('.video-modal-close');
    const continueLink = existing.querySelector('.video-modal-continue');
    const videoWrapper = existing.querySelector('.video-modal-video');
    modalState = {
      modal: existing,
      iframe,
      closeButton,
      continueLink,
      videoWrapper,
      trigger: null,
      isNativeDialog: existing.tagName === 'DIALOG',
    };
    return modalState;
  }

  const supportsDialog = typeof document.createElement('dialog').showModal === 'function';
  const modal = document.createElement(supportsDialog ? 'dialog' : 'div');
  modal.className = 'video-modal';
  modal.setAttribute('aria-label', 'Video');
  if (!supportsDialog) {
    modal.setAttribute('role', 'dialog');
    modal.setAttribute('aria-modal', 'true');
    modal.setAttribute('tabindex', '-1');
    modal.classList.add('video-modal-fallback');
  }

  const panel = document.createElement('div');
  panel.className = 'video-modal-panel';

  const closeButton = document.createElement('button');
  closeButton.type = 'button';
  closeButton.className = 'video-modal-close';
  closeButton.setAttribute('aria-label', 'Close');
  closeButton.textContent = '✕';

  const videoWrapper = document.createElement('div');
  videoWrapper.className = 'video-modal-video';

  const continueLink = document.createElement('a');
  continueLink.className = 'video-modal-continue';
  continueLink.textContent = 'Continue →';

  panel.append(closeButton, videoWrapper, continueLink);
  modal.append(panel);
  document.body.append(modal);

  modalState = {
    modal,
    iframe: null,
    closeButton,
    continueLink,
    videoWrapper,
    trigger: null,
    isNativeDialog: supportsDialog,
  };

  closeButton.addEventListener('click', closeModal);
  modal.addEventListener('click', (event) => {
    if (event.target === modal) closeModal();
  });
  modal.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      event.preventDefault();
      closeModal();
    } else {
      trapFocus(event, modal);
    }
  });
  modal.addEventListener('cancel', (event) => {
    event.preventDefault();
    closeModal();
  });

  return modalState;
}

async function openModal(id, opts, trigger) {
  await loadCSS(`${window.hlx.codeBasePath}/scripts/video-modal.css`);
  const state = modalState || createModal();
  const {
    modal,
    closeButton,
    continueLink,
    videoWrapper,
    isNativeDialog,
  } = state;

  state.trigger = trigger;
  modal.setAttribute('aria-label', opts.title || 'Video');

  if (opts.continueHref) {
    continueLink.href = opts.continueHref;
    continueLink.hidden = false;
  } else {
    continueLink.removeAttribute('href');
    continueLink.hidden = true;
  }

  const iframe = document.createElement('iframe');
  iframe.src = `https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`;
  iframe.allow = 'autoplay; encrypted-media; fullscreen';
  iframe.allowFullscreen = true;
  iframe.title = opts.title || 'Video';
  videoWrapper.replaceChildren(iframe);
  state.iframe = iframe;

  if (isNativeDialog) modal.showModal();
  else modal.hidden = false;
  closeButton.focus();
}

export function enhanceCtaLink(anchor, opts = {}) {
  if (!anchor || !isEggEnabled(opts.easterEgg)) return false;

  const id = parseYouTubeId(opts.videoUrl);
  if (!id) return false;

  anchor.addEventListener('click', (event) => {
    event.preventDefault();
    openModal(id, opts, anchor).catch((error) => {
      // eslint-disable-next-line no-console
      console.error('Unable to open the video modal', error);
    });
  });
  return true;
}
