export default function decorate(block) {
  block.querySelectorAll(':scope > div').forEach((product) => {
    product.classList.add('product-comparison-item');
  });
}
