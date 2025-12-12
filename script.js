function changeGreeting() {
    const el = document.getElementById('greeting');
    if (!el) return;
    const current = el.textContent.trim();
    if (current === 'Hello, World!') {
        el.textContent = 'Welcome to my website!';
    } else {
        el.textContent = 'Hello, World!';
    }
}