(() => {
  const input = document.getElementById('bird-search');
  const status = document.getElementById('bird-search-status');
  const birds = [...document.querySelectorAll('#bird-photos [data-bird-name], #bird-sightings [data-bird-name]')];

  const photoSpecies = new Set(
    [...document.querySelectorAll('#bird-photos [data-bird-name]')]
      .map(photo => photo.dataset.birdName.trim().toLowerCase())
      .filter(Boolean)
  );
  const photoCount = document.getElementById('bird-photo-species-count');
  if (photoCount) photoCount.textContent = photoSpecies.size;

  const photoPlaceholder = document.getElementById('bird-photos-empty');

  function filterBirds() {
    const query = input.value.toLowerCase().trim();
    const terms = query.split(/\s+/);
    const exactMatch = birds.some(bird => bird.dataset.birdName.toLowerCase() === query);
    let matches = 0;
    for (const bird of birds) {
      const name = bird.dataset.birdName.toLowerCase();
      const visible = exactMatch ? name === query : terms.every(term => name.includes(term));
      bird.hidden = !visible;
      if (visible) matches++;
    }
    if (photoPlaceholder) photoPlaceholder.hidden = photoSpecies.size > 0 || query !== '';
    status.textContent = matches ? '' : 'No matching birds.';
  }

  if (birds.length) {
    input.addEventListener('input', filterBirds);
    filterBirds();
  }
})();
