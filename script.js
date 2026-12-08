const serviceSelect = document.querySelector('#service-select');
const form = document.querySelector('#request-form');
const message = document.querySelector('#form-message');

document.querySelectorAll('.service').forEach((button) => {
  button.addEventListener('click', () => {
    document.querySelectorAll('.service').forEach((item) => item.classList.remove('selected'));
    button.classList.add('selected');
    serviceSelect.value = button.dataset.service;
    document.querySelector('#request').scrollIntoView({ behavior: 'smooth' });
  });
});

form.addEventListener('submit', (event) => {
  event.preventDefault();
  const data = Object.fromEntries(new FormData(form).entries());
  // Demo only: save locally in this browser; no server or external transmission.
  const requests = JSON.parse(localStorage.getItem('fixdartn-demo-requests') || '[]');
  requests.push({ ...data, createdAt: new Date().toISOString() });
  localStorage.setItem('fixdartn-demo-requests', JSON.stringify(requests));
  message.textContent = 'Demande enregistrée sur cet appareil. Ceci est une démonstration : aucun artisan ne sera contacté.';
  form.reset();
  document.querySelectorAll('.service').forEach((item) => item.classList.remove('selected'));
});
