// ================= COMPONENT LOADER =================
    async function loadComponent(elementId, componentPath) {
        try {
            const response = await fetch(componentPath);
            const html = await response.text();
            document.getElementById(elementId).innerHTML = html;

            if (elementId === 'header') {
                initializeMobileMenu();
                initializeMobileDropdowns();
                initializeDemoOverlay();
            }

        } catch (error) {
            console.error(`Error loading component from ${componentPath}:`, error);
        }
    }

    // ================= MOBILE MENU =================
    function initializeMobileMenu() {
        const menuButton = document.querySelector('.mobile-menu-button');
        const mobileMenu = document.querySelector('.mobile-menu');

        if (!menuButton || !mobileMenu) return;

        menuButton.addEventListener('click', () => {
            mobileMenu.classList.toggle('hidden');
            mobileMenu.classList.toggle('animate-slideDown');

            // lock scroll
            document.body.classList.toggle('overflow-hidden');

            // toggle hamburger animation
            menuButton.classList.toggle('active');
        });

        // Auto close on resize (desktop)
        window.addEventListener('resize', () => {
            if (window.innerWidth >= 1024) {
                mobileMenu.classList.add('hidden');
                document.body.classList.remove('overflow-hidden');
                menuButton.classList.remove('active');
            }
        });
    }

    // ================= MOBILE DROPDOWNS =================
    function initializeMobileDropdowns() {
        const dropdowns = document.querySelectorAll('.mobile-dropdown');

        dropdowns.forEach(dropdown => {
            const button = dropdown.querySelector('button');
            const menu = dropdown.querySelector('.mobile-dropdown-menu');
            const arrow = dropdown.querySelector('.dropdown-arrow');

            if (!button || !menu) return;

            button.addEventListener('click', () => {
                menu.classList.toggle('hidden');

                // animation
                menu.classList.toggle('animate-slideDown');

                // rotate arrow
                if (arrow) arrow.classList.toggle('rotate-180');
            });
        });
    }

    // ================= DEMO OVERLAY =================
    function initializeDemoOverlay() {
        const overlay = document.getElementById('demoOverlay');
        const closeBtn = document.getElementById('closeDemoOverlay');

        if (!overlay) return;

        // close button
        if (closeBtn) {
            closeBtn.onclick = closeDemoOverlay;
        }

        // click outside
        overlay.onclick = (e) => {
            if (e.target === overlay) closeDemoOverlay();
        };

        // ESC key (only once)
        document.onkeydown = (e) => {
            if (e.key === 'Escape' && overlay.classList.contains('show')) {
                closeDemoOverlay();
            }
        };
    }

    // ================= OVERLAY CONTROL =================
    function openDemoOverlay() {
        const overlay = document.getElementById('demoOverlay');
        if (!overlay) return;

        overlay.classList.add('show');
        document.body.classList.add('overflow-hidden');
    }

    function closeDemoOverlay() {
        const overlay = document.getElementById('demoOverlay');
        if (!overlay) return;

        overlay.classList.remove('show');
        document.body.classList.remove('overflow-hidden');
    }

    // ================= INIT =================
    document.addEventListener('DOMContentLoaded', () => {
        initializeMobileMenu();
        initializeMobileDropdowns();
        initializeDemoOverlay();

        if (document.getElementById('header')) {
            loadComponent('header', '/components/header.html');
        }

        if (document.getElementById('footer')) {
            loadComponent('footer', '/components/footer.html');
        }
    });