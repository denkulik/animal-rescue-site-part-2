// AI-generated reference: stores only a preference, never contact details.
const interestOptions = {
  adoption: 'Ask which animals are available and how to apply.',
  foster: 'Ask about foster training, supplies, and the usual length of a foster stay.',
  volunteer: 'Tell the rescue which volunteer roles and days work for you.'
};
const interestStore = (() => {
  const key = 'tcar-interest-v1';
  const isChoice = value => Object.hasOwn(interestOptions, value);
  function read() {
    try {
      const value = localStorage.getItem(key);
      return isChoice(value) ? value : '';
    } catch { return ''; }
  }
  function save(value) {
    try {
      if (isChoice(value)) localStorage.setItem(key, value);
      else localStorage.removeItem(key);
      return true;
    } catch { return false; }
  }
  return { read, save, isChoice };
})();
