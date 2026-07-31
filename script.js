document.addEventListener('DOMContentLoaded', () => {
    const mobileMenu = document.getElementById('mobile-menu');
    const navLinks = document.querySelector('.nav-links');

    if (mobileMenu) {
        mobileMenu.addEventListener('click', () => {
            navLinks.classList.toggle('active');
        });
    }
});

const formMatricula = document.getElementById('form-matricula');

if (formMatricula) {
    formMatricula.addEventListener('submit', e => {
        e.preventDefault();

        const btnSubmit = document.querySelector('.btn-submit');
        const textoOriginal = btnSubmit.innerHTML;
        btnSubmit.innerHTML = 'ENVIANDO...';
        btnSubmit.disabled = true;
        const scriptURL = 'https://script.google.com/macros/s/AKfycbw3lqdqDmmOGVKw53-BPNoV1lMZ1GM7eYhvqcMAmk1MiOxD3kcQLrmlEVecB9HW8H46/exec';

        fetch(scriptURL, { method: 'POST', body: new FormData(formMatricula) })
            .then(response => {
                alert('¡Tu solicitud de matrícula ha sido enviada con éxito! Nos contactaremos contigo pronto.');
                formMatricula.reset();
                btnSubmit.innerHTML = textoOriginal;
                btnSubmit.disabled = false;
            })
            .catch(error => {
                console.error('Error!', error.message);
                alert('Hubo un error al enviar el formulario. Inténtalo de nuevo.');
                btnSubmit.innerHTML = textoOriginal;
                btnSubmit.disabled = false;
            });
    });
}