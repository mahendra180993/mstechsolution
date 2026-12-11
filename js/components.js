/**
 * Reusable Components (Navbar, Footer)
 * Shared across all pages
 */

/**
 * Reusable Google AdSense slot placeholder.
 * Hidden by default; ads.js shows it only when enabled and filled.
 */
function createAdSlot(slotKey, options = {}) {
    const format = options.format || 'auto';
    const wide = options.wide ? ' ms-ad-slot--wide' : '';
    const infeed = options.infeed ? ' ms-ad-slot--infeed' : '';
    return `<div class="ms-ad-slot${wide}${infeed}" data-ad-slot="${slotKey}" data-ad-format="${format}" hidden aria-hidden="true"></div>`;
}

/**
 * Navbar Component with Center Logo
 * Format: | Item | Item | Item | Item |   LOGO   | Item | Item | Item | Item |
 */
function createNavbar(currentPage = '') {
    const isMobile = window.innerWidth < 768;
    
    const navLinks = {
        'Home': '/',
        'About': '/about',
        'Services': '/services',
        'Projects': '/projects',
        'FAQ': '/faq',
        'Contact': '/contact'
    };
    
    // Left side links (before logo)
    const leftLinks = ['Home', 'About', 'Services'];
    // Right side links (after logo)
    const rightLinks = ['Projects', 'FAQ', 'Contact'];
    
    const activeClass = (link) => {
        const linkPage = link === 'Home' ? '/' : '/' + link.toLowerCase();
        // Handle both .html and clean URLs for currentPage comparison
        const cleanCurrentPage = currentPage.replace('.html', '').replace('index.html', '/').replace('index', '/');
        return cleanCurrentPage === linkPage || currentPage === linkPage ? 'is-active' : '';
    };
    
    return `
        <nav id="navbar" class="site-navbar fixed top-0 left-0 right-0 z-50">
            <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <!-- Desktop Navbar -->
                <div class="hidden md:flex items-center justify-between h-20">
                    <!-- Left Links -->
                    <div class="flex items-center space-x-2 lg:space-x-3 flex-1 justify-end pr-6 lg:pr-8">
                        ${leftLinks.map(link => `
                            <a href="${navLinks[link]}" class="nav-link ${activeClass(link)}">
                                ${link}
                            </a>
                        `).join('')}
                    </div>
                    
                    <!-- Center Logo -->
                    <div class="flex-shrink-0 px-4 lg:px-8">
                        <a href="/" class="nav-logo flex items-center justify-center">
                            <img src="imgs/full-logo.png" alt="MS Tech Solution" class="h-14 lg:h-[62px] w-auto" onerror="this.style.display='none'; this.nextElementSibling.style.display='block';">
                            <span class="text-2xl lg:text-3xl font-heading font-bold bg-gradient-to-r from-[#4FD1B8] to-[#0F9F8A] bg-clip-text text-transparent hidden">MS Tech Solution</span>
                        </a>
                    </div>
                    
                    <!-- Right Links -->
                    <div class="flex items-center space-x-2 lg:space-x-3 flex-1 justify-start pl-6 lg:pl-8">
                        ${rightLinks.map(link => `
                            <a href="${navLinks[link]}" class="nav-link ${activeClass(link)}">
                                ${link}
                            </a>
                        `).join('')}
                    </div>
                </div>
                
                <!-- Mobile Navbar -->
                <div class="md:hidden flex items-center justify-between h-16 relative">
                    <div class="flex items-center">
                            <a href="/" class="nav-logo flex items-center">
                            <img src="imgs/full-logo.png" alt="MS Tech Solution" class="h-12 w-auto" onerror="this.style.display='none'; this.nextElementSibling.style.display='block';">
                            <span class="text-xl font-heading font-bold bg-gradient-to-r from-[#4FD1B8] to-[#0F9F8A] bg-clip-text text-transparent hidden ml-2">MS Tech Solution</span>
                        </a>
                    </div>
                    
                    <button id="mobile-menu-btn" type="button" aria-label="Toggle menu" class="nav-menu-btn text-[#F4F7F5] hover:text-[#4FD1B8] focus:outline-none z-[10000] p-2">
                        <svg id="menu-icon" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
                            <path stroke-linecap="round" stroke-linejoin="round" d="M4 6h16M4 12h16M4 18h16" />
                        </svg>
                        <svg id="close-icon" class="h-6 w-6 hidden" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
                            <path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12" />
                        </svg>
                    </button>
                </div>
            </div>
        </nav>
        
        <!-- Mobile Menu Overlay -->
        <div id="mobile-menu" class="mobile-menu-overlay md:hidden" role="dialog" aria-modal="true" aria-label="Mobile navigation menu">
            <button id="mobile-menu-close" class="absolute top-4 right-4 text-[#F4F7F5] hover:text-[#4FD1B8] focus:outline-none z-[10001] p-3 rounded-lg transition-all" aria-label="Close menu">
                <svg class="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
                    <path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12" />
                </svg>
            </button>
            
            <div class="flex flex-col items-center justify-center h-full space-y-3 px-4 py-8">
                ${Object.entries(navLinks).map(([name, url]) => `
                    <a href="${url}" class="mobile-menu-link ${currentPage === url || activeClass(name) === 'is-active' ? 'is-active' : ''}">
                        ${name}
                    </a>
                `).join('')}
            </div>
        </div>
    `;
}

