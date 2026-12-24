const selectAll = (selector) => Array.from(document.querySelectorAll(selector));

const initSidebarLinks = () => {
  const sidebarLinks = selectAll('.sidebar .nav-link[href="#"]');

  sidebarLinks.forEach((link) => {
    link.addEventListener('click', (event) => {
      event.preventDefault();
      selectAll('.sidebar .nav-link').forEach((item) => {
        const isActive = item === link;
        item.classList.toggle('active', isActive);
        item.classList.toggle('bg-primary', isActive);
        item.classList.toggle('rounded', isActive);
        item.classList.toggle('fg-opacity-50', !isActive);
        if (isActive) {
          item.setAttribute('aria-current', 'page');
        } else {
          item.removeAttribute('aria-current');
        }
      });
    });
  });
};

initSidebarLinks();
