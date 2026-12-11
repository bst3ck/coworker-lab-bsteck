export default function decorate(block) {
  block.querySelectorAll(':scope > div').forEach((step, index) => {
    step.classList.add('how-it-works-step');
    step.setAttribute('aria-label', `Step ${index + 1}`);
    const heading = step.querySelector('h2, h3, h4');
    if (heading) heading.classList.add('how-it-works-title');
  });
}
