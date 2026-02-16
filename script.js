// Product Data
const products = [
    {
        id: 1,
        name: "Sérum Luminoso Intensivo",
        category: "skincare",
        price: 189.90,
        shortDesc: "Sérum facial com vitamina C e ácido hialurônico para pele radiante.",
        fullDesc: "Nosso Sérum Luminoso Intensivo é uma fórmula avançada que combina os benefícios antioxidantes da Vitamina C pura com a hidratação profunda do ácido hialurônico de baixo peso molecular. Ideal para combater manchas e uniformizar o tom da pele.",
        ingredients: "Aqua, Ascorbic Acid (Vitamin C), Hyaluronic Acid, Ferulic Acid, Vitamin E, Glycerin, Phenoxyethanol.",
        usage: "Aplique 3-4 gotas no rosto limpo e seco pela manhã antes do protetor solar.",
        images: ["p1.jpg"],
        stock: 15,
        tag: "NOVO"
    },
    {
        id: 2,
        name: "Hidratante Facial Premium",
        category: "skincare",
        price: 149.90,
        shortDesc: "Creme hidratante com ácido hialurônico e colágeno vegetal.",
        fullDesc: "Um hidratante rico porém leve, desenvolvido para restaurar a barreira cutânea e proporcionar hidratação por 24 horas. Contém esqualano e ceramidas para uma pele visivelmente mais macia.",
        ingredients: "Aqua, Squalane, Ceramides, Vegetable Collagen, Hyaluronic Acid, Shea Butter.",
        usage: "Uso diário, manhã e noite, após o sérum.",
        images: ["p2.jpg"],
        stock: 22,
        tag: "BEST SELLER"
    },
    {
        id: 3,
        name: "Creme Anti-Idade Luxo",
        category: "skincare",
        price: 279.90,
        shortDesc: "Tratamento anti-idade com peptídeos e retinol encapsulado.",
        fullDesc: "O auge da nossa ciência. Este creme combina Retinol encapsulado para renovação celular sem irritação e um complexo de 5 peptídeos que estimulam a produção natural de colágeno.",
        ingredients: "Aqua, Retinol, Palmitoyl Pentapeptide-4, Niacinamide, Glycerin, Jojoba Oil.",
        usage: "Aplique apenas à noite. Comece usando em noites alternadas para adaptação.",
        images: ["p3.jpg"],
        stock: 8,
        tag: "PREMIUM"
    },
    {
        id: 4,
        name: "Base Luminous Silk",
        category: "maquiagem",
        price: 195.00,
        shortDesc: "Base leve com acabamento natural e hidratante.",
        fullDesc: "Sinta sua pele respirar com a Luminous Silk. Cobertura média construível que deixa um brilho natural de 'pele saudável'. Infundida com sérum hidratante.",
        ingredients: "Water, Cyclopentasiloxane, Titanium Dioxide, Serum Complex, Pigments.",
        usage: "Aplique com pincel ou esponja úmida partindo do centro do rosto.",
        images: ["p4.jpg"],
        stock: 45,
        tag: "NOVO"
    },
    {
        id: 5,
        name: "Paleta Royal Eyes",
        category: "maquiagem",
        price: 215.00,
        shortDesc: "Sombras altamente pigmentadas em tons terrosos e metálicos.",
        fullDesc: "12 cores versáteis inspiradas na paleta da natureza. Textura amanteigada que esfuma com facilidade e longa duração.",
        ingredients: "Talc, Mica, Mineral Oil, Pigments.",
        usage: "Use os tons matte para marcar o concavo e os metálicos para iluminar a pálpebra.",
        images: ["p5.jpg"],
        stock: 12,
        tag: "LIMITADO"
    },
    {
        id: 6,
        name: "Spray Fixador Dewy",
        category: "maquiagem",
        price: 120.00,
        shortDesc: "Fixação prolongada com acabamento radiante.",
        fullDesc: "Mantenha sua maquiagem intacta o dia todo com o nosso Stay All Day Spray. Deixa um leve glow e controla a oleosidade.",
        ingredients: "Alcohol Denat, Water, PVP, Aloe Vera Extract, Fragrance.",
        usage: "Borrife a 20cm de distância do rosto após finalizar a maquiagem.",
        images: ["p6.jpg"],
        stock: 30,
        tag: "NOVO"
    }
];

