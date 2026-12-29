import {cart , removeFromCart, calculateCartQuantity, updateCartQuantity, updateDeliveryOption} from '../../data/cart.js';
import {products} from '../../data/products.js'
import formatCurrency from '../utils/money.js';
import dayjs from 'https://unpkg.com/supersimpledev@8.5.0/dayjs/esm/index.js'
import {deliveryOptions} from '../../data/deliveryOptions.js'





const today = dayjs();
const deliveryDate = today.add(7, 'days');
console.log(deliveryDate.format('dddd, MMMM, D'));

export function renderOrderSummary()
{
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

      const deliveryOptionId = cartItem.deliveryOptionId ?? cartItem.deliveryOption ?? '1';
      const deliveryOption = deliveryOptions.find((option) => option.id === deliveryOptionId)
        ?? deliveryOptions[0];

      const deliveryDate = dayjs().add(deliveryOption.deliveryDays, 'days');
      const dateString = deliveryDate.format('dddd, MMMM, D');

      cartSummaryHTML +=

      `
      <div class="cart-item-container js-cart-item-container-${matchingProduct.id}">
              <div class="delivery-date">
                Delivery date: ${dateString}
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
                      ${deliveryOptionHTML(matchingProduct, cartItem)}
                </div>
              </div>
            </div>
      `;

  function deliveryOptionHTML(matchingProduct, cartItem)
  {
  let html = '';

    deliveryOptions.forEach((deliveryOptions) => {
      const oday = dayjs();
      const deliveryDate = today.add(deliveryOptions.deliveryDays,'days');
      const dateString = deliveryDate.format('dddd, MMMM, D');

      const priceString = deliveryOptions.priceCents === 0 ? 'FREE' : `$${formatCurrency(deliveryOptions.priceCents)} -`;

      const isChecked = deliveryOptions.id === (cartItem.deliveryOptionId ?? cartItem.deliveryOption ?? '1');

      html +=
      `
        <div class="delivery-option js-delivery-option"
        data-product-id="${matchingProduct.id}"
        data-delivery-option-id="${deliveryOptions.id}">
            <input type="radio"
              ${isChecked ? 'checked' : ''}
              class="delivery-option-input"
              name="delivery-option-${matchingProduct.id}">
            <div>
              <div class="delivery-option-date">
                ${dateString}
              </div>
              <div class="delivery-option-price">
                ${priceString} - Shipping
              </div>
            </div>
          </div>
      `
    });

    return html;
  }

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

      document.querySelectorAll('.js-delivery-option')
        .forEach((element) => {
          element.addEventListener('click', () => {
            const {productId, deliveryOptionId} = element.dataset;
            updateDeliveryOption(productId, deliveryOptionId)
            renderOrderSummary();
          });
        });
}