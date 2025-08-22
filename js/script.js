document.addEventListener('DOMContentLoaded', function() {
    const menuIcon = document.querySelector('.menu-icon');
    const nav = document.querySelector('header nav ul');

    if (menuIcon) {
        menuIcon.addEventListener('click', function(e) {
            e.preventDefault();
            nav.classList.toggle('show');
        });
    }
});
