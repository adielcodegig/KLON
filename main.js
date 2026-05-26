  const isTouchPrimary = () => window.matchMedia('(hover: none)').matches;
  document.querySelectorAll('.faq-cell--item').forEach(cell => {
    cell.addEventListener('click', () => {
      if (!isTouchPrimary()) return; // desktop uses CSS :hover
      const isOpen = cell.classList.toggle('open');
      cell.setAttribute('aria-expanded', isOpen);
      const answer = cell.querySelector('.faq-answer');
      if (answer) answer.setAttribute('aria-hidden', !isOpen);
    });

    // Keyboard support
    cell.addEventListener('keydown', e => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        const isOpen = cell.classList.toggle('open');
        cell.setAttribute('aria-expanded', isOpen);
      }
    });
  });


  