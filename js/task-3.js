'use strict';

const nameInput = document.querySelector('#name-input');
const nameOutput = document.querySelector('#name-output');

nameInput.addEventListener('input', event => {
  const trimmedValue = event.target.value.trim();
  if (trimmedValue !== '') {
    nameOutput.textContent = event.target.value;
  } else {
    nameOutput.textContent = 'Anonymous';
  }
});

// const bodyTask_3 = document.querySelector('body');
// bodyTask_3.classList.add('body-task-3');

// const htmlTask_3 = document.querySelector('html');
// htmlTask_3.classList.add('html-task-3');

const newDiv = document.createElement('div');
nameInput.insertAdjacentElement('beforebegin', newDiv);
newDiv.insertAdjacentElement('afterbegin', nameInput);

const header_h1 = document.querySelector('h1');
newDiv.insertAdjacentElement('beforeend', header_h1);

newDiv.classList.add('wrapper-task-3');