/**
 * Footer Component
 */
function createFooter() {
    return `
        <footer class="site-footer relative text-[#C5D0CA] py-12 mt-20 overflow-hidden">
            <div class="absolute inset-0 bg-gradient-to-r from-[#0F9F8A]/5 to-[#4FD1B8]/5"></div>
            <div class="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div class="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
                    <!-- Company Info -->
                    <div class="col-span-1 md:col-span-2">
                        <img src="imgs/full-logo.png" alt="MS Tech Solution" class="h-16 lg:h-20 w-auto mb-4" onerror="this.style.display='none'; this.nextElementSibling.style.display='block';">
                        <h3 class="text-2xl font-heading font-bold bg-gradient-to-r from-[#0F9F8A] to-[#E8A54C] bg-clip-text text-transparent mb-4 hidden">MS Tech Solution</h3>
                        <p class="mb-4 text-[#C5D0CA] leading-relaxed font-body">
                            Enterprise-grade IT and software services. We deliver cutting-edge digital solutions with scalable technology and 24/7 support.
                        </p>
                        <p class="mb-6 text-[#B5C2CC]">
                            <span class="font-medium">Location:</span> Kukatpally, Hyderabad
                        </p>
                        <!-- Social Media Icons -->
                        <div class="flex items-center space-x-4">
                            <a href="https://www.facebook.com/mstechsol" target="_blank" rel="noopener noreferrer" aria-label="Facebook" class="social-icon group">
                                <svg class="w-6 h-6" fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                                </svg>
                            </a>
                            <a href="https://www.instagram.com/mstech_solution/" target="_blank" rel="noopener noreferrer" aria-label="Instagram" class="social-icon group">
                                <svg class="w-6 h-6" fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                                </svg>
                            </a>
                            <a href="https://x.com/MstechhSolution" target="_blank" rel="noopener noreferrer" aria-label="X (Twitter)" class="social-icon group">
                                <svg class="w-6 h-6" fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
                                </svg>
                            </a>
                            <a href="https://www.linkedin.com/company/ms-tech-solutions/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" class="social-icon group">
                                <svg class="w-6 h-6" fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                                </svg>
                            </a>
                        </div>
                    </div>
                    
                    <!-- Quick Links -->
                    <div>
                        <h4 class="text-lg font-semibold text-[#FFFFFF] mb-4">Quick Links</h4>
                        <ul class="space-y-2">
                            <li><a href="/" class="text-[#C5D0CA] hover:text-[#4FD1B8] transition-colors font-body">Home</a></li>
                            <li><a href="/about" class="text-[#C5D0CA] hover:text-[#4FD1B8] transition-colors font-body">About Us</a></li>
                            <li><a href="/services" class="text-[#C5D0CA] hover:text-[#4FD1B8] transition-colors font-body">Services</a></li>
                            <li><a href="/projects" class="text-[#C5D0CA] hover:text-[#4FD1B8] transition-colors font-body">Projects</a></li>
                            <li><a href="/faq" class="text-[#C5D0CA] hover:text-[#4FD1B8] transition-colors font-body">FAQ</a></li>
                            <li><a href="/contact" class="text-[#C5D0CA] hover:text-[#4FD1B8] transition-colors font-body">Contact Us</a></li>
                            <li><a href="/privacy-policy" class="text-[#C5D0CA] hover:text-[#4FD1B8] transition-colors font-body">Privacy Policy</a></li>
                            <li><a href="/terms-and-conditions" class="text-[#C5D0CA] hover:text-[#4FD1B8] transition-colors font-body">Terms &amp; Conditions</a></li>
                        </ul>
                    </div>
                    
                    <!-- Services Links -->
                    <div>
                        <h4 class="text-lg font-semibold text-[#FFFFFF] mb-4">Services</h4>
                        <ul class="space-y-2">
                            <li><a href="/services" class="text-[#C5D0CA] hover:text-[#4FD1B8] transition-colors font-body">Website Designing</a></li>
                            <li><a href="/services" class="text-[#C5D0CA] hover:text-[#4FD1B8] transition-colors font-body">Web Development</a></li>
                            <li><a href="/services" class="text-[#C5D0CA] hover:text-[#4FD1B8] transition-colors font-body">Digital Marketing</a></li>
                            <li><a href="/services" class="text-[#C5D0CA] hover:text-[#4FD1B8] transition-colors font-body">Graphic Design</a></li>
                            <li><a href="/services#printing-services" class="text-[#C5D0CA] hover:text-[#4FD1B8] transition-colors font-body">ID Cards &amp; Printing</a></li>
                            <li><a href="/services#printing-services" class="text-[#C5D0CA] hover:text-[#4FD1B8] transition-colors font-body">T-Shirt Printing</a></li>
                            <li><a href="/services#printing-services" class="text-[#C5D0CA] hover:text-[#4FD1B8] transition-colors font-body">Letterheads &amp; Envelopes</a></li>
                            <li><a href="/services#ai-chatbots" class="text-[#C5D0CA] hover:text-[#4FD1B8] transition-colors font-body">AI Chatbots &amp; Custom Agents</a></li>
                        </ul>
                    </div>
                </div>
                
                <div class="border-t border-[#0F9F8A]/20 pt-8 text-center text-[#C5D0CA]">
                    <p class="font-body">&copy; ${new Date().getFullYear()} MS Tech Solution. All rights reserved.</p>
                    <p class="mt-2 text-sm font-body">
                        <a href="/privacy-policy" class="text-[#C5D0CA] hover:text-[#4FD1B8] transition-colors">Privacy Policy</a> |
                        <a href="/terms-and-conditions" class="text-[#C5D0CA] hover:text-[#4FD1B8] transition-colors">Terms &amp; Conditions</a>
                    </p>
                    <p class="mt-2 text-sm font-body">
                        <a href="tel:+919440462222" class="text-[#C5D0CA] hover:text-[#4FD1B8] transition-colors">+91 94404 62222</a> | 
                        <a href="mailto:hr.mstech.solution@gmail.com" class="text-[#C5D0CA] hover:text-[#4FD1B8] transition-colors">hr.mstech.solution@gmail.com</a>
                    </p>
                </div>
            </div>
        </footer>
    `;
}

