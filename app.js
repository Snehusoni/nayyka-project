
    // Simple Alert for Add to Cart
    const buttons = document.querySelectorAll('.product-card button');
    buttons.forEach(btn => {
      btn.addEventListener('click', () => {
        alert('Product added to cart! 🛍️');
      });
    });
