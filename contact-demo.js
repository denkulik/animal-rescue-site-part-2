// AI-generated reference implementation. Checks inputs without sending data.
const form = document.querySelector('.form-card form');
const result = form.querySelector('.form-status');
const fields = [
  { id: 'name', test: el => el.value.trim() ? '' : 'Enter your full name.' },
  { id: 'email', test: el => !el.value.trim() ? 'Enter an email address.' :
    el.validity.typeMismatch ? 'Enter an email like example@example.com.' : '' },
  { id: 'interest', test: el => interestStore.isChoice(el.value) ? '' : 'Choose how you want to help.' },
  { id: 'availability', test: el => el.value.trim() ? '' : 'Tell us when you are available.' },
  { id: 'message', test: el => {
    const length = el.value.trim().length;
    return length < 10 || length > 500 ? 'Enter a message between 10 and 500 characters.' : '';
  } }
];
const saved = interestStore.read();
if (saved && !form.elements.interest.value) {
  form.elements.interest.value = saved;
  result.textContent = 'Your saved interest was filled in. You can change it.';
}
function prepareValidation() {
  for (const field of fields) {
    field.input = document.getElementById(field.id);
    field.error = document.createElement('span');
    field.error.id = field.id + '-error';
    field.error.className = 'field-error';
    field.error.setAttribute('aria-live', 'polite');
    field.input.after(field.error);
    field.input.setAttribute('aria-describedby', field.error.id);
    function recheck() {
      if (field.input.hasAttribute('aria-invalid')) validate(field);
    }
    field.input.addEventListener('input', recheck);
    field.input.addEventListener('change', recheck);
  }
}
function validate(field) {
  const message = field.test(field.input);
  field.error.textContent = message;
  if (message) field.input.setAttribute('aria-invalid', 'true');
  else field.input.removeAttribute('aria-invalid');
  return !message;
}
prepareValidation();
form.noValidate = true;
form.addEventListener('submit', event => {
  event.preventDefault();
  const invalid = fields.filter(field => !validate(field));
  if (invalid.length) {
    result.textContent = 'Correct the highlighted fields. No information was sent.';
    invalid[0].input.focus();
    return;
  }
  result.textContent = 'Demo complete. The form passed validation and no information was sent or stored.';
});
