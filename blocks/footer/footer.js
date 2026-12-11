import { getMetadata } from '../../scripts/aem.js';
import { loadFragment } from '../fragment/fragment.js';

/**
 * loads and decorates the footer
 * @param {Element} block The footer block element
 */
export default async function decorate(block) {
  // load footer as fragment
  const footerMeta = getMetadata('footer');
  const footerPath = footerMeta ? new URL(footerMeta, window.location).pathname : '/footer';
  const fragment = await loadFragment(footerPath);

  // decorate footer DOM
  block.textContent = '';
  const footer = document.createElement('div');
  while (fragment.firstElementChild) footer.append(fragment.firstElementChild);

  if (!footer.querySelector('img')) {
    const logoLink = document.createElement('a');
    logoLink.href = '/';
    logoLink.className = 'footer-logo';
    logoLink.setAttribute('aria-label', 'Meridian Trust Bank home');
    logoLink.innerHTML = `<img src="${window.hlx.codeBasePath}/icons/Meridian_Logo_Reversed.svg" alt="Meridian Trust Bank" width="160" height="48">`;
    footer.prepend(logoLink);
  }

  if (!footer.textContent.includes('fictional institution')) {
    const notice = document.createElement('p');
    notice.className = 'footer-demo-notice disclosure';
    notice.textContent = 'Meridian Trust Bank is a fictional institution created for demonstration purposes only. Products, rates, and testimonials shown are examples and are not available. This is not an offer of credit.';
    footer.append(notice);
  }

  block.append(footer);
}
