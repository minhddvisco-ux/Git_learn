// Quiz: <div class="quiz" data-answer="1" data-why="..."><p class="q">..</p><button>..</button>...</div>
// data-answer = 0-based index of the right button. Score shows in #score.
// Checkboxes are saved in localStorage; a day page (body[data-day]) is marked done when all are ticked.
// shortcut: localStorage on file:// is per browser, so progress does not follow you to another browser or PC.
document.addEventListener('DOMContentLoaded', () => {
  const quizzes = [...document.querySelectorAll('.quiz')];
  let done = 0, right = 0;
  const score = document.getElementById('score');
  const show = () => score && (score.textContent = `Điểm quiz: ${right}/${done} (tổng ${quizzes.length} câu)`);
  quizzes.forEach(q => {
    const buttons = [...q.querySelectorAll('button')];
    const answer = Number(q.dataset.answer);
    buttons.forEach((b, i) => b.addEventListener('click', () => {
      if (q.dataset.done) return;
      q.dataset.done = 1; done++;
      if (i === answer) right++;
      b.classList.add(i === answer ? 'right' : 'wrong');
      buttons[answer].classList.add('right');
      const why = document.createElement('p');
      why.className = 'why';
      why.textContent = (i === answer ? '✓ Đúng. ' : '✗ Chưa đúng. ') + (q.dataset.why || '');
      q.appendChild(why);
      show();
    }));
  });
  show();

  const day = document.body.dataset.day;
  const boxes = [...document.querySelectorAll('input[type=checkbox]')];
  if (!day || !boxes.length) return;
  const key = i => `git-hoc:${day}:${i}`;
  const sync = () => localStorage.setItem(`git-hoc:done:${day}`, boxes.every(b => b.checked) ? '1' : '');
  boxes.forEach((b, i) => {
    b.checked = localStorage.getItem(key(i)) === '1';
    b.addEventListener('change', () => { localStorage.setItem(key(i), b.checked ? '1' : ''); sync(); });
  });
});
