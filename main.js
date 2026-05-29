let form = document.getElementById('contactForm');

form.addEventListener('submit', function (event) {
    event.preventDefault();
    let _name = document.getElementById('name').value;
    let email = document.getElementById('email').value;
    let message = document.getElementById('message').value;

    let valid = true;
    if (_name === '') {
        valid = false;
        document.getElementById('nameError').innerText = 'Name is required.';
    }
    else {
        document.getElementById('nameError').innerText = '';
    }

    if (!email.includes('@') || !email.includes('.')) {
        valid = false;
        document.getElementById('emailError').innerText = 'Enter a valid email.';
    }
    else {
        document.getElementById('emailError').innerText = '';
    }

    if (message.length < 10) {
        valid = false;
        document.getElementById('messageError').innerText = 'Message must be at least 10 characters.';
    }
    else {
        document.getElementById('messageError').innerText = '';
    }
    if (valid == true) {
        this.reset();
    }
});


/* DARK MODE */
const toggle = document.getElementById("darkToggle");
toggle.onclick = ()=> document.body.classList.toggle("dark-mode");
