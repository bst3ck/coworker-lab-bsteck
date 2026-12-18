import { enhanceCtaLink } from '../../scripts/video-modal.js';

function readRows(block) {
  const values = {};
  [...block.children].forEach((row) => {
    const labelCell = row.firstElementChild;
    const valueCell = labelCell?.nextElementSibling;
    const label = labelCell?.textContent.trim().toLowerCase();
    if (!label || !valueCell) return;

    const link = valueCell.querySelector('a[href]');
    values[label] = link?.getAttribute('href') || valueCell.textContent.trim();
  });
  return values;
}

export default function decorate(block) {
  const values = readRows(block);
  if (!values.label || !values.link) return;

  const anchor = document.createElement('a');
  anchor.className = 'button';
  anchor.href = values.link;
  anchor.textContent = values.label;

  const container = document.createElement('p');
  container.className = 'button-container';
  container.append(anchor);

  enhanceCtaLink(anchor, {
    easterEgg: values['easter egg'],
    videoUrl: values.video,
    continueHref: values.link,
    title: values.label,
  });

  block.replaceChildren(container);
}
