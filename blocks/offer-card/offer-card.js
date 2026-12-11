function setCardSemantics(block) {
  const label = block.querySelector(':scope > div:first-child > div:first-child');
  const title = block.querySelector(':scope > div:nth-child(2) > div:first-child');
  const rate = block.querySelector(':scope > div:nth-child(3) > div:first-child');
  const description = block.querySelector(':scope > div:nth-child(4) > div:first-child');
  const action = block.querySelector(':scope > div:nth-child(5) > div:first-child');

  if (label) label.classList.add('offer-card-label');
  if (title) title.classList.add('offer-card-title');
  if (rate) rate.classList.add('offer-card-rate');
  if (description) description.classList.add('offer-card-description');
  if (action) action.classList.add('offer-card-action');

  block.setAttribute('aria-label', title?.textContent.trim() || 'Lending offer');
}

export default function decorate(block) {
  block.classList.add('offer-card-content');
  setCardSemantics(block);
}
