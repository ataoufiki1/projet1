const btn = document.getElementById('question-btn');
const box = document.getElementById('questions');

if (btn && box) {
  btn.addEventListener('click', () => {
    box.classList.toggle('hidden');
    btn.textContent = box.classList.contains('hidden')
      ? 'Répondre aux questions stratégiques'
      : 'Masquer les questions';
  });
}
