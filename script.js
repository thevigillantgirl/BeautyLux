// Mock Data for Products
const products = [
    {
        id: 1,
        name: "Sérum Iluminador Vitamina C",
        desc: "Pele radiante e protegida contra radicais livres.",
        price: "R$ 189,90",
        category: "skincare",
        image: "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&q=80&w=400",
        tag: "NOVO"
    },
    {
        id: 2,
        name: "Creme de Noite Nutritivo",
        desc: "Hidratação profunda para todos os tipos de pele.",
        price: "R$ 145,00",
        category: "skincare",
        image: "https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&q=80&w=400",
        tag: "BEST SELLER"
    },
    {
        id: 3,
        name: "Óleo Facial Regenerador",
        desc: "Mix de óleos essenciais para restauração celular.",
        price: "R$ 210,00",
        category: "skincare",
        image: "https://images.unsplash.com/photo-1601049541289-9b1b7bbbfe19?auto=format&fit=crop&q=80&w=400",
        tag: "NOVO"
    },
    {
        id: 4,
        name: "Batom Matte Silk",
        desc: "Cor intensa e hidratação por 12 horas.",
        price: "R$ 89,00",
        category: "maquiagem",
        image: "https://images.unsplash.com/photo-1586790170053-202e8d4738fc?auto=format&fit=crop&q=80&w=400",
        tag: "NOVO"
    }
];

// DOM Elements
const productsGrid = document.getElementById('products-grid');
const categoryChips = document.querySelectorAll('.chip');

// Initialize Products
function displayProducts(category = 'skincare') {
    productsGrid.innerHTML = '';
    
    const filteredProducts = products.filter(p => p.category === category);
    
    filteredProducts.forEach(product => {
        const cardWrapper = document.createElement('div');
        cardWrapper.className = 'product-card-3d-wrapper';
        
        cardWrapper.innerHTML = `
            <div class="product-card">
                <div class="shine"></div>
                ${product.tag ? `<span class="product-tag">${product.tag}</span>` : ''}
                <div class="wishlist-icon">♡</div>
                <img src="${product.image}" alt="${product.name}" class="product-image">
                <div class="product-info">
                    <h3 class="product-name">${product.name}</h3>
                    <p class="product-desc">${product.desc}</p>
                    <div class="product-footer">
                        <span class="product-price">${product.price}</span>
                        <div class="buy-btn">🛒</div>
                    </div>
                </div>
            </div>
        `;
        
        productsGrid.appendChild(cardWrapper);
        init3DEffect(cardWrapper);
    });
}

// Category Filtering
categoryChips.forEach(chip => {
    chip.addEventListener('click', () => {
        categoryChips.forEach(c => c.classList.remove('active'));
        chip.classList.add('active');
        displayProducts(chip.dataset.category);
    });
});

// 3D Tilt Effect Logic
function init3DEffect(wrapper) {
    const card = wrapper.querySelector('.product-card');
    const shine = wrapper.querySelector('.shine');
    
    let isMoving = false;
    let requestId = null;
    
    const handleMove = (e) => {
        const rect = wrapper.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        
        const rotateX = ((y - centerY) / centerY) * -15; // Max 15 deg
        const rotateY = ((x - centerX) / centerX) * 15; // Max 15 deg
        
        // Shine position
        const shineX = (x / rect.width) * 100;
        const shineY = (y / rect.height) * 100;
        
        updateTransform(card, shine, rotateX, rotateY, shineX, shineY);
    };

    const updateTransform = (el, shineEl, rX, rY, sX, sY) => {
        el.style.transform = `perspective(1000px) rotateX(${rX}deg) rotateY(${rY}deg) scale3d(1.02, 1.02, 1.02)`;
        shineEl.style.opacity = '1';
        shineEl.style.background = `radial-gradient(circle at ${sX}% ${sY}%, rgba(255,255,255,0.4) 0%, rgba(255,255,255,0) 60%)`;
    };

    const resetTransform = () => {
        card.style.transform = `perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)`;
        shine.style.opacity = '0';
    };

    wrapper.addEventListener('mousemove', (e) => {
        if (requestId) cancelAnimationFrame(requestId);
        requestId = requestAnimationFrame(() => handleMove(e));
    });

    wrapper.addEventListener('mouseleave', () => {
        if (requestId) cancelAnimationFrame(requestId);
        requestId = requestAnimationFrame(resetTransform);
    });
}

// Initial Call
document.addEventListener('DOMContentLoaded', () => {
    displayProducts('skincare');
});
