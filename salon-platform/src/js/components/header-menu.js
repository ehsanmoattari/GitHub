
export function setupHeaderMenu() {
    const header = document.querySelector('.site-header');
    const menuToggle = document.querySelector('.menu-toggle');
    const navigation = document.querySelector('.main-navigation');

    if (!header || !menuToggle || !navigation) {
        return;
    }

    function setMenuOpen(isOpen) {
        navigation.classList.toggle('is-open', isOpen);

        menuToggle.setAttribute('aria-expanded', String(isOpen));

        menuToggle.setAttribute(
            'aria-label',
            isOpen ? 'Close navigation menu' : 'Open navigation menu'
        );
    }

    // Toggle menu
    menuToggle.addEventListener('click', () => {
        const isOpen = menuToggle.getAttribute('aria-expanded') === 'true';

        setMenuOpen(!isOpen);
    });

    // Close menu after clicking a navigation link
    navigation.querySelectorAll('a').forEach((link) => {
        link.addEventListener('click', () => {
            setMenuOpen(false);
        });
    });

    // Close menu after clicking the header CTA
    const headerCta = header.querySelector('.header-cta');

    if (headerCta) {
        headerCta.addEventListener('click', () => {
            setMenuOpen(false);
        });
    }

    // Close menu with Escape
    document.addEventListener('keydown', (event) => {
        const isOpen = menuToggle.getAttribute('aria-expanded') === 'true';

        if (event.key === 'Escape' && isOpen) {
            setMenuOpen(false);
            menuToggle.focus();
        }
    });

    // Close menu when clicking outside the header
    document.addEventListener('click', (event) => {
        const isOpen = menuToggle.getAttribute('aria-expanded') === 'true';

        if (isOpen && !header.contains(event.target)) {
            setMenuOpen(false);
        }
    });

    // Reset menu state when entering desktop layout
    const mobileQuery = window.matchMedia('(max-width: 768px)');

    mobileQuery.addEventListener('change', (event) => {
        if (!event.matches) {
            setMenuOpen(false);
        }
    });
}
