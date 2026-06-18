// Shop Filtering Logic

document.addEventListener('DOMContentLoaded', () => {
  const filterBtns = document.querySelectorAll('.filter-btn');
  const productCards = document.querySelectorAll('.product-card');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      // Remove active class from all
      filterBtns.forEach(b => {
        b.classList.remove('bg-brand-charcoal', 'text-brand-cream');
        b.classList.add('bg-brand-cream', 'text-brand-charcoal', 'border-gray-200');
      });
      
      // Add active class to clicked
      btn.classList.remove('bg-brand-cream', 'text-brand-charcoal', 'border-gray-200');
      btn.classList.add('bg-brand-charcoal', 'text-brand-cream');

      const filterValue = btn.getAttribute('data-filter');

      productCards.forEach(card => {
        if (filterValue === 'all') {
          card.style.display = 'block';
          // trigger reflow for animation
          setTimeout(() => { card.style.opacity = '1'; }, 10);
        } else {
          const category = card.getAttribute('data-category') || '';
          const occasion = card.getAttribute('data-occasion') || '';
          
          if (category.includes(filterValue) || occasion.includes(filterValue)) {
            card.style.display = 'block';
            setTimeout(() => { card.style.opacity = '1'; }, 10);
          } else {
            card.style.opacity = '0';
            setTimeout(() => { card.style.display = 'none'; }, 300);
          }
        }
      });
    });
  });
});