/**
 * Initialize mobile menu
 */
function initMobileMenu() {
    const menuBtn = document.getElementById('mobile-menu-btn');
    const mobileMenu = document.getElementById('mobile-menu');
    const menuIcon = document.getElementById('menu-icon');
    const closeIcon = document.getElementById('close-icon');
    const menuCloseBtn = document.getElementById('mobile-menu-close');
    
    if (!menuBtn || !mobileMenu) return;
    
    // Function to close menu
    const closeMenu = () => {
        mobileMenu.classList.remove('active');
        if (menuIcon) menuIcon.classList.remove('hidden');
        if (closeIcon) closeIcon.classList.add('hidden');
        document.body.style.overflow = '';
    };
    
    // Function to open menu
    const openMenu = () => {
        mobileMenu.classList.add('active');
        if (menuIcon) menuIcon.classList.add('hidden');
        if (closeIcon) closeIcon.classList.remove('hidden');
        document.body.style.overflow = 'hidden';
    };
    
    // Toggle menu on hamburger button click
    menuBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        if (mobileMenu.classList.contains('active')) {
            closeMenu();
        } else {
            openMenu();
        }
    });
    
    // Close menu on close button click
    if (menuCloseBtn) {
        menuCloseBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            closeMenu();
        });
    }
    
    // Close menu when clicking on links
    const mobileLinks = mobileMenu.querySelectorAll('a');
    mobileLinks.forEach(link => {
        link.addEventListener('click', () => {
            closeMenu();
        });
    });
    
    // Close menu on escape key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && mobileMenu.classList.contains('active')) {
            closeMenu();
        }
    });
    
    // Close menu when clicking outside (on overlay background)
    mobileMenu.addEventListener('click', (e) => {
        if (e.target === mobileMenu) {
            closeMenu();
        }
    });
}

