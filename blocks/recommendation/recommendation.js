export default function decorate(block) {
  block.setAttribute('aria-label', 'Personalized recommendation');
  block.querySelectorAll(':scope > div').forEach((row) => {
    row.classList.add('recommendation-row');
  });
}
