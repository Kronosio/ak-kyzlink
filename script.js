
// Minimal progressive enhancement: client-side form handling (demo only).
const form = document.getElementById('form');
if (form) {
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(form).entries());
    console.log('Form submit (demo):', data);
    alert('Děkujeme za zprávu! V této ukázce se data jen vypíší do konzole.');
    form.reset();
  });
}
