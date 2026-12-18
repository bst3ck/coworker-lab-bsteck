import { createOptimizedPicture } from '../../scripts/aem.js';
import { enhanceCtaLink } from '../../scripts/video-modal.js';

// Easter egg metadata uses labeled paragraphs in a card body:
// Easter Egg: true
// Video: https://youtu.be/ID
function extractEggData(cardBody) {
  const data = { easterEgg: '', videoUrl: '' };
  [...cardBody.querySelectorAll('p')].forEach((paragraph) => {
    const text = paragraph.textContent.trim();
    const [, eggValue] = text.match(/^Easter Egg:\s*(.*)$/i) || [];
    const [, videoValue] = text.match(/^Video:\s*(.*)$/i) || [];
    if (eggValue !== undefined) data.easterEgg = eggValue;
    if (videoValue !== undefined) data.videoUrl = videoValue;
    if (eggValue !== undefined || videoValue !== undefined) paragraph.remove();
  });
  return data;
}

export default function decorate(block) {
  /* change to ul, li */
  const ul = document.createElement('ul');
  [...block.children].forEach((row) => {
    const li = document.createElement('li');
    while (row.firstElementChild) li.append(row.firstElementChild);
    [...li.children].forEach((div) => {
      if (div.children.length === 1 && div.querySelector('picture')) div.className = 'cards-card-image';
      else div.className = 'cards-card-body';
    });

    const cardBody = li.querySelector('.cards-card-body');
    if (cardBody) {
      const { easterEgg, videoUrl } = extractEggData(cardBody);
      const anchor = cardBody.querySelector('a[href]');
      const title = cardBody.querySelector('h1, h2, h3, h4, h5, h6')?.textContent.trim();
      if (anchor) {
        enhanceCtaLink(anchor, {
          easterEgg,
          videoUrl,
          continueHref: anchor.getAttribute('href'),
          title,
        });
      }
    }
    ul.append(li);
  });
  ul.querySelectorAll('picture > img').forEach((img) => img.closest('picture').replaceWith(createOptimizedPicture(img.src, img.alt, false, [{ width: '750' }])));
  block.replaceChildren(ul);
}
