export default function decorate(block) {
  block.setAttribute('role', 'note');
  block.setAttribute('aria-label', 'Fictional bank notice');
  block.classList.add('disclaimer-banner-content');
}
