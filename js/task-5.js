function getRandomHexColor() {
  return `#${Math.floor(Math.random() * 16777215)
    .toString(16)
    .padStart(6, 0)}`;
}

const btnToChangeColor = document.querySelector('.change-color');
const body = document.querySelector('body');
const spanWithColor = document.querySelector('.color');

btnToChangeColor.addEventListener('click', () => {
  const currentColor = getRandomHexColor();
  body.style.backgroundColor = currentColor;
  spanWithColor.textContent = currentColor;
});
