import {cart , removeFromCart, calculateCartQuantity, updateCartQuantity} from '../data/cart.js';
import {products} from '../data/products.js'
import { formatCurrency } from './utils/money.js';

calculateCartQuantity('js-checkout-items');

let cartSummaryHTML = ''

cart.forEach((cartItem) => {
    const productId = cartItem.productId;

    let matchingProduct;

    products.forEach((product) => {
        if(product.id === productId){
            matchingProduct = product;
        }
    });

    cartSummaryHTML +=

    `
     <div class="cart-item-container js-cart-item-container-${matchingProduct.id}">
            <div class="delivery-date">
              Delivery date: Tuesday, June 21
            </div>

            <div class="cart-item-details-grid">
              <img class="product-image"
                src="${matchingProduct.image}">

              <div class="cart-item-details">
                <div class="product-name">
                 ${matchingProduct.name}
                </div>
                <div class="product-price">
                  $${formatCurrency(matchingProduct.priceCents)}
                </div>
                <div class="product-quantity">
                  <span>
                    Quantity: <span class="quantity-label">${cartItem.quantity}</span>
                  </span>
                  <span class="update-quantity-link link-primary js-update-quantity"
                  data-product-id="${matchingProduct.id}">
                    Update
                  </span>
                  <input class="quantity-input js-none">
                  <span class="save-quantity-link link-primary js-none">Save</span>

                  <span class="delete-quantity-link link-primary js-delete-link"
                  data-product-id="${matchingProduct.id}">
                    Delete
                  </span>
                </div>
              </div>

              <div class="delivery-options">
                <div class="delivery-options-title">
                  Choose a delivery option:
                </div>
                <div class="delivery-option">
                  <input type="radio" checked
                    class="delivery-option-input"
                    name="delivery-option-${matchingProduct.id}">
                  <div>
                    <div class="delivery-option-date">
                      Tuesday, June 21
                    </div>
                    <div class="delivery-option-price">
                      FREE Shipping
                    </div>
                  </div>
                </div>
                <div class="delivery-option">
                  <input type="radio"
                    class="delivery-option-input"
                    name="delivery-option-${matchingProduct.id}">
                  <div>
                    <div class="delivery-option-date">
                      Wednesday, June 15
                    </div>
                    <div class="delivery-option-price">
                      $4.99 - Shipping
                    </div>
                  </div>
                </div>
                <div class="delivery-option">
                  <input type="radio"
                    class="delivery-option-input"
                    name="delivery-option-${matchingProduct.id}">
                  <div>
                    <div class="delivery-option-date">
                      Monday, June 13
                    </div>
                    <div class="delivery-option-price">
                      $9.99 - Shipping
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
    `;

document.querySelector('.js-order-summary').innerHTML = cartSummaryHTML;

document.querySelectorAll('.js-delete-link')
    .forEach((link) => {
        link.addEventListener('click' , () => {
            const productId = link.dataset.productId;
            removeFromCart(productId);

           const container = document.querySelector(`.js-cart-item-container-${productId}`)

           container.remove();

           calculateCartQuantity('js-checkout-items');
        });
    });
});

document.querySelectorAll('.js-update-quantity')
    .forEach((link) => {
      link.addEventListener('click', () => {
        const productId = link.dataset.productId;

      const container = document.querySelector(`.js-cart-item-container-${productId}`);

      container.querySelector('.js-none').classList.remove('js-none');

      container.querySelector('.save-quantity-link')
        .classList.remove('js-none');

      container.querySelector('.js-update-quantity').classList.add('js-none');

      container.querySelector('.save-quantity-link').addEventListener('click', () => {

      let number = Number(container.querySelector('.quantity-input').value);
     
      if (number >= 0 && number < 1000)
      {
        updateCartQuantity(productId, number);
        container.querySelector('.quantity-label').textContent = number;
      } 
      else 
      {
        alert('Quantity must be between 0 and 999');
      }

      container.querySelector('.quantity-label').textContent = number;

      container.querySelector('.js-none').classList.remove('js-none');

      container.querySelector('.save-quantity-link')
        .classList.add('js-none');

      container.querySelector('.quantity-input').classList.add('js-none');


      });
      container.querySelector('.quantity-input')
        .addEventListener('keydown', (event) => {
        if (event.key === 'Enter') 
        {
            container.querySelector('.save-quantity-link').click();
        }
    });

      });
    });