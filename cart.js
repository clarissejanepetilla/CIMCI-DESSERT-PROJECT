// Sample product data for demonstration purposes
const products = {
    1: { id: 1, name: "Leche Flan", price: 150.00 },
    2: { id: 2, name: "Empanada", price: 20.00 },
    3: { id: 3, name: "Banana Cake", price: 100.00 },
    4: { id: 4, name: "Chocolate Cake Delight", price: 250.00 },
    5: { id: 5, name: "Mocha and Mango Graham Cupcake Box Set", price: 300.00 },
    6: { id: 6, name: "Yema Cake Deluxe", price: 500.00 }
};

// Function to render cart items
function renderCart() {
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    const cartList = document.querySelector('.cart-list');
    const cartTotal = document.getElementById('cart-total');
    cartList.innerHTML = '';
    let total = 0;

    cart.forEach(productId => {
        const product = products[productId];
        if (product) {
            const cartItem = document.createElement('div');
            cartItem.className = 'cart-item';
            cartItem.innerHTML = `
                <h3>${product.name}</h3>
                <p>₱${product.price.toFixed(2)}</p>
                <button class="remove-from-cart" data-id="${product.id}">Remove</button>
            `;
            cartList.appendChild(cartItem);
            total += product.price;
        }
    });

    cartTotal.textContent = `Total: ₱${total.toFixed(2)}`;

    document.querySelectorAll('.remove-from-cart').forEach(button => {
        button.addEventListener('click', () => {
            const productId = button.getAttribute('data-id');
            removeFromCart(productId);
        });
    });
}

// Function to remove product from cart
function removeFromCart(productId) {
    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    cart = cart.filter(id => id != productId);
    localStorage.setItem('cart', JSON.stringify(cart));
    renderCart();
}

// Initialize cart on page load
document.addEventListener('DOMContentLoaded', () => {
    renderCart();
});
