export default function decorate(block) {
  block.setAttribute('aria-label', 'Financial disclosures');
  block.querySelectorAll(':scope > div').forEach((row) => {
    row.classList.add('disclosure-item');
  });
}
