/* ============================================
   PIZZAS DO WILL - JavaScript
   ============================================ */

// === PIZZA DATA ===
// 15 most popular pizza flavors in Brasília, DF
const pizzas = [
    {
        id: 1,
        name: "Calabresa Especial",
        category: "tradicionais",
        emoji: "🍕",
        color: "linear-gradient(135deg, #E74C3C, #C0392B)",
        price: 35,
        popular: true,
        badge: "Mais Pedida",
        ingredients: ["Calabresa artesanal", "Cebola roxa", "Azeitonas pretas", "Orégano", "Mozzarella"],
        description: "A clássica que nunca erra! Calabresa artesanal fatiada na hora, cebola roxa caramelizada, azeitonas pretas e muito queijo mozzarella derretido. Um sabor que conquistou Brasília."
    },
    {
        id: 2,
        name: "Frango com Catupiry",
        category: "tradicionais",
        emoji: "🍗",
        color: "linear-gradient(135deg, #F39C12, #E67E22)",
        price: 38,
        popular: true,
        badge: "Clássica",
        ingredients: ["Frango desfiado temperado", "Catupiry cremoso", "Milho", "Orégano", "Mozzarella"],
        description: "Frango desfiado temperado com especiarias, coberto com catupiry cremoso e milho doce. A pizza mais querida do Brasil, feita com carinho no Pizzas do Will."
    },
    {
        id: 3,
        name: "Portuguesa",
        category: "tradicionais",
        emoji: "🥚",
        color: "linear-gradient(135deg, #E67E22, #D35400)",
        price: 36,
        popular: false,
        badge: "",
        ingredients: ["Presunto", "Ovo", "Cebola", "Azeitonas verdes", "Pimentão", "Mozzarella"],
        description: "A tradicional portuguesa com presunto de primeira, ovos fatiados, cebola, azeitonas verdes e pimentão. Completa e saborosa para quem gosta de variedade."
    },
    {
        id: 4,
        name: "Mussarella",
        category: "tradicionais",
        emoji: "🧀",
        color: "linear-gradient(135deg, #F1C40F, #F39C12)",
        price: 32,
        popular: false,
        badge: "",
        ingredients: ["Mozzarella de búfala", "Tomate fresco", "Manjericão", "Azeite extra virgem"],
        description: "Simplicidade é sofisticação! Mozzarella de búfala derretida, tomate fresco fatiado, manjericão fresco e um fio de azeite extra virgem. Perfeita."
    },
    {
        id: 5,
        name: "Bacon com Cheddar",
        category: "especiais",
        emoji: "🥓",
        color: "linear-gradient(135deg, #E74C3C, #C0392B)",
        price: 42,
        popular: true,
        badge: "Especial",
        ingredients: ["Bacon crocante", "Cheddar cremoso", "Cebola crispy", "Molho barbecue"],
        description: "Para os amadores de bacon! Bacon crocante defumado, cheddar cremoso derretido, cebola crispy e molho barbecue artesanal. Uma explosão de sabor."
    },
    {
        id: 6,
        name: "Quatro Queijos",
        category: "especiais",
        emoji: "🫕",
        color: "linear-gradient(135deg, #F39C12, #E67E22)",
        price: 40,
        popular: false,
        badge: "",
        ingredients: ["Mozzarella", "Gorgonzola", "Provolone", "Parmesão", "Orégano"],
        description: "O paraíso dos queijos! Uma combinação irresistível de mozzarella, gorgonzola, provolone e parmesão. Cada mordida é uma experiência única."
    },
    {
        id: 7,
        name: "Pepperoni",
        category: "especiais",
        emoji: "🔴",
        color: "linear-gradient(135deg, #E74C3C, #C0392B)",
        price: 42,
        popular: true,
        badge: "Top 3",
        ingredients: ["Pepperoni importado", "Mozzarella", "Molho de tomate especial", "Orégano"],
        description: "Pepperoni importado, levemente picante, sobre mozzarella derretida e molho de tomate caseiro. O sabor americano que Brasília ama."
    },
    {
        id: 8,
        name: "Napolitana",
        category: "tradicionais",
        emoji: "🌿",
        color: "linear-gradient(135deg, #27AE60, #2ECC71)",
        price: 34,
        popular: false,
        badge: "",
        ingredients: ["Tomate fresco", "Manjericão", "Alho", "Mozzarella", "Azeite"],
        description: "Inspirada na tradição napolitana: tomate fresco fatiado, manjericão aromático, alho dourado e mozzarella. Leve, fresca e deliciosa."
    },
    {
        id: 9,
        name: "Carne Seca com Cream Cheese",
        category: "especiais",
        emoji: "🥩",
        color: "linear-gradient(135deg, #8E44AD, #9B59B6)",
        price: 44,
        popular: true,
        badge: "Brasília",
        ingredients: ["Carne seca desfiada", "Cream cheese", "Cebola crispy", "Tomate cereja", "Rúcula"],
        description: "A orgulhosa pizza de Brasília! Carne seca desfiada na mão, cream cheese cremoso, cebola crispy, tomate cereja e rúcula fresca. Sabor do cerrado."
    },
    {
        id: 10,
        name: "Margherita",
        category: "tradicionais",
        emoji: "🇮🇹",
        color: "linear-gradient(135deg, #2ECC71, #27AE60)",
        price: 34,
        popular: false,
        badge: "",
        ingredients: ["Mozzarella de búfala", "Molho San Marzano", "Manjericão fresco", "Azeite"],
        description: "A rainza das pizzas! Molho de tomate San Marzano, mozzarella de búfala, manjericão fresco e azeite extra virgem. Tradição italiana no seu prato."
    },
    {
        id: 11,
        name: "Camarão",
        category: "especiais",
        emoji: "🦐",
        color: "linear-gradient(135deg, #E74C3C, #C0392B)",
        price: 48,
        popular: false,
        badge: "Premium",
        ingredients: ["Camarão rosa", "Catupiry", "Tomate cereja", "Cebolinha", "Alho"],
        description: "Para ocasiões especiais! Camarão rosa salteado no alho, catupiry cremoso, tomate cereja e cebolinha fresca. Um luxo acessível."
    },
    {
        id: 12,
        name: "Chocolate com Morango",
        category: "doces",
        emoji: "🍫",
        color: "linear-gradient(135deg, #8E44AD, #6C3483)",
        price: 38,
        popular: true,
        badge: "Doce",
        ingredients: ["Chocolate ao leite", "Chocolate branco", "Morangos frescos", "Leite condensado"],
        description: "O dessert perfeito! Chocolate ao leite derretido, chocolate branco, morangos frescos fatiados e um fio de leite condensado. Irresistível!"
    },
    {
        id: 13,
        name: "Romeu e Julieta",
        category: "doces",
        emoji: "💕",
        color: "linear-gradient(135deg, #E74C3C, #F1C40F)",
        price: 36,
        popular: false,
        badge: "",
        ingredients: ["Goiabada cascão", "Queijo minas", "Canela", "Leite condensado"],
        description: "O clássico brasileiro em forma de pizza! Goiabada cascão derretida com queijo minas, polvilhada com canela. Amor em cada fatia."
    },
    {
        id: 14,
        name: "Banana com Canela",
        category: "doces",
        emoji: "🍌",
        color: "linear-gradient(135deg, #F39C12, #E67E22)",
        price: 34,
        popular: false,
        badge: "",
        ingredients: ["Banana caramelizada", "Canela", "Leite condensado", "Chocolate", "Canela em pó"],
        description: "Banana caramelizada na hora, canela aromática, leite condensado cremoso e chocolate derretido. Conforto em forma de pizza doce."
    },
    {
        id: 15,
        name: "Vegetariana Gourmet",
        category: "especiais",
        emoji: "🥬",
        color: "linear-gradient(135deg, #27AE60, #2ECC71)",
        price: 40,
        popular: false,
        badge: "Saudável",
        ingredients: ["Abobrinha", "Berinjela", "Pimentão", "Cogumelos", "Rúcula", "Parmesão"],
        description: "Para quem busca sabor e saúde! Abobrinha grelhada, berinjela, pimentão, cogumelos frescos, rúcula e parmesão. Gourmet e leve."
    }
];

