document.addEventListener('DOMContentLoaded', () => {
    const togglePass = document.getElementById('togglePass');
    const passInput = document.getElementById('passInput');
    const form = document.getElementById('signInForm');

    // Toggle Tampilkan Password
    togglePass.addEventListener('click', () => {
        if (passInput.type === 'password') {
            passInput.type = 'text';
            togglePass.innerText = 'HIDE';
        } else {
            passInput.type = 'password';
            togglePass.innerText = 'SHOW';
        }
    });

    // Simulasi Sign In
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        alert('Proses Sign In Berhasil!');
    });
});