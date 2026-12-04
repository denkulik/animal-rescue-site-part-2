// AI-generated reference implementation for the Services page.
const picker = document.querySelector('#rescue-interest');
const tip = document.querySelector('#interest-result');
function renderInterest(value, message = '') {
  const next = interestOptions[value] || 'Choose an interest to plan your next step.';
  tip.textContent = message ? next + ' ' + message : next;
}
const savedInterest = interestStore.read();
picker.value = savedInterest;
renderInterest(savedInterest, savedInterest ? 'Your saved choice was restored.' : '');
picker.addEventListener('change', () => {
  const value = picker.value;
  const saved = interestStore.save(value);
  renderInterest(value, saved && value ? 'This choice is saved on this browser.' :
    !saved && value ? 'Your browser did not save this choice.' : '');
});
