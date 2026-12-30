import {cart} from '../../data/cart.js';

export function renderCheckoutHeader()
{
    let cartQuantity = 0;

    cart.forEach((cartItem) => {
        cartQuantity += cartItem.quantity;
    });

    if(cartQuantity === 0)
    {
        document.querySelector(`.checkout-header-middle-section`)
        .innerHTML = '';
    }
    else
    {
        document.querySelector(`.checkout-header-middle-section`)
        .innerHTML = `Checkout (<a class="return-to-home-link js-checkout-items" href="amazon.html">${cartQuantity} items</a>)`;
    }

}