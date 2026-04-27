// Music Store Products Data
const products = [
    {
        id: 1,
        name: "Yamaha FG800 Acoustic Guitar",
        brand: "Yamaha",
        category: "guitar",
        price: 3500000,
        oldPrice: 4200000,
        rating: 4.8,
        reviews: 156,
        emoji: "🎸",
        badge: "Eng mashhur",
        badgeType: "hot"
    },
    {
        id: 2,
        name: "Fender Player Stratocaster",
        brand: "Fender",
        category: "guitar",
        price: 8500000,
        oldPrice: 10000000,
        rating: 4.9,
        reviews: 98,
        emoji: "🎸",
        badge: "Chegirma",
        badgeType: "discount"
    },
    {
        id: 3,
        name: "Yamaha P-45 Digital Piano",
        brand: "Yamaha",
        category: "piano",
        price: 6500000,
        rating: 4.7,
        reviews: 234,
        emoji: "🎹",
        badge: "Yangi",
        badgeType: "new"
    },
    {
        id: 4,
        name: "Roland TD-17 Electronic Drum Kit",
        brand: "Roland",
        category: "drum",
        price: 12000000,
        oldPrice: 15000000,
        rating: 4.9,
        reviews: 87,
        emoji: "🥁",
        badge: "Professional",
        badgeType: "hot"
    },
    {
        id: 5,
        name: "Shure SM58 Vocal Microphone",
        brand: "Shure",
        category: "mic",
        price: 1200000,
        rating: 4.8,
        reviews: 445,
        emoji: "🎤",
        badge: null
    },
    {
        id: 6,
        name: "Sony WH-1000XM5 Headphones",
        brand: "Sony",
        category: "headphone",
        price: 2500000,
        oldPrice: 3000000,
        rating: 4.9,
        reviews: 567,
        emoji: "🎧",
        badge: "Chegirma",
        badgeType: "discount"
    },
    {
        id: 7,
        name: "Gibson Les Paul Standard",
        brand: "Gibson",
        category: "guitar",
        price: 18000000,
        rating: 4.9,
        reviews: 45,
        emoji: "🎸",
        badge: "Premium",
        badgeType: "new"
    },
    {
        id: 8,
        name: "Casio CDP-S110 Digital Piano",
        brand: "Casio",
        category: "piano",
        price: 4800000,
        rating: 4.6,
        reviews: 123,
        emoji: "🎹",
        badge: null
    },
    {
        id: 9,
        name: "Pearl Export Drum Kit",
        brand: "Pearl",
        category: "drum",
        price: 9500000,
        rating: 4.7,
        reviews: 78,
        emoji: "🥁",
        badge: null
    },
    {
        id: 10,
        name: "Audio-Technica AT2020",
        brand: "Audio-Technica",
        category: "mic",
        price: 850000,
        rating: 4.7,
        reviews: 234,
        emoji: "🎤",
        badge: "Yangi",
        badgeType: "new"
    },
    {
        id: 11,
        name: "Sennheiser HD 560S",
        brand: "Sennheiser",
        category: "headphone",
        price: 3200000,
        rating: 4.8,
        reviews: 189,
        emoji: "🎧",
        badge: null
    },
    {
        id: 12,
        name: "Fender Acoustic Kit",
        brand: "Fender",
        category: "guitar",
        price: 4500000,
        rating: 4.8,
        reviews: 234,
        emoji: "🎸",
        badge: null
    },
    {
        id: 13,
        name: "Guitar Pick Set",
        brand: "Dunlop",
        category: "accessory",
        price: 85000,
        rating: 4.5,
        reviews: 567,
        emoji: "🎵",
        badge: null
    },
    {
        id: 14,
        name: "Guitar String Ernie Ball",
        brand: "Ernie Ball",
        category: "accessory",
        price: 120000,
        rating: 4.8,
        reviews: 890,
        emoji: "🎵",
        badge: null
    },
    {
        id: 15,
        name: "Guitar Stand",
        brand: "Hercules",
        category: "accessory",
        price: 450000,
        rating: 4.7,
        reviews: 234,
        emoji: "🎵",
        badge: null
    },
    {
        id: 16,
        name: "Korg Minilogue XD Synth",
        brand: "Korg",
        category: "piano",
        price: 4200000,
        rating: 4.6,
        reviews: 78,
        emoji: "🎹",
        badge: "Yangi",
        badgeType: "new"
    }
];

