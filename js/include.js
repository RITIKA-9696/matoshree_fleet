// ================= COMPONENT LOADER =================
async function loadComponent(elementId, componentPath) {
    try {
        const response = await fetch(componentPath);
        if (!response.ok) {
            throw new Error(`HTTP ${response.status}`);
        }
        const html = await response.text();
        document.getElementById(elementId).innerHTML = html;

        if (elementId === 'header') {
            initializeMobileMenu();
            initializeMobileDropdowns();
            initializeDemoOverlay();
        }

    } catch (error) {
        console.error(`Error loading component from ${componentPath}:`, error);
        // Optional: Show fallback content
        document.getElementById(elementId).innerHTML = `<div class="error-message">Failed to load component. Please refresh the page.</div>`;
    }
}

// ================= MOBILE MENU =================
function initializeMobileMenu() {
    const menuButton = document.querySelector('.mobile-menu-button');
    const mobileMenu = document.querySelector('.mobile-menu');

    if (!menuButton || !mobileMenu) return;

    // Remove existing event listeners to prevent duplicates
    const newMenuButton = menuButton.cloneNode(true);
    menuButton.parentNode.replaceChild(newMenuButton, menuButton);
    
    newMenuButton.addEventListener('click', () => {
        mobileMenu.classList.toggle('hidden');
        mobileMenu.classList.toggle('animate-slideDown');

        // lock scroll
        document.body.classList.toggle('overflow-hidden');

        // toggle hamburger animation
        newMenuButton.classList.toggle('active');
        
        const topBar = newMenuButton.querySelector('.menu-bar-top');
        const middleBar = newMenuButton.querySelector('.menu-bar-middle');
        const bottomBar = newMenuButton.querySelector('.menu-bar-bottom');
        
        if (newMenuButton.classList.contains('active')) {
            if (topBar) topBar.style.transform = 'rotate(45deg) translate(3px, 3px)';
            if (middleBar) middleBar.style.opacity = '0';
            if (bottomBar) bottomBar.style.transform = 'rotate(-45deg) translate(3px, -3px)';
        } else {
            if (topBar) topBar.style.transform = '';
            if (middleBar) middleBar.style.opacity = '';
            if (bottomBar) bottomBar.style.transform = '';
        }
    });

    // Auto close on resize (desktop)
    window.addEventListener('resize', () => {
        if (window.innerWidth >= 1024) {
            mobileMenu.classList.add('hidden');
            document.body.classList.remove('overflow-hidden');
            newMenuButton.classList.remove('active');
            
            const topBar = newMenuButton.querySelector('.menu-bar-top');
            const middleBar = newMenuButton.querySelector('.menu-bar-middle');
            const bottomBar = newMenuButton.querySelector('.menu-bar-bottom');
            if (topBar) topBar.style.transform = '';
            if (middleBar) middleBar.style.opacity = '';
            if (bottomBar) bottomBar.style.transform = '';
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

        // Remove existing listeners
        const newButton = button.cloneNode(true);
        button.parentNode.replaceChild(newButton, button);
        
        newButton.addEventListener('click', () => {
            menu.classList.toggle('hidden');
            menu.classList.toggle('animate-slideDown');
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

    // ESC key
    document.onkeydown = (e) => {
        if (e.key === 'Escape' && overlay.classList.contains('show')) {
            closeDemoOverlay();
        }
    };
    
    // Initialize form if it exists
    initializeDemoForm();
}

// ================= DEMO FORM =================
function initializeDemoForm() {
    const demoForm = document.getElementById('demoForm');
    if (!demoForm) return;
    
    // Remove existing listener to prevent duplicates
    const newForm = demoForm.cloneNode(true);
    demoForm.parentNode.replaceChild(newForm, demoForm);
    
    newForm.addEventListener('submit', function(e) {
        e.preventDefault();
        const name = document.getElementById('demoName')?.value.trim();
        const company = document.getElementById('demoCompany')?.value.trim();
        const email = document.getElementById('demoEmail')?.value.trim();
        const phone = document.getElementById('demoPhone')?.value.trim();
        const datetime = document.getElementById('demoDateTime')?.value;
        const message = document.getElementById('demoMessage')?.value.trim();

        if (!name || !company || !email || !phone) {
            alert("Please fill all required fields");
            return;
        }

        let datetimeStr = '';
        if (datetime) {
            try {
                datetimeStr = `📅 Preferred: ${new Date(datetime).toLocaleString()}\n`;
            } catch (e) { datetimeStr = ''; }
        }

        const text = `📊 DEMO REQUEST - MATOSHREE FLEET SOLUTIONS 📊\n\n👤 Name: ${name}\n🏢 Company: ${company}\n📧 Email: ${email}\n📞 Phone: ${phone}\n${datetimeStr}${message ? `💬 Message: ${message}\n` : ''}━━━━━━━━━━━━━━━━━━━━\n⏱️ Requested: ${new Date().toLocaleString()}`;

        window.open(`https://wa.me/918668490185?text=${encodeURIComponent(text)}`, '_blank');
        alert(`Thank you ${name}! Your demo request has been sent. We'll contact you shortly.`);
        newForm.reset();
        closeDemoOverlay();
    });
}

// ================= OVERLAY CONTROL =================
function openDemoOverlay() {
    const overlay = document.getElementById('demoOverlay');
    if (!overlay) return;

    overlay.classList.add('show');
    document.body.classList.add('overflow-hidden');
    
    // Reset scroll position to top when opening
    const modal = overlay.querySelector('.demo-modal');
    if (modal) {
        modal.scrollTop = 0;
    }
}

function closeDemoOverlay() {
    const overlay = document.getElementById('demoOverlay');
    if (!overlay) return;

    overlay.classList.remove('show');
    document.body.classList.remove('overflow-hidden');
}

// ================= INIT =================
document.addEventListener('DOMContentLoaded', async () => {
    // Load header if element exists
    if (document.getElementById('header')) {
        // Determine correct path for header.html based on current page location
        let headerPath = 'components/header.html';
        
        // If we're in a subfolder like About_Us/, adjust path
        if (window.location.pathname.includes('/About_Us/')) {
            headerPath = '../components/header.html';
        } else if (window.location.pathname.includes('/Services/')) {
            headerPath = '../components/header.html';
        } else if (window.location.pathname.includes('/Standards/')) {
            headerPath = '../components/header.html';
        }
        
        await loadComponent('header', headerPath);
    }

    // Load footer if element exists
    if (document.getElementById('footer')) {
        let footerPath = 'components/footer.html';
        
        // If we're in a subfolder, adjust path
        if (window.location.pathname.includes('/About_Us/')) {
            footerPath = '../components/footer.html';
        } else if (window.location.pathname.includes('/Services/')) {
            footerPath = '../components/footer.html';
        } else if (window.location.pathname.includes('/Standards/')) {
            footerPath = '../components/footer.html';
        }
        
        await loadComponent('footer', footerPath);
    }
    
    // Also initialize for pages that don't load via component loader
    initializeMobileMenu();
    initializeMobileDropdowns();
    initializeDemoOverlay();
});