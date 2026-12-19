'use strict';

const totalQty = document.querySelectorAll('.item');

console.log(`Number of categories: ${totalQty.length}`);

for (const item of totalQty) {
  console.log(`Category: ${item.querySelector('h2').textContent}`);
  console.log(`Elements: ${item.querySelectorAll('li').length}`);
}