// State Management
let cart = JSON.parse(localStorage.getItem('beautylux_cart')) || [];
let reviews = JSON.parse(localStorage.getItem('beautylux_reviews')) || {};

function saveCart() {
    localStorage.setItem('beautylux_cart', JSON.stringify(cart));
    updateCartBadge();
}

function updateCartBadge() {
    const count = cart.reduce((acc, item) => acc + item.qty, 0);
    const badge = document.getElementById('cart-count');
    if (badge) badge.innerText = count;
}

// Router
const app = document.getElementById('app');

window.addEventListener('hashchange', router);
window.addEventListener('load', router);

function router() {
    const path = window.location.hash.slice(1) || '/';

    if (path === '/') {
        renderHome();
    } else if (path.startsWith('/produto/')) {
        const id = parseInt(path.split('/')[2]);
        renderProductDetail(id);
    } else if (path === '/cart') {
        renderCart();
    } else if (path === '/checkout') {
        renderCheckout();
    } else if (path === '/success') {
        renderSuccess();
    } else {
        app.innerHTML = '<h1>404 - Not Found</h1>';
    }
    window.scrollTo(0, 0);
}

// View Renderers
function renderHome() {
    app.innerHTML = `
        <section class="hero">
            <div class="container">
                <div class="hero-image-wrapper">
                    <img src="hero-banner.jpg" alt="Editorial" class="hero-image">
                </div>
                <div class="hero-content">
                    <h1>Light, Science, Body Respect</h1>
                    <p>Experiência premium em cuidados com a pele. Fórmulas botânicas aliadas à ciência de ponta.</p>
                    <button class="btn btn-white" onclick="document.getElementById('shop').scrollIntoView({behavior:'smooth'})">Explorar Produtos</button>
                </div>
            </div>
        </section>

        <section class="categories-section">
            <div class="container">
                <div class="chips-container">
                    <div class="chip active" data-category="skincare">Skincare</div>
                    <div class="chip" data-category="maquiagem">Maquiagem</div>
                    <div class="chip" data-category="perfumes">Perfumes</div>
                    <div class="chip" data-category="cabelos">Cabelos</div>
                    <div class="chip" data-category="corpo">Corpo</div>
                </div>
            </div>
        </section>

        <section class="products-section" id="shop">
            <div class="container">
                <h2 style="text-align:center; margin-bottom:40px; font-size:2rem;">Selecionados especialmente para você</h2>
                <div class="products-grid" id="products-grid"></div>
            </div>
        </section>

        <section class="offers-banner">
            <div class="container">
                <div class="banner-card">
                    <h2>Ofertas Exclusivas</h2>
                    <button class="btn btn-white">Ver Promoções</button>
                </div>
            </div>
        </section>
    `;

    displayProducts('skincare');
    initCategoryChips();
}

function displayProducts(category) {
    const grid = document.getElementById('products-grid');
    if (!grid) return;
    grid.innerHTML = '';

    const filtered = products.filter(p => !category || p.category === category);

    filtered.forEach(p => {
        const wrapper = document.createElement('div');
        wrapper.className = 'product-card-3d-wrapper';
        wrapper.innerHTML = `
            <div class="product-card">
                <div class="shine"></div>
                ${p.tag ? `<div class="product-tag">${p.tag}</div>` : ''}
                <div class="wishlist-icon">♡</div>
                <img src="${p.images[0]}" alt="${p.name}" class="product-image" onclick="window.location.hash='#/produto/${p.id}'">
                <div class="product-info" onclick="window.location.hash='#/produto/${p.id}'">
                    <h3 class="product-name">${p.name}</h3>
                    <p class="product-desc">${p.shortDesc}</p>
                    <div class="product-footer">
                        <span class="product-price">R$ ${p.price.toFixed(2)}</span>
                        <div class="buy-btn" onclick="event.stopPropagation(); addToCart(${p.id})">🛒</div>
                    </div>
                </div>
            </div>
        `;
        grid.appendChild(wrapper);
        init3DEffect(wrapper);
    });
}

