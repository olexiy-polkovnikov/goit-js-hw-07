'use strict';

const form = document.querySelector('.login-form');

form.addEventListener('submit', event => {
  event.preventDefault();

  const formData = new FormData(event.target);

  for (const [key, value] of formData) {
    formData.set(key, value.trim());
  }

  const formValues = [...formData.values()];

  if (formValues.includes('')) {
    alert('All form fields must be filled in');
  } else {
    const collectedData = Object.fromEntries(formData);
    console.log(collectedData);
    form.reset();
  }
});
