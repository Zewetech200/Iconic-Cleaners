document.querySelector('.burger').addEventListener('click', () => {
    document.querySelector('.burger').classList.toggle('active');
    document.querySelector('.nav-links').classList.toggle('active');
    document.querySelectorAll('.burger span').forEach(span => span.classList.toggle('active'));
});

document.addEventListener('click', (e) => {
    const burger = document.querySelector('.burger');
    const navLinks = document.querySelector('.nav-links');
    if (!burger.contains(e.target) && !navLinks.contains(e.target) && navLinks.classList.contains('active')) {
        burger.classList.remove('active');
        navLinks.classList.remove('active');
        document.querySelectorAll('.burger span').forEach(span => span.classList.remove('active'));
    }
});

// Basic form validation
document.querySelectorAll('form').forEach(form => {
    form.addEventListener('submit', (e) => {
        const name = form.querySelector('input[name="name"]').value;
        const email = form.querySelector('input[name="email"]').value;
        const message = form.querySelector('textarea[name="message"]').value;

        if (!name || !email || !message) {
            e.preventDefault();
            alert('Please fill in all fields.');
        } else if (!/^\S+@\S+\.\S+$/.test(email)) {
            e.preventDefault();
            alert('Please enter a valid email address.');
        }
    });
});