function renderProductDetail(id) {
    const p = products.find(prod => prod.id === id);
    if (!p) return router();

    const productReviews = reviews[id] || [];
    const avgRating = productReviews.length
        ? (productReviews.reduce((sum, r) => sum + parseInt(r.rating), 0) / productReviews.length).toFixed(1)
        : "5.0";

    app.innerHTML = `
        <div class="product-detail-view">
            <div class="container">
                <div class="product-detail-grid">
                    <div class="gallery-container">
                        <div class="main-image-wrapper">
                            <img src="${p.images[0]}" alt="${p.name}" id="main-product-img">
                        </div>
                        <div class="thumbnails">
                            ${p.images.map((img, i) => `<div class="thumb ${i === 0 ? 'active' : ''}" onclick="updateGallery('${img}', this)"><img src="${img}"></div>`).join('')}
                        </div>
                    </div>
                    <div class="product-detail-info">
                        <h1>${p.name}</h1>
                        <span class="detail-price">R$ ${p.price.toFixed(2)}</span>
                        <p class="detail-desc">${p.fullDesc}</p>
                        
                        <div class="qty-selector">
                            <label>Quantidade:</label>
                            <div class="qty-controls">
                                <button class="qty-btn" onclick="changeQty(-1)">-</button>
                                <span class="qty-val" id="detail-qty">1</span>
                                <button class="qty-btn" onclick="changeQty(1)">+</button>
                            </div>
                        </div>

                        <button class="btn btn-primary" style="width:100%;" onclick="addToCart(${p.id}, parseInt(document.getElementById('detail-qty').innerText))">Adicionar ao Carrinho</button>

                        <div class="detail-extra">
                            <div class="accordion-item" onclick="toggleAccordion(this)">
                                <div class="accordion-header">Ingredientes <span>+</span></div>
                                <div class="accordion-content">${p.ingredients}</div>
                            </div>
                            <div class="accordion-item" onclick="toggleAccordion(this)">
                                <div class="accordion-header">Como Usar <span>+</span></div>
                                <div class="accordion-content">${p.usage}</div>
                            </div>
                        </div>
                    </div>
                </div>

                <div class="reviews-section">
                    <h2>Avaliações</h2>
                    <div class="reviews-summary">
                        <div class="avg-rating">
                            <div class="avg-val">${avgRating}</div>
                            <div class="stars">★★★★★</div>
                        </div>
                        <p>Com base em ${productReviews.length} avaliações</p>
                    </div>

                    <div class="review-form">
                        <h3>O que você achou?</h3>
                        <form id="review-submission" onsubmit="submitReview(event, ${p.id})">
                            <div class="form-group">
                                <label>Nome</label>
                                <input type="text" name="name" required placeholder="Seu nome">
                            </div>
                            <div class="form-group">
                                <label>Nota (1-5)</label>
                                <select name="rating">
                                    <option value="5">5 estrelas</option>
                                    <option value="4">4 estrelas</option>
                                    <option value="3">3 estrelas</option>
                                    <option value="2">2 estrelas</option>
                                    <option value="1">1 estrela</option>
                                </select>
                            </div>
                            <div class="form-group">
                                <label>Comentário</label>
                                <textarea name="comment" rows="4" required placeholder="Conte sua experiência..."></textarea>
                            </div>
                            <button type="submit" class="btn btn-primary">Enviar Avaliação</button>
                        </form>
                    </div>

                    <div class="review-list">
                        ${productReviews.length ? productReviews.map(r => `
                            <div class="review-card">
                                <div class="review-header">
                                    <span class="reviewer-name">${r.name}</span>
                                    <div class="stars">${'★'.repeat(r.rating)}${'☆'.repeat(5 - r.rating)}</div>
                                </div>
                                <p>${r.comment}</p>
                                <span class="review-date">${r.date}</span>
                            </div>
                        `).join('') : '<p>Nenhuma avaliação ainda. Seja o primeiro!</p>'}
                    </div>
                </div>
            </div>
        </div>
    `;
}

