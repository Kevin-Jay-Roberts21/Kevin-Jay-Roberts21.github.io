for (const checkbox of document.querySelectorAll('.section input[type="checkbox"]')) {
  const key = `current-goals:${checkbox.id}`;
  try {
    checkbox.checked = localStorage.getItem(key) === 'checked';
  } catch {
    // The checklist remains usable when browser storage is unavailable.
  }

  checkbox.addEventListener('change', () => {
    try {
      localStorage.setItem(key, checkbox.checked ? 'checked' : 'unchecked');
    } catch {
      // The checkbox still works for the current visit.
    }
  });
}
