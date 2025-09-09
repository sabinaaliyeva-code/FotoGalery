import { initHeader, initNav, initSearchBox, initPageTransition } from './header.js';

export function initSlider(products, cardsGrid, pageInfo, pageButtonsContainer, prevBtn, nextBtn, cardsPerPage = 8) {
  let currentPage = 1;
  const totalPages = Math.ceil(products.length / cardsPerPage);

  function renderSlider(){
    cardsGrid.innerHTML = '';
    const start = (currentPage - 1) * cardsPerPage;
    const end = start + cardsPerPage;
    const pageCards = products.slice(start, end);

    pageCards.forEach(product => {
      const cardDiv = document.createElement('div');
      cardDiv.classList.add('card');
      cardDiv.dataset.id = product.id;

      
      const viewsKey = `product-${product.id}-views`;
      const currentViews = parseInt(localStorage.getItem(viewsKey)) || product.views;

      cardDiv.innerHTML = `
        <div class="img-container">
          <img src="${product.img}" alt="${product.title}">
          <div class="img-overlay">${product.title}</div>
          <div class="img-border"></div>
        </div>
        <div class="card-info">
          <span class="views">${currentViews} views</span>
          <span class="date">${product.date}</span>
        </div>
      `;

      cardDiv.addEventListener('dblclick', () => {
        const clickedProduct = products.find(p => p.id === product.id);
        if(clickedProduct){
          
          let newViews = currentViews + 1;
          localStorage.setItem(viewsKey, newViews);

          
          cardDiv.querySelector('.views').textContent = newViews + ' views';

          
          window.location.href = `detail.html?id=${clickedProduct.id}`;
        }
      });

      cardsGrid.appendChild(cardDiv);
    });

    pageInfo.textContent = `Page ${currentPage} of ${totalPages}`;
  }

  function renderPageButtons(){
    pageButtonsContainer.innerHTML = '';
    for(let i=1; i<=totalPages; i++){
      const btn = document.createElement('button');
      btn.textContent = i;
      if(i === currentPage) btn.classList.add('active');

      btn.addEventListener('click', () => {
        currentPage = i;
        renderSlider();
        renderPageButtons();
      });

      pageButtonsContainer.appendChild(btn);
    }
  }
  

  prevBtn.addEventListener('click', () => {
    if(currentPage > 1) currentPage--;
    renderSlider();
    renderPageButtons();
  });

  nextBtn.addEventListener('click', () => {
    if(currentPage < totalPages) currentPage++;
    renderSlider();
    renderPageButtons();
  });


  renderSlider();
  renderPageButtons();
}

