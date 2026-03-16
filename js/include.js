// Component loader
async function loadComponent(elementId, componentPath) {
    try {
        const response = await fetch(componentPath);
        const html = await response.text();
        document.getElementById(elementId).innerHTML = html;
        
        // Re-initialize any component-specific scripts
        if (elementId === 'header') {
            initializeMobileMenu();
            initializeDemoOverlay(); // Add this to initialize overlay listeners
        }
    } catch (error) {
        console.error(`Error loading component from ${componentPath}:`, error);
    }
}

// Mobile menu functionality
function initializeMobileMenu() {
    const menuButton = document.querySelector('.mobile-menu-button');
    const mobileMenu = document.querySelector('.mobile-menu');
    
    if (menuButton && mobileMenu) {
        menuButton.addEventListener('click', () => {
            mobileMenu.classList.toggle('hidden');
        });
    }
}

// Initialize demo overlay event listeners
function initializeDemoOverlay() {
    // Close button
    const closeBtn = document.getElementById('closeDemoOverlay');
    if (closeBtn) {
        closeBtn.addEventListener('click', closeDemoOverlay);
    }

    // Click outside to close
    const overlay = document.getElementById('demoOverlay');
    if (overlay) {
        overlay.addEventListener('click', (e) => {
            if (e.target === overlay) {
                closeDemoOverlay();
            }
        });
    }

    // Escape key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            const overlay = document.getElementById('demoOverlay');
            if (overlay && overlay.classList.contains('show')) {
                closeDemoOverlay();
            }
        }
    });
}

// Global functions for overlay (must be defined before component loader)
function openDemoOverlay() {
    console.log('Opening demo overlay');
    const overlay = document.getElementById('demoOverlay');
    if (overlay) {
        overlay.classList.add('show');
        document.body.style.overflow = 'hidden';
    } else {
        console.error('Overlay not found!');
        alert('Demo request form would open here.');
    }
}

function closeDemoOverlay() {
    const overlay = document.getElementById('demoOverlay');
    if (overlay) {
        overlay.classList.remove('show');
        document.body.style.overflow = '';
    }
}

// Load all components when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    // Load header
    if (document.getElementById('header')) {
        loadComponent('header', '/components/header.html');
    }
    
    // Load footer
    if (document.getElementById('footer')) {
        loadComponent('footer', '/components/footer.html');
    }
});