function renderCart() {
    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.qty), 0);
    const shipping = subtotal > 200 ? 0 : 25;
    const total = subtotal + shipping;

    app.innerHTML = `
        <div class="cart-view">
            <div class="container">
                <h1>Seu Carrinho</h1>
                <div class="cart-grid">
                    <div class="cart-items">
                        ${cart.length === 0 ? '<p>Seu carrinho está vazio.</p>' : cart.map(item => `
                            <div class="cart-item">
                                <img src="${item.image}" class="cart-item-img">
                                <div class="cart-item-info">
                                    <div class="cart-item-name">${item.name}</div>
                                    <div class="cart-item-price">R$ ${item.price.toFixed(2)}</div>
                                    <div class="remove-item" onclick="removeFromCart(${item.id})">Remover</div>
                                </div>
                                <div class="qty-controls">
                                    <button class="qty-btn" onclick="updateCartItemQty(${item.id}, -1)">-</button>
                                    <span class="qty-val">${item.qty}</span>
                                    <button class="qty-btn" onclick="updateCartItemQty(${item.id}, 1)">+</button>
                                </div>
                            </div>
                        `).join('')}
                    </div>
                    <div class="cart-summary">
                        <h3>Resumo do Pedido</h3>
                        <div class="summary-row">
                            <span>Subtotal</span>
                            <span>R$ ${subtotal.toFixed(2)}</span>
                        </div>
                        <div class="summary-row">
                            <span>Frete</span>
                            <span>${shipping === 0 ? 'Grátis' : 'R$ ' + shipping.toFixed(2)}</span>
                        </div>
                        <div class="summary-row summary-total">
                            <span>Total</span>
                            <span>R$ ${total.toFixed(2)}</span>
                        </div>
                        <button class="btn btn-primary" style="width:100%; margin-top:20px;" ${cart.length === 0 ? 'disabled' : ''} onclick="window.location.hash='#/checkout'">Finalizar Compra</button>
                    </div>
                </div>
            </div>
        </div>
    `;
}

function renderCheckout() {
    const total = cart.reduce((sum, item) => sum + (item.price * item.qty), 0);

    app.innerHTML = `
        <div class="checkout-view">
            <div class="container">
                <h1>Checkout</h1>
                <div class="checkout-grid">
                    <div class="billing-form">
                        <h3>Informações de Faturamento</h3>
                        <form id="checkout-form" onsubmit="confirmOrder(event)">
                            <div class="form-group"><label>Nome Completo</label><input type="text" required></div>
                            <div style="display:grid; grid-template-columns:1fr 1fr; gap:20px;">
                                <div class="form-group"><label>E-mail</label><input type="email" required></div>
                                <div class="form-group"><label>Telefone</label><input type="tel" required></div>
                            </div>
                            <div style="display:grid; grid-template-columns:1fr 2fr; gap:20px;">
                                <div class="form-group"><label>CEP</label><input type="text" required></div>
                                <div class="form-group"><label>Rua</label><input type="text" required></div>
                            </div>
                            <div style="display:grid; grid-template-columns:1fr 1fr 1fr; gap:20px;">
                                <div class="form-group"><label>Número</label><input type="text" required></div>
                                <div class="form-group"><label>Bairro</label><input type="text" required></div>
                                <div class="form-group"><label>Cidade</label><input type="text" required></div>
                            </div>
                            <button type="submit" class="btn btn-primary" style="width:100%;">Confirmar Pedido</button>
                        </form>
                    </div>
                    <div class="cart-summary">
                        <h3>Pedido</h3>
                        ${cart.map(item => `<div class="summary-row"><span>${item.qty}x ${item.name}</span><span>R$ ${(item.price * item.qty).toFixed(2)}</span></div>`).join('')}
                        <div class="summary-row summary-total">
                            <span>Total</span>
                            <span>R$ ${total.toFixed(2)}</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    `;
}