// === STATE ===
let selectedPizzas = [];
let selectedExtras = [];

// === DOM ELEMENTS ===
const menuGrid = document.getElementById('menuGrid');
const quickSelect = document.getElementById('quickSelect');
const summaryBody = document.getElementById('summaryBody');
const subtotalPizzasEl = document.getElementById('subtotalPizzas');
const subtotalExtrasEl = document.getElementById('subtotalExtras');
const totalPriceEl = document.getElementById('totalPrice');
const sendOrderBtn = document.getElementById('sendOrder');
const toast = document.getElementById('toast');
const toastMsg = document.getElementById('toastMsg');
const pizzaModal = document.getElementById('pizzaModal');
const modalBody = document.getElementById('modalBody');
const modalClose = document.getElementById('modalClose');

// === INITIALIZE ===
document.addEventListener('DOMContentLoaded', () => {
    renderMenu(pizzas);
    renderQuickSelect(pizzas);
    setupFilters();
    setupSizeListeners();
    setupExtrasListeners();
    setupNavigation();
    setupModal();
    setupScrollAnimations();
    createParticles();
});

// === RENDER MENU ===
function renderMenu(pizzasToRender) {
    menuGrid.innerHTML = pizzasToRender.map(pizza => `
        <div class="pizza-card ${selectedPizzas.some(p => p.id === pizza.id) ? 'added' : ''}" 
             data-category="${pizza.category}" data-id="${pizza.id}">
            <div class="pizza-card-header">
                <div class="pizza-card-bg" style="background: ${pizza.color}">
                    <span style="font-size: 4rem; filter: drop-shadow(0 4px 8px rgba(0,0,0,0.3))">${pizza.emoji}</span>
                </div>
                ${pizza.badge ? `<span class="pizza-card-badge ${pizza.popular ? 'popular' : ''}">${pizza.badge}</span>` : ''}
            </div>
            <div class="pizza-card-body">
                <h3 class="pizza-card-name">${pizza.name}</h3>
                <p class="pizza-card-ingredients">${pizza.ingredients.join(', ')}</p>
                <div class="pizza-card-footer">
                    <span class="pizza-card-price">R$ ${pizza.price.toFixed(2).replace('.', ',')} <small>a partir</small></span>
                    <div class="pizza-card-actions">
                        <button class="btn-info" onclick="openPizzaModal(${pizza.id})" title="Ver detalhes">
                            <i class="fas fa-info"></i>
                        </button>
                        <button class="btn-add-cart ${selectedPizzas.some(p => p.id === pizza.id) ? 'added' : ''}" 
                                onclick="togglePizza(${pizza.id})" title="Adicionar ao pedido">
                            <i class="fas ${selectedPizzas.some(p => p.id === pizza.id) ? 'fa-check' : 'fa-plus'}"></i>
                        </button>
                    </div>
                </div>
            </div>
        </div>
    `).join('');
}

