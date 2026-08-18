const cartCount = document.getElementById('cartCount');
const toast = document.getElementById('toast');
let count = 0;

document.querySelectorAll('.add').forEach(button => button.addEventListener('click', () => {
  count += 1;
  cartCount.textContent = count;
  toast.textContent = `${button.dataset.product} added to your bag`;
  toast.classList.add('show');
  window.clearTimeout(window.toastTimer);
  window.toastTimer = window.setTimeout(() => toast.classList.remove('show'), 2600);
}));

document.getElementById('menuButton').addEventListener('click', () => document.getElementById('nav').classList.toggle('open'));
document.getElementById('signup').addEventListener('submit', event => {
  event.preventDefault();
  const form = event.target;
  const message = document.getElementById('signupMessage');
  const email = form.querySelector('input').value;
  fetch('/api/newsletter', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email })
  })
    .then(response => response.json().then(data => ({ ok: response.ok, data })))
    .then(({ ok, data }) => {
      message.textContent = data.message;
      if (ok) form.reset();
    })
    .catch(() => { message.textContent = 'Something went wrong. Please try again.'; });
});