/**
 * Initialize navbar scroll behavior
 */
function initNavbarScroll() {
    const navbar = document.getElementById('navbar');
    if (!navbar) return;
    
    window.addEventListener('scroll', () => {
        const currentScroll = window.pageYOffset || window.scrollY;
        
        if (currentScroll > 50) {
            navbar.classList.add('is-scrolled', 'navbar-fixed');
        } else {
            navbar.classList.remove('is-scrolled', 'navbar-fixed');
        }
    });
    
    // Initialize on load
    const initialScroll = window.pageYOffset || window.scrollY;
    if (initialScroll > 50) {
        navbar.classList.add('is-scrolled', 'navbar-fixed');
    }
}

// Global function to initialize components after navbar injection
window.initNavbarComponents = function() {
    if (document.getElementById('mobile-menu-btn') && document.getElementById('mobile-menu')) {
        initMobileMenu();
    }
    if (document.getElementById('navbar')) {
        initNavbarScroll();
    }
    initOfferPopup();
};

// Initialize mobile menu - wait for navbar to be injected
function initializeComponents() {
    window.initNavbarComponents();
}

// Initialize when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
        // Wait for navbar injection (usually happens right after DOMContentLoaded)
        setTimeout(initializeComponents, 100);
    });
} else {
    // DOM already loaded, wait a bit for navbar injection
    setTimeout(initializeComponents, 100);
}

// Also reinitialize after navbar injection (navbar is usually injected immediately after DOM ready)
setTimeout(initializeComponents, 300);
setTimeout(initializeComponents, 600);

/**
 * Floating Contact Buttons Component
 * Creates WhatsApp and Phone buttons in bottom right corner
 */
function createFloatingButtons() {
    const phoneNumber = '+919440462222';
    const whatsappNumber = '919440462222'; // WhatsApp format (without +)
    
    return `
        <div id="floating-buttons" class="fixed bottom-6 right-6 z-50 flex flex-col gap-4 items-end">
            <!-- WhatsApp Button -->
            <a href="https://wa.me/${whatsappNumber}" target="_blank" rel="noopener noreferrer" 
               class="floating-btn floating-btn-whatsapp group flex items-center justify-end gap-3 bg-gradient-to-r from-[#25D366] to-[#128C7E] hover:from-[#20BA5A] hover:to-[#0E7A6E] text-white px-4 py-3 rounded-full shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300 relative">
                <svg class="w-6 h-6 flex-shrink-0 order-2" fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
                </svg>
                <span class="floating-btn-text hidden group-hover:inline-block whitespace-nowrap font-medium text-sm order-1">WhatsApp</span>
            </a>
            
            <!-- Phone Button -->
            <a href="tel:${phoneNumber}" target="_blank" rel="noopener noreferrer" 
               class="floating-btn floating-btn-phone group flex items-center justify-end gap-3 bg-gradient-to-r from-[#0F9F8A] to-[#E8A54C] hover:from-[#0C8573] hover:to-[#D4922A] text-white px-4 py-3 rounded-full shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300 relative">
                <svg class="w-6 h-6 flex-shrink-0 order-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
                <span class="floating-btn-text hidden group-hover:inline-block whitespace-nowrap font-medium text-sm order-1">+91 94404 62222</span>
            </a>
        </div>
    `;
}

