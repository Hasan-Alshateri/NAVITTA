const fs = require('fs');
const path = require('path');
const dir = 'c:/Users/silen/OneDrive/Desktop/Navita';

// 1. Update index.html IDs
let indexP = path.join(dir, 'index.html');
let indexC = fs.readFileSync(indexP, 'utf8');

const map = {
  'id="product-1"': 'id="bag-p2"',
  'id="product-2"': 'id="bag-p3"',
  'id="product-3"': 'id="shoe-p1"',
  'id="product-4"': 'id="bag-p4"',
  'id="product-5"': 'id="shoe-p2"',
  'id="product-6"': 'id="bag-p1"'
};
for (const [oldId, newId] of Object.entries(map)) {
  indexC = indexC.replace(oldId, newId);
}
fs.writeFileSync(indexP, indexC);


// 2. Update script.js product click
let scriptP = path.join(dir, 'script.js');
let scriptC = fs.readFileSync(scriptP, 'utf8');

const oldScriptClick = `  // PRODUCT CARD CLICK
  // ════════════════════════════════════════
  productCards.forEach(card => {
    card.addEventListener('click', () => {
      const link = card.dataset.link;
      if (link) window.location.href = link;
    });
  });`;
  
const newScriptClick = `  // PRODUCT CARD CLICK
  // ════════════════════════════════════════
  productCards.forEach(card => {
    card.addEventListener('click', () => {
      if (card.id) {
        window.location.href = 'product.html?id=' + card.id;
      }
    });
  });`;
scriptC = scriptC.replace(oldScriptClick, newScriptClick);
// Add data.js to index.html ? No need, JS will just open product.html, product.html has data.js.
fs.writeFileSync(scriptP, scriptC);


// 3. Update pages.js product click
let pagesP = path.join(dir, 'pages.js');
let pagesC = fs.readFileSync(pagesP, 'utf8');

const oldPagesClickReg = /\/\/ PRODUCT CARD CLICK\r?\n[ \t]*\/\/ ════════════════════════════════════════\r?\n[ \t]*document\.querySelectorAll\('\.product-card'\)\.forEach\(card => \{\r?\n[ \t]*card\.addEventListener\('click', \(\) => \{\r?\n[ \t]*const name = card\.querySelector\('\.product-name'\)\.textContent;\r?\n[ \t]*showToast\(currentLang === 'ar' \? `عرض: \$\{name\}` : `Viewing: \$\{name\}`\);\r?\n[ \t]*\}\);\r?\n[ \t]*\}\);/g;

const newPagesClick = `// PRODUCT CARD CLICK
  // ════════════════════════════════════════
  document.querySelectorAll('.product-card').forEach(card => {
    card.addEventListener('click', () => {
      if (card.id) {
        window.location.href = 'product.html?id=' + card.id;
      }
    });
  });`;

pagesC = pagesC.replace(oldPagesClickReg, newPagesClick);
fs.writeFileSync(pagesP, pagesC);

console.log('Update mappings finished');
