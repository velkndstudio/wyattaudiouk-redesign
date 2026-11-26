document.querySelectorAll('.buy-header').forEach((button) => {
  button.addEventListener('click', () => {
    const item = button.parentElement;
    const isOpen = item.classList.contains('is-open');

    // Optional: Uncomment below to close other items when one opens
    
    document.querySelectorAll('.buy-item').forEach((otherItem) => {
      otherItem.classList.remove('is-open');
      otherItem.querySelector('.buy-header').setAttribute('aria-expanded', 'false');
    });
    

    item.classList.toggle('is-open', !isOpen);
    button.setAttribute('aria-expanded', String(!isOpen));
  });
});

