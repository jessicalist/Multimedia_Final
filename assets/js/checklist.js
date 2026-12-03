// Persistent practice checklist using localStorage.
const checklist = document.querySelector('[data-practice-checklist]');

if (checklist) {
  const storageKey = 'loop-and-learn-checklist';
  const items = checklist.querySelectorAll('input[type="checkbox"]');
  const saved = JSON.parse(localStorage.getItem(storageKey) || '[]');

  items.forEach((item, index) => {
    item.checked = saved.includes(index);
    item.addEventListener('change', () => {
      const selected = [...items].map((checkbox, i) => checkbox.checked ? i : null).filter((i) => i !== null);
      localStorage.setItem(storageKey, JSON.stringify(selected));
      updateProgress();
    });
  });

  function updateProgress() {
    const completed = [...items].filter((item) => item.checked).length;
    const percent = Math.round((completed / items.length) * 100);
    const bar = document.querySelector('[data-checklist-progress]');
    const label = document.querySelector('[data-checklist-label]');
    if (bar) bar.style.width = `${percent}%`;
    if (label) label.textContent = `${percent}% complete`;
  }

  updateProgress();
}
