// محصولات گالری رویا
const products = [
    {
        id: 1,
        title: "نقاشی دیجیتال کلاسیک مدرن",
        category: "art",
        priceUSDT: 45,
        priceToman: "۲,۹۵۰,۰۰۰ تومان",
        desc: "اثری بی‌نظیر با جزئیات فوق‌العاده بالا، مناسب دکوراسیون لوکس و گالری‌های آنلاین.",
        icon: "fa-solid fa-palette"
    },
    {
        id: 2,
        title: "کاریکاتور حرفه‌ای پرتره",
        category: "art",
        priceUSDT: 25,
        priceToman: "۱,۶۵۰,۰۰۰ تومان",
        desc: "طراحی کاریکاتور دیجیتال باکیفیت عالی بر اساس عکس سفارشی شما.",
        icon: "fa-solid fa-face-laugh"
    },
    {
        id: 3,
        title: "انیمیشن کوتاه هنری و مفهومی",
        category: "art",
        priceUSDT: 90,
        priceToman: "۵,۹۰۰,۰۰۰ تومان",
        desc: "موشن‌گرافیک و انیمیشن دیجیتال اختصاصی با بالاترین استانداردهای بصری.",
        icon: "fa-solid fa-film"
    }
];

const smartLogos = [
    {
        id: 4,
        title: "لوگوی هوشمند هوش مصنوعی (سبک بنز / خودرویی)",
        category: "logo",
        priceUSDT: 150,
        priceToman: "۹,۸۰۰,۰۰۰ تومان",
        desc: "لوگوی فوق‌العاده لوکس و مینیمال مناسب شرکت‌های خودروسازی، برندهای مدرن و استارتاپ‌های جهانی.",
        icon: "fa-solid fa-car-side"
    },
    {
        id: 5,
        title: "لوگوموشن هوشمند سه‌بعدی",
        category: "logo",
        priceUSDT: 120,
        priceToman: "۷,۹۰۰,۰۰۰ تومان",
        desc: "هویت بصری متحرک با تکنولوژی هوش مصنوعی، کاملاً انحصاری و جهانی.",
        icon: "fa-solid fa-cube"
    }
];

let cart = [];

// بارگذاری محصولات در صفحه
function renderProducts() {
    const galleryGrid = document.getElementById('products-grid');
    const logosGrid = document.getElementById('logos-grid');

    galleryGrid.innerHTML = products.map(p => createProductCard(p)).join('');
    logosGrid.innerHTML = smartLogos.map(p => createProductCard(p)).join('');
}

function createProductCard(product) {
    return `
        <div class="product-card">
            <div class="product-img">
                <i class="${product.icon}"></i>
            </div>
            <div class="product-info">
                <h4>${product.title}</h4>
                <p>${product.desc}</p>
                <div class="product-price">${product.priceUSDT} USDT <span style="font-size:12px; color:#9ca3af;">(${product.priceToman})</span></div>
                <button onclick="addToCart(${product.id})" class="btn btn-primary" style="width:100%;">افزودن به سبد خرید</button>
            </div>
        </div>
    `;
}

// مدیریت سبد خرید
function addToCart(productId) {
    const allItems = [...products, ...smartLogos];
    const item = allItems.find(p => p.id === productId);
    if(item) {
        cart.push(item);
        updateCartUI();
        alert('محصول با موفقیت به سبد خرید اضافه شد!');
    }
}

function updateCartUI() {
    document.getElementById('cart-count').innerText = cart.length;
    const cartItemsList = document.getElementById('cart-items');
    
    if(cart.length === 0) {
        cartItemsList.innerHTML = '<p style="color:var(--text-muted); text-align:center;">سبد خرید شما خالی است.</p>';
        document.getElementById('cart-total-price').innerText = '۰ تتر';
        return;
    }

    cartItemsList.innerHTML = cart.map((item, index) => `
        <div class="cart-item">
            <span>${item.title}</span>
            <span>${item.priceUSDT} USDT</span>
            <button onclick="removeFromCart(${index})" style="background:transparent; color:#ef4444; border:none; cursor:pointer;"><i class="fa-solid fa-trash"></i></button>
        </div>
    `).join('');

    const totalUSDT = cart.reduce((sum, item) => sum + item.priceUSDT, 0);
    document.getElementById('cart-total-price').innerText = `${totalUSDT} USDT`;
}

function removeFromCart(index) {
    cart.splice(index, 1);
    updateCartUI();
}

function openCart() {
    document.getElementById('cart-modal').style.display = 'flex';
}

function closeCart() {
    document.getElementById('cart-modal').style.display = 'none';
}

function copyWallet() {
    const walletText = "TAxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx"; // آدرس ولت تتر شما
    navigator.clipboard.writeText(walletText);
    alert('آدرس کیف پول تتر کپی شد!');
}

function submitOrder() {
    const txid = document.getElementById('txid-input').value;
    if(!txid) {
        alert('لطفاً کد پیگیری تراکنش (TxID) یا اطلاعات پرداخت را وارد کنید.');
        return;
    }
    alert('سفارش شما با موفقیت ثبت شد و برای تایید به مدیریت ارسال گردید. فایل نهایی پس از تایید تراکنش به ایمیل یا تلگرام شما ارسال می‌شود.');
    cart = [];
    updateCartUI();
    closeCart();
    document.getElementById('txid-input').value = '';
}

// اجرای اولیه
window.onload = renderProducts;
