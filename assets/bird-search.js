(() => {
  const input = document.getElementById('bird-search');
  const status = document.getElementById('bird-search-status');
  const birds = [...document.querySelectorAll('#bird-sightings [data-bird-name]')];

  function filterBirds() {
    const terms = input.value.toLowerCase().trim().split(/\s+/);
    let matches = 0;
    for (const bird of birds) {
      const name = bird.dataset.birdName.toLowerCase();
      const visible = terms.every(term => name.includes(term));
      bird.hidden = !visible;
      if (visible) matches++;
    }
    status.textContent = matches ? '' : 'No matching birds.';
  }

  if (birds.length) {
    input.addEventListener('input', filterBirds);
    filterBirds();
  }
})();
