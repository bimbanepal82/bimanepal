const form = document.getElementById('contact-form');
const statusMessage = document.getElementById('form-status');

form.addEventListener('submit', (event) => {
  event.preventDefault();

  const name = document.getElementById('name').value.trim();
  const email = document.getElementById('email').value.trim();
  const message = document.getElementById('message').value.trim();

  if (!name || !email || !message) {
    statusMessage.textContent = 'Please fill in all fields before sending.';
    return;
  }

  statusMessage.textContent = 'Thanks! Your message is ready to send. Please connect this form to an email or backend service to submit.';
  form.reset();
});