const brands = [
    { name: "Yamaha", emoji: "🎹" },
    { name: "Fender", emoji: "🎸" },
    { name: "Gibson", emoji: "🎸" },
    { name: "Roland", emoji: "🥁" },
    { name: "Sony", emoji: "🎧" },
    { name: "Shure", emoji: "🎤" },
    { name: "Casio", emoji: "🎹" },
    { name: "Pearl", emoji: "🥁" },
    { name: "Sennheiser", emoji: "🎧" },
    { name: "Korg", emoji: "🎹" }
];

let cart = [];
let wishlist = [];
let currentFilter = 'all';

// Render Functions
function renderProducts(productsToRender, containerId) {
    const container = document.getElementById(containerId);
    container.innerHTML = productsToRender.map(product => `
        <div class="product-card">
            ${product.badge ? `<span class="badge ${product.badgeType}">${product.badge}</span>` : ''}
            ${product.oldPrice ? `<span class="discount">-${Math.round((1 - product.price / product.oldPrice) * 100)}%</span>` : ''}
            <div class="image">
                ${product.emoji}
            </div>
            <div class="info">
                <p class="category">${getCategoryName(product.category)}</p>
                <h3>${product.name}</h3>
                <p class="brand">${product.brand}</p>
                <div class="price">
                    ${product.price.toLocaleString()} so'm
                    ${product.oldPrice ? `<span class="old-price">${product.oldPrice.toLocaleString()} so'm</span>` : ''}
                </div>
                <div class="rating">
                    ${'★'.repeat(Math.floor(product.rating))}${'☆'.repeat(5 - Math.floor(product.rating))} ${product.rating} (${product.reviews})
                </div>
                <div class="actions">
                    <button class="add-to-cart" onclick="addToCart(${product.id})">Savatga Qo'shish</button>
                    <button class="add-to-wishlist" onclick="toggleWishlistItem(${product.id})"><i class="fas fa-heart"></i></button>
                </div>
            </div>
        </div>
    `).join('');
}

function getCategoryName(category) {
    const names = {
        guitar: "Gitaralar",
        piano: "Klavierlar",
        drum: "Barabanlar",
        mic: "Mikrofonlar",
        headphone: "Quloqchinlar",
        accessory: "Aksessuarlar"
    };
    return names[category] || category;
}

// Cart Functions
function addToCart(id) {
    const product = products.find(p => p.id === id);
    const existing = cart.find(item => item.id === id);
    
    if (existing) {
        existing.quantity++;
    } else {
        cart.push({ ...product, quantity: 1 });
    }
    
    updateCartUI();
    alert(`${product.name} savatga qo'shildi!`);
}

function removeFromCart(id) {
    cart = cart.filter(item => item.id !== id);
    updateCartUI();
}

function changeQuantity(id, change) {
    const item = cart.find(i => i.id === id);
    if (item) {
        item.quantity += change;
        if (item.quantity <= 0) {
            cart = cart.filter(i => i.id !== id);
        }
    }
    updateCartUI();
}

function updateCartUI() {
    const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);
    document.getElementById('cartCount').textContent = cartCount;
    
    const cartItems = document.getElementById('cartItems');
    if (cart.length === 0) {
        cartItems.innerHTML = '<p class="empty">Savat hozircha bo\'sh</p>';
    } else {
        cartItems.innerHTML = cart.map(item => `
            <div class="cart-item">
                <div class="image">${item.emoji}</div>
                <div class="details">
                    <h4>${item.name}</h4>
                    <p class="price">${item.price.toLocaleString()} so'm</p>
                    <div class="qty">
                        <button onclick="changeQuantity(${item.id}, -1)">-</button>
                        <span>${item.quantity}</span>
                        <button onclick="changeQuantity(${item.id}, 1)">+</button>
                    </div>
                </div>
            </div>
        `).join('');
    }
    
    const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
    document.getElementById('cartTotal').textContent = total.toLocaleString() + ' so\'m';
}

function toggleCart() {
    document.getElementById('cartSidebar').classList.toggle('active');
    document.getElementById('overlay').classList.toggle('active');
}

// Wishlist Functions
function toggleWishlistItem(id) {
    const product = products.find(p => p.id === id);
    const existing = wishlist.find(item => item.id === id);
    
    if (existing) {
        wishlist = wishlist.filter(item => item.id !== id);
    } else {
        wishlist.push(product);
    }
    
    updateWishlistUI();
    renderProducts(currentFilter === 'all' ? products : products.filter(p => p.category === currentFilter), 'productGrid');
}