function renderSuccess() {
    app.innerHTML = `
        <div class="success-view container">
            <div class="success-icon">✓</div>
            <h1>Pedido Realizado com Sucesso!</h1>
            <p>Obrigado por escolher BeautyLux. Você receberá os detalhes por e-mail.</p>
            <button class="btn btn-primary" onclick="window.location.hash='#/'" style="margin-top:40px;">Voltar para Loja</button>
        </div>
    `;
}

// Logic Functions
function addToCart(id, qty = 1) {
    const p = products.find(prod => prod.id === id);
    const existing = cart.find(item => item.id === id);
    if (existing) {
        existing.qty += qty;
    } else {
        cart.push({ id: p.id, name: p.name, price: p.price, qty: qty, image: p.images[0] });
    }
    saveCart();
    alert('Produto adicionado ao carrinho!');
}

function removeFromCart(id) {
    cart = cart.filter(item => item.id !== id);
    saveCart();
    renderCart();
}

function updateCartItemQty(id, delta) {
    const item = cart.find(i => i.id === id);
    if (item) {
        item.qty = Math.max(1, item.qty + delta);
        saveCart();
        renderCart();
    }
}

function changeQty(delta) {
    const el = document.getElementById('detail-qty');
    const newQty = Math.max(1, parseInt(el.innerText) + delta);
    el.innerText = newQty;
}

function toggleAccordion(el) {
    el.classList.toggle('active');
    const sign = el.querySelector('span');
    sign.innerText = el.classList.contains('active') ? '-' : '+';
}

function updateGallery(src, el) {
    document.getElementById('main-product-img').src = src;
    document.querySelectorAll('.thumb').forEach(t => t.classList.remove('active'));
    el.classList.add('active');
}

function submitReview(e, id) {
    e.preventDefault();
    const formData = new FormData(e.target);
    const newReview = {
        name: formData.get('name'),
        rating: parseInt(formData.get('rating')),
        comment: formData.get('comment'),
        date: new Date().toLocaleDateString('pt-BR')
    };
    if (!reviews[id]) reviews[id] = [];
    reviews[id].unshift(newReview);
    localStorage.setItem('beautylux_reviews', JSON.stringify(reviews));
    renderProductDetail(id);
}

function confirmOrder(e) {
    e.preventDefault();
    cart = [];
    saveCart();
    window.location.hash = '#/success';
}

function initCategoryChips() {
    const chips = document.querySelectorAll('.chip');
    chips.forEach(chip => {
        chip.addEventListener('click', () => {
            chips.forEach(c => c.classList.remove('active'));
            chip.classList.add('active');
            displayProducts(chip.dataset.category);
        });
    });
}

function init3DEffect(wrapper) {
    const card = wrapper.querySelector('.product-card');
    const shine = wrapper.querySelector('.shine');
    let requestId = null;

    wrapper.addEventListener('mousemove', (e) => {
        if (requestId) cancelAnimationFrame(requestId);
        requestId = requestAnimationFrame(() => {
            const rect = wrapper.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            const rotateX = ((y - rect.height / 2) / (rect.height / 2)) * -10;
            const rotateY = ((x - rect.width / 2) / (rect.width / 2)) * 10;
            card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`;
            shine.style.opacity = '1';
            shine.style.background = `radial-gradient(circle at ${(x / rect.width) * 100}% ${(y / rect.height) * 100}%, rgba(255,255,255,0.3) 0%, rgba(255,255,255,0) 80%)`;
        });
    });

    wrapper.addEventListener('mouseleave', () => {
        if (requestId) cancelAnimationFrame(requestId);
        card.style.transform = `perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)`;
        shine.style.opacity = '0';
    });
}

document.addEventListener('DOMContentLoaded', () => {
    updateCartBadge();
});
