
let header = document.querySelector('header');
let menu = document.querySelector('#menu');
let navbar = document.querySelector('.actions');

window.addEventListener('scroll', () => {
    header.classList.toggle('active', window.scrollY > 0);
});

menu.onclick = () => {
    navbar.classList.toggle('is-active');
}

window.onscroll = () => {
    navbar.classList.remove('is-active');
}