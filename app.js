const products = [
    { id: 1, name: "نقاشی دیجیتال", price: 45 },
    { id: 2, name: "کاریکاتور", price: 25 },
    { id: 3, name: "لوگوی هوشمند", price: 150 }
];

let cart = [];

function renderProducts() {
    const grid = document.getElementById('products');
    grid.innerHTML = products.map(p => `
        <div style="border: 1px solid #ddd; padding: 15px; margin: 10px; border-radius: 8px;">
            <h3>${p.name}</h3>
            <p>${p.price} USDT</p>
            <button onclick="addToCart(${p.id})" style="background: #007bff; color: white; border: none; padding: 8px 15px; cursor: pointer; border-radius: 4px;">افزودن به سبد</button>
        </div>
    `).join('');
}

function addToCart(id) {
    const product = products.find(p => p.id === id);
    cart.push(product);
    document.getElementById('cartCount').innerText = cart.length;
    alert(product.name + " به سبد اضافه شد!");
}

document.getElementById('cartBtn').onclick = () => {
    const modal = document.getElementById('cartModal');
    const list = document.getElementById('cartItemsList');
    const total = document.getElementById('cartTotalPrice');
    
    list.innerHTML = cart.length === 0 ? "<p>سبد خرید خالی است.</p>" : cart.map(item => `<p>${item.name} - ${item.price} USDT</p>`).join('');
    total.innerText = cart.reduce((sum, item) => sum + item.price, 0);
    modal.style.display = 'block';
};

document.getElementById('closeCart').onclick = () => {
    document.getElementById('cartModal').style.display = 'none';
};

renderProducts();