/**
 * Initialize Floating Buttons
 */
function initFloatingButtons() {
    // Check if buttons already exist
    if (document.getElementById('floating-buttons')) {
        return;
    }
    
    // Create and inject floating buttons
    const buttonsHTML = createFloatingButtons();
    document.body.insertAdjacentHTML('beforeend', buttonsHTML);
}

/**
 * New Year Offer Popup
 * Home page: show on page load, auto-hide after 18s, cancel (X / backdrop / Esc), click → WhatsApp
 */
function createOfferPopup() {
    const whatsappUrl = 'https://web.whatsapp.com/send?phone=919440462222&text=' + encodeURIComponent('Hi MS Tech Solution, I am interested in the New Year 2027 Static Website offer @ ₹2027.');
    const imgSrc = new URL('imgs/new-year-2027-offer.jpg', window.location.href).href;
    return `
        <div id="offer-popup" class="offer-popup" role="dialog" aria-modal="true" aria-label="New Year 2027 Offer" aria-hidden="true">
            <div class="offer-popup__backdrop" data-offer-close title="Close"></div>
            <div class="offer-popup__panel">
                <button type="button" class="offer-popup__close" data-offer-close aria-label="Cancel offer popup" title="Cancel">
                    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" aria-hidden="true">
                        <path d="M6 6l12 12M18 6L6 18" />
                    </svg>
                </button>
                <a href="${whatsappUrl}" target="_blank" rel="noopener noreferrer" class="offer-popup__link" aria-label="Avail New Year Offer on WhatsApp">
                    <img src="${imgSrc}" alt="MS Tech Solution New Year 2027 Offer — Static Website @ ₹2027 Only" class="offer-popup__image" width="720" height="720" decoding="async">
                </a>
            </div>
        </div>
    `;
}

function isHomePage() {
    if (document.body && document.body.getAttribute('data-page') === 'home') return true;
    if (document.getElementById('hero')) return true;
    const path = (window.location.pathname || '/').toLowerCase();
    const file = path.split('/').pop() || '';
    return path === '/' || file === '' || file === 'index' || file === 'index.html';
}

function initOfferPopup() {
    if (!isHomePage()) return;
    if (window.__msOfferPopupScheduled) return;
    if (document.getElementById('offer-popup')) return;

    window.__msOfferPopupScheduled = true;

    // Show as soon as page loads; auto-hide between 15–20s
    const SHOW_DELAY_MS = 400;
    const AUTO_HIDE_MS = 18000;

    const showPopup = () => {
        if (document.getElementById('offer-popup')) return;

        document.body.insertAdjacentHTML('beforeend', createOfferPopup());
        const popup = document.getElementById('offer-popup');
        if (!popup) return;

        let hideTimer = null;

        const closePopup = () => {
            if (!popup || popup.classList.contains('is-hiding')) return;
            popup.classList.add('is-hiding');
            popup.setAttribute('aria-hidden', 'true');
            if (hideTimer) clearTimeout(hideTimer);
            setTimeout(() => {
                if (popup.parentNode) popup.remove();
                document.body.classList.remove('offer-popup-open');
            }, 320);
        };

        requestAnimationFrame(() => {
            popup.classList.add('is-visible');
            popup.setAttribute('aria-hidden', 'false');
            document.body.classList.add('offer-popup-open');
        });

        popup.querySelectorAll('[data-offer-close]').forEach((el) => {
            el.addEventListener('click', (e) => {
                e.preventDefault();
                e.stopPropagation();
                closePopup();
            });
        });

        document.addEventListener('keydown', function onEsc(e) {
            if (e.key === 'Escape') {
                closePopup();
                document.removeEventListener('keydown', onEsc);
            }
        });

        hideTimer = setTimeout(closePopup, AUTO_HIDE_MS);
    };

    if (document.readyState === 'complete') {
        setTimeout(showPopup, SHOW_DELAY_MS);
    } else {
        window.addEventListener('load', () => setTimeout(showPopup, SHOW_DELAY_MS), { once: true });
    }
}

window.initFloatingButtonsFromComponents = initFloatingButtons;
window.initOfferPopup = initOfferPopup;