function updateWishlistUI() {
    document.getElementById('wishlistCount').textContent = wishlist.length;
    
    const wishlistItems = document.getElementById('wishlistItems');
    if (wishlist.length === 0) {
        wishlistItems.innerHTML = '<p class="empty">Sevimlilar ro\'yxati bo\'sh</p>';
    } else {
        wishlistItems.innerHTML = wishlist.map(item => `
            <div class="wishlist-item">
                <div class="image">${item.emoji}</div>
                <div class="details">
                    <h4>${item.name}</h4>
                    <p class="price">${item.price.toLocaleString()} so'm</p>
                </div>
            </div>
        `).join('');
    }
}

function toggleWishlist() {
    document.getElementById('wishlistSidebar').classList.toggle('active');
    document.getElementById('overlay').classList.toggle('active');
}

function closeAll() {
    document.getElementById('cartSidebar').classList.remove('active');
    document.getElementById('wishlistSidebar').classList.remove('active');
    document.getElementById('overlay').classList.remove('active');
}

// Filter Products
function filterProducts(category) {
    currentFilter = category;
    
    document.querySelectorAll('.category-menu a').forEach(a => a.classList.remove('active'));
    event.target.classList.add('active');
    
    const filtered = category === 'all' ? products : products.filter(p => p.category === category);
    renderProducts(filtered, 'productGrid');
}

// Search Function
function searchProducts() {
    const query = document.getElementById('searchInput').value.toLowerCase();
    if (!query) {
        renderProducts(currentFilter === 'all' ? products : products.filter(p => p.category === currentFilter), 'productGrid');
        return;
    }
    
    const filtered = products.filter(p => 
        p.name.toLowerCase().includes(query) || 
        p.brand.toLowerCase().includes(query)
    );
    renderProducts(filtered, 'productGrid');
}

// Checkout
function checkout() {
    if (cart.length === 0) {
        alert('Savat bo\'sh!');
        return;
    }
    const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
    alert(`Buyurtmangiz qabul qilindi!\nJami: ${total.toLocaleString()} so'm\n\nTeorak siz bilan bog'lanamiz.`);
    cart = [];
    updateCartUI();
    closeAll();
}

// Event Listeners
document.getElementById('searchBtn').addEventListener('click', searchProducts);
document.getElementById('searchInput').addEventListener('keypress', (e) => {
    if (e.key === 'Enter') searchProducts();
});

document.getElementById('newsletterForm').addEventListener('submit', (e) => {
    e.preventDefault();
    alert('Muvaffaqiyatli obuna bo\'ldingiz! Rahmat.');
    e.target.reset();
});

// Render initial products
renderProducts(products, 'productGrid');
renderProducts(products.slice(8), 'newProductGrid');

// Render brands
document.getElementById('brandGrid').innerHTML = brands.map(brand => `
    <div class="brand-card" onclick="filterByBrand('${brand.name}')">
        <div class="logo">${brand.emoji}</div>
        <h3>${brand.name}</h3>
    </div>
`).join('');

function filterByBrand(brandName) {
    const filtered = products.filter(p => p.brand === brandName);
    document.getElementById('productGrid').innerHTML = filtered.length > 0 
        ? renderProducts(filtered, '', true)
        : '<p>Bu brendda mahsulot yo\'q</p>';
    document.getElementById('products').scrollIntoView({ behavior: 'smooth' });
}

// Helper to render into string
function renderProductsToString(productsToRender) {
    return productsToRender.map(product => `
        <div class="product-card">
            ${product.badge ? `<span class="badge ${product.badgeType}">${product.badge}</span>` : ''}
            ${product.oldPrice ? `<span class="discount">-${Math.round((1 - product.price / product.oldPrice) * 100)}%</span>` : ''}
            <div class="image">
                ${product.emoji}
            </div>
            <div class="info">
                <p class="category">${getCategoryName(product.category)}</p>
                <h3>${product.name}</h3>
                <p class="brand">${product.brand}</p>
                <div class="price">
                    ${product.price.toLocaleString()} so'm
                    ${product.oldPrice ? `<span class="old-price">${product.oldPrice.toLocaleString()} so'm</span>` : ''}
                </div>
                <div class="rating">
                    ${'★'.repeat(Math.floor(product.rating))}${'☆'.repeat(5 - Math.floor(product.rating))} ${product.rating} (${product.reviews})
                </div>
                <div class="actions">
                    <button class="add-to-cart" onclick="addToCart(${product.id})">Savatga Qo'shish</button>
                    <button class="add-to-wishlist" onclick="toggleWishlistItem(${product.id})"><i class="fas fa-heart"></i></button>
                </div>
            </div>
        </div>
    `).join('');
}