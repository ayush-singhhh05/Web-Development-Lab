// Navigation and theme controls
const theme = document.querySelector('#theme');
const menu = document.querySelector('#menu');
const nav = document.querySelector('#nav');
const navLinks = [...nav.querySelectorAll('a')];

theme.addEventListener('click', () => {
    const isDark = document.body.classList.toggle('dark');
    theme.textContent = isDark ? '☀' : '☾';
    theme.setAttribute('aria-label', isDark ? 'Switch to light theme' : 'Switch to dark theme');
});

menu.addEventListener('click', () => {
    const isOpen = nav.classList.toggle('open');
    menu.setAttribute('aria-expanded', String(isOpen));
});

navLinks.forEach(link => link.addEventListener('click', () => {
    nav.classList.remove('open');
    menu.setAttribute('aria-expanded', 'false');
    navLinks.forEach(item => item.classList.toggle('active', item === link));
}));

// Highlight the current section while scrolling.
const sections = navLinks.map(link => document.querySelector(link.hash));
window.addEventListener('scroll', () => {
    const eligible = sections
        .filter(section => section.getBoundingClientRect().top <= 150)
        .sort((a, b) => b.getBoundingClientRect().top - a.getBoundingClientRect().top);
    let current = eligible[0] || sections[0];
    const chosen = document.querySelector('nav a.active');
    const selected = chosen && document.querySelector(chosen.hash);
    if (selected && eligible.includes(selected) &&
        Math.abs(selected.getBoundingClientRect().top - current.getBoundingClientRect().top) < 10) {
        current = selected;
    }
    navLinks.forEach(link => link.classList.toggle('active', link.hash === '#' + current.id));
}, { passive: true });

// Project information and preview dialogs
const projects = [
    ['AstroVerse', 'A team project exploring the Milky Way, Sun and planets. My contribution was cosmic visual effects. The supplied HTML is included as a local demo.', 'assets/astroverse.html'],
    ['Web Development Lab', '13 lab practicals; including responsive layouts with CSS Grid and Flexbox.', 'https://github.com/ayush-singhhh05/Web-Development-Lab'],
    ['DERECXON', 'A proposed AI-based attendance and discipline system. The repository currently documents a plan, not an implemented app.', 'https://github.com/ayush-singhhh05/derecxon-ai-system']
];

const dialog = document.querySelector('#detail');
document.querySelectorAll('.shot').forEach(button => button.addEventListener('click', () => {
    const project = projects[Number(button.dataset.p)];
    document.querySelector('#dt').textContent = project[0];
    document.querySelector('#di').src = button.querySelector('img').src;
    document.querySelector('#dd').textContent = project[1];
    document.querySelector('#dl').href = project[2];
    dialog.showModal();
}));

document.querySelector('#close').addEventListener('click', () => dialog.close());
document.querySelectorAll('.detail-link').forEach(button => button.addEventListener('click', () => {
    document.querySelector('.shot[data-p="' + button.dataset.detail + '"]').click();
}));

// Client-side validation only: this form does not transmit messages.
document.querySelector('#contactform').addEventListener('submit', event => {
    event.preventDefault();
    const form = event.currentTarget;
    const feedback = document.querySelector('#feedback');
    if (form.elements.name.value.trim().length < 2 ||
        !form.elements.email.validity.valid ||
        form.elements.message.value.trim().length < 5) {
        feedback.textContent = 'Enter a name (at least 2 characters), a valid email and a message (at least 5 characters).';
        return;
    }
    feedback.textContent = 'Form validated. This demo does not send email.';
    form.reset();
});