// === RENDER QUICK SELECT ===
function renderQuickSelect(pizzasToRender) {
    quickSelect.innerHTML = pizzasToRender.map(pizza => `
        <button class="quick-select-btn ${selectedPizzas.some(p => p.id === pizza.id) ? 'selected' : ''}" 
                onclick="togglePizza(${pizza.id})">
            ${pizza.emoji} ${pizza.name}
        </button>
    `).join('');
}

// === TOGGLE PIZZA ===
function togglePizza(id) {
    const pizza = pizzas.find(p => p.id === id);
    const index = selectedPizzas.findIndex(p => p.id === id);
    
    if (index > -1) {
        selectedPizzas.splice(index, 1);
        showToast(`${pizza.name} removida do pedido`);
    } else {
        selectedPizzas.push(pizza);
        showToast(`${pizza.name} adicionada! 🍕`);
    }
    
    renderMenu(getFilteredPizzas());
    renderQuickSelect(getFilteredPizzas());
    updateSummary();
}

// === FILTERS ===
function setupFilters() {
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            const filter = btn.dataset.filter;
            const filtered = filter === 'all' ? pizzas : pizzas.filter(p => p.category === filter);
            renderMenu(filtered);
            renderQuickSelect(filtered);
        });
    });
}

function getFilteredPizzas() {
    const activeFilter = document.querySelector('.filter-btn.active').dataset.filter;
    return activeFilter === 'all' ? pizzas : pizzas.filter(p => p.category === activeFilter);
}

// === SIZE & EXTRAS ===
function setupSizeListeners() {
    document.querySelectorAll('input[name="size"]').forEach(input => {
        input.addEventListener('change', updateSummary);
    });
}

function setupExtrasListeners() {
    document.querySelectorAll('input[name="extra"]').forEach(input => {
        input.addEventListener('change', updateSummary);
    });
}

function getSelectedSize() {
    const size = document.querySelector('input[name="size"]:checked');
    return size ? { name: size.value, price: parseInt(size.dataset.price) } : null;
}

function getSelectedExtras() {
    const extras = [];
    document.querySelectorAll('input[name="extra"]:checked').forEach(input => {
        extras.push({ name: input.value, price: parseInt(input.dataset.price) });
    });
    return extras;
}

