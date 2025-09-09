import { initSlider } from './slider.js';
import { initHeader } from './header.js';

fetch('footer.html')
    .then(res => res.text())
    .then(data => document.querySelector('footer').innerHTML = data);



window.addEventListener('DOMContentLoaded', () => {
  initHeader().then(() => { 
    const detailImg = document.getElementById('product-img');
    const detailTitle = document.getElementById('product-title');
    const detailDim = document.getElementById('product-dimension');
    const detailFormat = document.getElementById('product-format');
    const detailLicense = document.getElementById('product-license');
    const detailTags = document.getElementById('product-tags');
    const downloadBtn = document.getElementById('download-btn');

    const cardsGrid = document.getElementById('cards-grid');
    const pageInfo = document.getElementById('page-info');
    const pageButtonsContainer = document.getElementById('page-buttons');
    const prevBtn = document.getElementById('prev-btn');
    const nextBtn = document.getElementById('next-btn');

    const params = new URLSearchParams(window.location.search);
    const id = parseInt(params.get("id"));

    fetch('products.json')
      .then(res => res.json())
      .then(products => {
        const product = products.find(p => p.id === id);
        if(product){
          detailImg.src = product.img;
          detailTitle.textContent = product.title;
          detailDim.textContent = product.dimension;
          detailFormat.textContent = product.format;
          detailLicense.textContent = product.license;

          detailTags.innerHTML = product.tags.map(tag =>
            `<a href="search.html?tag=${encodeURIComponent(tag)}" class="tag-link">${tag}</a>`
          ).join(", ");

        
          downloadBtn.onclick = () => {
            const link = document.createElement('a');
            link.href = product.img;
            link.download = product.title + ".jpg";
            document.body.appendChild(link);
            link.click();
            link.remove();
          };
        


    };


        


          
 


        

        initSlider(products, cardsGrid, pageInfo, pageButtonsContainer, prevBtn, nextBtn, 8);
      });
  }); // initHeader sonrası
});




