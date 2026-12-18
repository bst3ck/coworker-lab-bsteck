import { enhanceCtaLink, parseYouTubeId } from '../../scripts/video-modal.js';

function moveText(cell, className) {
  if (!cell?.textContent.trim()) return null;

  const paragraph = document.createElement('p');
  paragraph.className = className;
  const source = cell.childElementCount === 1 && cell.firstElementChild.tagName === 'P'
    ? cell.firstElementChild
    : cell;
  while (source.firstChild) paragraph.append(source.firstChild);
  return paragraph;
}

function createCta(cell) {
  const link = cell?.querySelector('a[href]');
  if (!link) return null;

  link.classList.add('button');
  const container = document.createElement('p');
  container.className = 'button-container';
  container.append(link);
  return container;
}

function isBooleanish(value) {
  return ['true', 'false', 'yes', 'no', 'on', 'off', '1', '0']
    .includes(String(value).trim().toLowerCase());
}

export default function decorate(block) {
  const rows = [...block.children];
  const cells = rows.map((row) => row.firstElementChild);
  const [mediaCell, eyebrowCell, headingCell, subtextCell, ctaCell] = cells;
  const eggValue = cells[5]?.textContent.trim();
  const videoValue = cells[6]?.textContent.trim();
  const hasEggRows = rows.length >= 8
    || (rows.length >= 7 && (isBooleanish(eggValue) || parseYouTubeId(videoValue)));
  const disclosureCell = hasEggRows ? cells[7] : cells[5];
  const easterEgg = hasEggRows ? eggValue : '';
  const videoUrl = hasEggRows ? videoValue : '';

  const media = document.createElement('div');
  media.className = 'promo-hero-media';
  const mediaElement = mediaCell?.querySelector('picture, img');
  if (mediaElement) media.append(mediaElement);

  const content = document.createElement('div');
  content.className = 'promo-hero-content';

  const eyebrow = moveText(eyebrowCell, 'promo-hero-eyebrow');
  const heading = headingCell?.querySelector('h1');
  const subtext = moveText(subtextCell, 'promo-hero-subtext');
  const cta = createCta(ctaCell);
  const disclosure = moveText(disclosureCell, 'promo-hero-disclaimer');

  [eyebrow, heading, subtext, cta, disclosure]
    .filter(Boolean)
    .forEach((element) => content.append(element));

  const ctaAnchor = cta?.querySelector('a[href]');
  if (ctaAnchor) {
    enhanceCtaLink(ctaAnchor, {
      easterEgg,
      videoUrl,
      continueHref: ctaAnchor.getAttribute('href'),
      title: heading?.textContent.trim(),
    });
  }

  block.replaceChildren(media, content);
}
