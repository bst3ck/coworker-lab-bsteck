export default function decorate(block) {
  block.setAttribute('aria-label', 'Demo testimonial');
  block.querySelectorAll(':scope > div').forEach((row) => {
    row.classList.add('testimonial-row');
  });
}
