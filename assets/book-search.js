(() => {
  const input = document.getElementById('book-search');
  const status = document.getElementById('book-search-status');
  const shelves = [...document.querySelectorAll('.book-shelf')].map(list => ({
    section: list.closest('section'),
    books: [...list.children].map(card => ({
      card,
      searchText: [card.textContent, card.dataset.author].join(" ").toLowerCase(),
    })),
  }));

  function filterBooks() {
    const terms = input.value.trim().toLowerCase().split(/\s+/).filter(Boolean);
    let matches = 0;
    for (const { section, books } of shelves) {
      let shelfMatches = 0;
      for (const { card, searchText } of books) {
        const visible = terms.every(term => searchText.includes(term));
        card.hidden = !visible;
        if (visible) shelfMatches++;
      }
      section.hidden = terms.length > 0 && shelfMatches === 0;
      matches += shelfMatches;
    }
    status.textContent = terms.length && matches === 0 ? 'No matching books.' : '';
  }

  input.addEventListener('input', filterBooks);
  input.closest('.book-search').hidden = false;
  filterBooks();
})();