// === UPDATE SUMMARY ===
function updateSummary() {
    const size = getSelectedSize();
    const extras = getSelectedExtras();
    
    if (selectedPizzas.length === 0 && extras.length === 0) {
        summaryBody.innerHTML = `
            <div class="summary-empty">
                <i class="fas fa-pizza-slice"></i>
                <p>Nenhum sabor selecionado ainda.</p>
                <p>Clique nos sabores para adicionar!</p>
            </div>
        `;
        subtotalPizzasEl.textContent = 'R$ 0,00';
        subtotalExtrasEl.textContent = 'R$ 0,00';
        totalPriceEl.textContent = 'R$ 0,00';
        sendOrderBtn.disabled = true;
        return;
    }
    
    let pizzaTotal = 0;
    let html = '';
    
    selectedPizzas.forEach(pizza => {
        const price = size ? size.price : pizza.price;
        pizzaTotal += price;
        html += `
            <div class="summary-item">
                <div class="summary-item-info">
                    <div class="summary-item-name">${pizza.emoji} ${pizza.name}</div>
                    <div class="summary-item-category">${pizza.category === 'tradicionais' ? 'Tradicional' : pizza.category === 'especiais' ? 'Especial' : 'Doce'} • ${size ? size.name : 'Grande'}</div>
                </div>
                <span class="summary-item-price">R$ ${price.toFixed(2).replace('.', ',')}</span>
                <button class="summary-item-remove" onclick="togglePizza(${pizza.id})">
                    <i class="fas fa-times"></i>
                </button>
            </div>
        `;
    });
    
    let extrasTotal = 0;
    extras.forEach(extra => {
        extrasTotal += extra.price;
        html += `
            <div class="summary-item">
                <div class="summary-item-info">
                    <div class="summary-item-name">✨ ${extra.name}</div>
                    <div class="summary-item-category">Extra</div>
                </div>
                <span class="summary-item-price">+R$ ${extra.price.toFixed(2).replace('.', ',')}</span>
            </div>
        `;
    });
    
    summaryBody.innerHTML = html;
    subtotalPizzasEl.textContent = `R$ ${pizzaTotal.toFixed(2).replace('.', ',')}`;
    subtotalExtrasEl.textContent = `R$ ${extrasTotal.toFixed(2).replace('.', ',')}`;
    totalPriceEl.textContent = `R$ ${(pizzaTotal + extrasTotal).toFixed(2).replace('.', ',')}`;
    sendOrderBtn.disabled = selectedPizzas.length === 0;
}

// === SEND WHATSAPP ORDER ===
sendOrderBtn.addEventListener('click', () => {
    const name = document.getElementById('customerName').value.trim();
    const address = document.getElementById('customerAddress').value.trim();
    const payment = document.getElementById('paymentMethod').value;
    const notes = document.getElementById('customerNotes').value.trim();
    const size = getSelectedSize();
    const extras = getSelectedExtras();
    
    if (selectedPizzas.length === 0) {
        showToast('Selecione pelo menos um sabor! 🍕');
        return;
    }
    
    let message = `🍕 *PEDIDO - PIZZAS DO WILL* 🍕\n`;
    message += `━━━━━━━━━━━━━━━━━━\n\n`;
    
    if (name) message += `👤 *Cliente:* ${name}\n`;
    
    message += `\n📏 *Tamanho:* ${size ? size.name : 'Grande (8 fatias)'}\n\n`;
    message += `🍕 *Pizzas:*\n`;
    
    let total = 0;
    selectedPizzas.forEach(pizza => {
        const price = size ? size.price : pizza.price;
        total += price;
        message += `  • ${pizza.name} - R$ ${price.toFixed(2).replace('.', ',')}\n`;
    });
    
    if (extras.length > 0) {
        message += `\n✨ *Extras:*\n`;
        extras.forEach(extra => {
            total += extra.price;
            message += `  • ${extra.name} - R$ ${extra.price.toFixed(2).replace('.', ',')}\n`;
        });
    }
    
    message += `\n💰 *Total: R$ ${total.toFixed(2).replace('.', ',')}*\n`;
    
    if (payment) message += `\n💳 *Pagamento:* ${payment}\n`;
    if (address) message += `\n📍 *Endereço:* ${address}\n`;
    if (notes) message += `\n📝 *Obs:* ${notes}\n`;
    
    message += `\n━━━━━━━━━━━━━━━━━━\n`;
    message += `Pedido feito pelo site 🌐`;
    
    const encodedMessage = encodeURIComponent(message);
    const whatsappURL = `https://wa.me/5561984121464?text=${encodedMessage}`;
    
    window.open(whatsappURL, '_blank');
    showToast('Pedido enviado para o WhatsApp! ✅');
});

