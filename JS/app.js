import { initSlider } from './slider.js';
import { initHeader } from './header.js';

window.addEventListener('DOMContentLoaded', () => {
  initHeader();

  const cardsGrid = document.getElementById('cards-grid');
  const pageInfo = document.getElementById('page-info');
  const pageButtonsContainer = document.getElementById('page-buttons');
  const prevBtn = document.getElementById('prev-btn');
  const nextBtn = document.getElementById('next-btn');

  fetch('products.json')
    .then(res => res.json())
    .then(products => {
      initSlider(products, cardsGrid, pageInfo, pageButtonsContainer, prevBtn, nextBtn, 16);
    });

  fetch('footer.html')
    .then(res => res.text())
    .then(data => document.querySelector('footer').innerHTML = data);
});
