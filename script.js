const passwordElement = document.getElementById('wifi-password');
const copyButton = document.getElementById('copy-btn');

if (copyButton && passwordElement) {
    copyButton.addEventListener('click', () => {
        const passwordText = passwordElement.textContent;

        navigator.clipboard.writeText(passwordText)
            .then(() => {
                copyButton.textContent = 'Copied!';

                setTimeout(() => {
                    copyButton.textContent = 'Copy';
                }, 2000);
            })
            .catch(err => {
                console.error("Lỗi khi sao chép: ", err);
            });
    });
}

// Mobile Menu Toggle
const menuOpenBtn = document.getElementById('menu-open');
const menuCloseBtn = document.getElementById('menu-close');
const sidebar = document.querySelector('aside');

// Create mobile backdrop dynamically
let backdrop = document.querySelector('.mobile-backdrop');
if (!backdrop) {
    backdrop = document.createElement('div');
    backdrop.className = 'mobile-backdrop';
    document.body.appendChild(backdrop);
}

const openMenu = () => {
    sidebar.classList.add('open');
    backdrop.classList.add('show');
    document.body.style.overflow = 'hidden'; // Prevent scrolling when menu is open
};

const closeMenu = () => {
    sidebar.classList.remove('open');
    backdrop.classList.remove('show');
    document.body.style.overflow = ''; // Restore scrolling
};

if (menuOpenBtn) {
    menuOpenBtn.addEventListener('click', openMenu);
}

if (menuCloseBtn) {
    menuCloseBtn.addEventListener('click', closeMenu);
}

if (backdrop) {
    backdrop.addEventListener('click', closeMenu);
}