// === PIZZA MODAL ===
function setupModal() {
    modalClose.addEventListener('click', closeModal);
    document.querySelector('.modal-overlay').addEventListener('click', closeModal);
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') closeModal();
    });
}

function openPizzaModal(id) {
    const pizza = pizzas.find(p => p.id === id);
    
    modalBody.innerHTML = `
        <div class="modal-pizza-header" style="background: ${pizza.color}">
            <span style="font-size: 5rem; filter: drop-shadow(0 4px 12px rgba(0,0,0,0.3))">${pizza.emoji}</span>
        </div>
        <div class="modal-pizza-info">
            <h2 class="modal-pizza-name">${pizza.name}</h2>
            <span class="modal-pizza-category">${pizza.category === 'tradicionais' ? '⭐ Tradicional' : pizza.category === 'especiais' ? '💎 Especial' : '❤️ Doce'}</span>
            <p class="modal-pizza-desc">${pizza.description}</p>
            <div class="modal-pizza-ingredients">
                <h4>🧾 Ingredientes:</h4>
                <div class="ingredient-tags">
                    ${pizza.ingredients.map(i => `<span class="ingredient-tag">${i}</span>`).join('')}
                </div>
            </div>
            <button class="btn btn-primary modal-add-btn" onclick="togglePizza(${pizza.id}); closeModal();">
                <i class="fas ${selectedPizzas.some(p => p.id === pizza.id) ? 'fa-check' : 'fa-plus'}"></i>
                ${selectedPizzas.some(p => p.id === pizza.id) ? 'Remover do Pedido' : 'Adicionar ao Pedido'}
            </button>
        </div>
    `;
    
    pizzaModal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeModal() {
    pizzaModal.classList.remove('active');
    document.body.style.overflow = '';
}

// === NAVIGATION ===
function setupNavigation() {
    const menuToggle = document.getElementById('menuToggle');
    const navLinks = document.getElementById('navLinks');
    
    menuToggle.addEventListener('click', () => {
        menuToggle.classList.toggle('active');
        navLinks.classList.toggle('active');
    });
    
    navLinks.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            menuToggle.classList.remove('active');
            navLinks.classList.remove('active');
        });
    });
    
    // Navbar scroll effect
    window.addEventListener('scroll', () => {
        const navbar = document.getElementById('navbar');
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });
}

// === TOAST ===
function showToast(msg) {
    toastMsg.textContent = msg;
    toast.classList.add('show');
    setTimeout(() => toast.classList.remove('show'), 2500);
}

// === SCROLL ANIMATIONS ===
function setupScrollAnimations() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, { threshold: 0.1 });
    
    document.querySelectorAll('.pizza-card, .testimonial-card, .contact-card, .feature-item').forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'all 0.6s ease';
        observer.observe(el);
    });
}

// === PARTICLES (Decorative) ===
function createParticles() {
    const container = document.getElementById('particles');
    const emojis = ['🍕', '🧀', '🔥', '⭐', '🍅'];
    
    for (let i = 0; i < 15; i++) {
        const particle = document.createElement('div');
        particle.style.cssText = `
            position: absolute;
            font-size: ${Math.random() * 20 + 14}px;
            left: ${Math.random() * 100}%;
            top: ${Math.random() * 100}%;
            opacity: ${Math.random() * 0.15 + 0.05};
            animation: float ${Math.random() * 10 + 10}s ease-in-out infinite;
            animation-delay: ${Math.random() * 5}s;
            pointer-events: none;
        `;
        particle.textContent = emojis[Math.floor(Math.random() * emojis.length)];
        container.appendChild(particle);
    }
    
    // Add float animation
    const style = document.createElement('style');
    style.textContent = `
        @keyframes float {
            0%, 100% { transform: translate(0, 0) rotate(0deg); }
            25% { transform: translate(20px, -30px) rotate(10deg); }
            50% { transform: translate(-10px, -50px) rotate(-5deg); }
            75% { transform: translate(30px, -20px) rotate(15deg); }
        }
    `;
    document.head.appendChild(style);
}
