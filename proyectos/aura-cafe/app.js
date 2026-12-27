// Lógica de Aura Café: menú, personalización, carrito y pedido.
// Los productos están en menu.js

const DELIVERY_FEE = 30;

// Lee el recargo escrito en la opción elegida, por ejemplo "Avena (+ Q5.00)" -> 5
function getExtra(option) {
    const match = option.match(/\+ Q(\d+(\.\d+)?)/);
    return match ? Number(match[1]) : 0;
}

// Convierte el texto del usuario en texto seguro para insertarlo en el HTML
function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

// Estado de la página
let activeCategory = 'all';
let cart = [];
let currentItemForCustomization = null;
let orderType = 'delivery'; // 'delivery' or 'pickup'

// Render Menu Items
function renderMenu() {
    const grid = document.getElementById('menuGrid');
    const emptyState = document.getElementById('emptyMenuState');
    const searchVal = document.getElementById('menuSearch').value.toLowerCase().trim();

    grid.innerHTML = '';

    const filtered = menuItems.filter(item => {
        const matchesCat = activeCategory === 'all' || item.category === activeCategory;
        const matchesSearch = item.title.toLowerCase().includes(searchVal) || item.desc.toLowerCase().includes(searchVal);
        return matchesCat && matchesSearch;
    });

    if (filtered.length === 0) {
        emptyState.classList.remove('hidden');
        return;
    } else {
        emptyState.classList.add('hidden');
    }

    filtered.forEach(item => {
        const card = document.createElement('div');
        card.className = 'bg-white rounded-3xl p-5 shadow-sm border border-aura-pinkDark/20 flex flex-col justify-between hover:shadow-md hover:border-aura-rose transition-all duration-300 group';
        card.innerHTML = `
            <div>
                <div class="relative overflow-hidden rounded-2xl mb-4 h-48">
                    <img src="${item.image}" alt="${item.title}" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500">
                    <span class="absolute top-3 left-3 bg-white/90 backdrop-blur-md text-aura-espresso text-[11px] font-bold px-3 py-1 rounded-full shadow-sm">
                        ${item.tag}
                    </span>
                </div>
                <div class="flex justify-between items-start gap-2 mb-2">
                    <h3 class="font-serif font-bold text-aura-espresso text-lg group-hover:text-aura-rose transition-colors">${item.title}</h3>
                    <span class="font-bold text-aura-mochaDark text-base font-serif">Q${item.price.toFixed(2)}</span>
                </div>
                <p class="text-aura-espresso/65 text-xs leading-relaxed mb-4">${item.desc}</p>
            </div>

            <button onclick="openCustomizeModal('${item.id}')" class="w-full bg-aura-pink/60 hover:bg-aura-rose hover:text-white text-aura-espresso font-semibold text-xs py-3 rounded-2xl transition-all flex items-center justify-center gap-2">
                <i class="fa-solid fa-plus text-xs"></i>
                <span>Agregar al Pedido</span>
            </button>
        `;
        grid.appendChild(card);
    });
}

// Category Switcher
function setCategory(cat) {
    activeCategory = cat;
    document.querySelectorAll('.cat-btn').forEach(btn => {
        btn.classList.remove('bg-aura-espresso', 'text-white');
        btn.classList.add('bg-white', 'text-aura-espresso');
    });
    const activeBtn = document.querySelector(`.cat-btn[data-category="${cat}"]`);
    activeBtn.classList.remove('bg-white', 'text-aura-espresso');
    activeBtn.classList.add('bg-aura-espresso', 'text-white');
    renderMenu();
}

// Filter by Search Input
function filterMenu() {
    renderMenu();
}

function resetSearch() {
    document.getElementById('menuSearch').value = '';
    setCategory('all');
}

// Customization Modal Handlers
function openCustomizeModal(itemId) {
    currentItemForCustomization = menuItems.find(i => i.id === itemId);
    if (!currentItemForCustomization) return;

    document.getElementById('modalItemImage').src = currentItemForCustomization.image;
    document.getElementById('modalItemTitle').innerText = currentItemForCustomization.title;
    document.getElementById('modalItemTag').innerText = currentItemForCustomization.tag;

    const milkGroup = document.getElementById('milkOptionGroup');
    if (currentItemForCustomization.hasMilkOption) {
        milkGroup.classList.remove('hidden');
    } else {
        milkGroup.classList.add('hidden');
    }

    const sweetnessGroup = document.getElementById('sweetnessOptionGroup');
    sweetnessGroup.classList.toggle('hidden', currentItemForCustomization.hasSweetnessOption === false);

    // Cada producto empieza con las opciones por defecto
    document.querySelector('input[name="milkChoice"][value="Entera"]').checked = true;
    document.getElementById('sweetnessChoice').selectedIndex = 0;
    document.getElementById('specialNotes').value = '';
    updateModalPrice();
    document.getElementById('customizeModal').classList.remove('hidden');
}

// Precio del producto con los recargos elegidos
function updateModalPrice() {
    if (!currentItemForCustomization) return;
    let price = currentItemForCustomization.price;
    if (currentItemForCustomization.hasMilkOption) {
        price += getExtra(document.querySelector('input[name="milkChoice"]:checked').value);
    }
    if (currentItemForCustomization.hasSweetnessOption !== false) {
        price += getExtra(document.getElementById('sweetnessChoice').value);
    }
    document.getElementById('modalItemPrice').innerText = `Q${price.toFixed(2)}`;
}

function closeCustomizeModal() {
    document.getElementById('customizeModal').classList.add('hidden');
    currentItemForCustomization = null;
}

function confirmAddToCart() {
    if (!currentItemForCustomization) return;

    let milkVal = '';
    if (currentItemForCustomization.hasMilkOption) {
        const milkRadio = document.querySelector('input[name="milkChoice"]:checked');
        milkVal = milkRadio ? milkRadio.value : 'Avena';
    }

    const sweetnessVal = currentItemForCustomization.hasSweetnessOption === false ? '' : document.getElementById('sweetnessChoice').value;
    const notesVal = document.getElementById('specialNotes').value.trim();

    const cartItem = {
        cartId: Date.now(),
        title: currentItemForCustomization.title,
        unitPrice: currentItemForCustomization.price + getExtra(milkVal) + getExtra(sweetnessVal),
        milk: milkVal,
        sweetness: sweetnessVal,
        notes: notesVal,
        qty: 1
    };

    cart.push(cartItem);
    updateCartUI();
    closeCustomizeModal();
    toggleCartModal(true);
}

// Cart Modal & Order Types
function toggleCartModal(show) {
    const modal = document.getElementById('cartModal');
    if (show) {
        modal.classList.remove('hidden');
    } else {
        modal.classList.add('hidden');
    }
}

function setOrderType(type) {
    orderType = type;
    const delBtn = document.getElementById('typeDeliveryBtn');
    const picBtn = document.getElementById('typePickupBtn');
    const delFeeRow = document.getElementById('deliveryFeeRow');
    const delFields = document.getElementById('deliveryFormFields');

    if (type === 'delivery') {
        delBtn.className = 'flex-1 py-2 rounded-xl text-xs font-bold transition-all bg-aura-espresso text-white shadow-sm';
        picBtn.className = 'flex-1 py-2 rounded-xl text-xs font-bold text-aura-espresso/70 hover:text-aura-espresso transition-all';
        delFeeRow.classList.remove('hidden');
        delFields.classList.remove('hidden');
    } else {
        picBtn.className = 'flex-1 py-2 rounded-xl text-xs font-bold transition-all bg-aura-espresso text-white shadow-sm';
        delBtn.className = 'flex-1 py-2 rounded-xl text-xs font-bold text-aura-espresso/70 hover:text-aura-espresso transition-all';
        delFeeRow.classList.add('hidden');
        delFields.classList.add('hidden');
    }
    updateCartUI();
}

function updateCartQuantity(cartId, delta) {
    const index = cart.findIndex(i => i.cartId === cartId);
    if (index !== -1) {
        cart[index].qty += delta;
        if (cart[index].qty <= 0) {
            cart.splice(index, 1);
        }
    }
    updateCartUI();
}

function updateCartUI() {
    const list = document.getElementById('cartItemsList');
    const badge = document.getElementById('cartBadge');
    list.innerHTML = '';

    let subtotal = 0;
    let totalCount = 0;

    if (cart.length === 0) {
        list.innerHTML = `
            <div class="text-center py-10 text-aura-espresso/50 space-y-2">
                <i class="fa-solid fa-mug-hot text-3xl text-aura-rose/40"></i>
                <p class="text-xs">Tu carrito está vacío.</p>
            </div>
        `;
        badge.classList.add('hidden');
    } else {
        cart.forEach(item => {
            const itemTotal = item.unitPrice * item.qty;
            subtotal += itemTotal;
            totalCount += item.qty;

            const row = document.createElement('div');
            row.className = 'bg-aura-beige p-3.5 rounded-2xl border border-aura-pinkDark/20 flex items-center justify-between gap-3 text-xs';
            row.innerHTML = `
                <div class="flex-grow space-y-0.5">
                    <h4 class="font-bold text-aura-espresso">${item.title}</h4>
                    ${item.milk ? `<p class="text-[10px] text-aura-espresso/60">Leche: ${item.milk}</p>` : ''}
                    ${item.sweetness ? `<p class="text-[10px] text-aura-espresso/60">Dulzor: ${item.sweetness}</p>` : ''}
                    ${item.notes ? `<p class="text-[10px] italic text-aura-rose">"${escapeHtml(item.notes)}"</p>` : ''}
                    <span class="font-bold text-aura-mochaDark text-xs block font-serif">Q${itemTotal.toFixed(2)}</span>
                </div>

                <div class="flex items-center gap-2 bg-white px-2 py-1 rounded-xl border border-aura-pinkDark/20">
                    <button onclick="updateCartQuantity(${item.cartId}, -1)" class="w-5 h-5 flex items-center justify-center text-aura-espresso hover:text-aura-rose font-bold">-</button>
                    <span class="font-bold text-xs">${item.qty}</span>
                    <button onclick="updateCartQuantity(${item.cartId}, 1)" class="w-5 h-5 flex items-center justify-center text-aura-espresso hover:text-aura-rose font-bold">+</button>
                </div>
            `;
            list.appendChild(row);
        });

        badge.innerText = totalCount;
        badge.classList.remove('hidden');
    }

    const deliveryFee = orderType === 'delivery' && cart.length > 0 ? DELIVERY_FEE : 0;
    const total = subtotal + deliveryFee;

    document.getElementById('cartSubtotal').innerText = `Q${subtotal.toFixed(2)}`;
    document.getElementById('cartDeliveryFee').innerText = `Q${deliveryFee.toFixed(2)}`;
    document.getElementById('cartTotal').innerText = `Q${total.toFixed(2)}`;
}

// Send Order to WhatsApp
function sendOrderToWhatsApp() {
    if (cart.length === 0) {
        alert('Añade al menos un producto al carrito para realizar tu pedido.');
        return;
    }

    const name = document.getElementById('custName').value.trim();
    const address = document.getElementById('custAddress').value.trim();

    if (orderType === 'delivery' && (!name || !address)) {
        alert('Por favor ingresa tu nombre y dirección para la entrega.');
        return;
    }

    let text = `✨ *NUEVO PEDIDO AURA CAFÉ* ✨\n\n`;
    text += `*Modalidad:* ${orderType === 'delivery' ? '🛵 Delivery a Domicilio' : '🏪 Para Llevar (Pickup)'}\n`;
    if (name) text += `*Cliente:* ${name}\n`;
    if (orderType === 'delivery' && address) text += `*Dirección:* ${address}\n`;
    text += `------------------------------------\n`;
    text += `*Detalle del Pedido:*\n`;

    let subtotal = 0;
    cart.forEach((item, i) => {
        const itemTotal = item.unitPrice * item.qty;
        subtotal += itemTotal;
        text += `${i + 1}. x${item.qty} *${item.title}* (Q${itemTotal.toFixed(2)})\n`;
        if (item.milk) text += `   • Leche: ${item.milk}\n`;
        if (item.sweetness) text += `   • Dulzor: ${item.sweetness}\n`;
        if (item.notes) text += `   • Nota: ${item.notes}\n`;
    });

    const deliveryFee = orderType === 'delivery' ? DELIVERY_FEE : 0;
    const total = subtotal + deliveryFee;

    text += `------------------------------------\n`;
    if (orderType === 'delivery') text += `*Envío:* Q${deliveryFee.toFixed(2)}\n`;
    text += `*TOTAL A PAGAR:* Q${total.toFixed(2)}\n\n`;
    text += `¡Muchas gracias! Quedo a la espera de la confirmación.`;

    const encoded = encodeURIComponent(text);
    // Sin número: WhatsApp deja elegir el contacto. Para un negocio real: wa.me/502XXXXXXXX?text=
    window.open(`https://wa.me/?text=${encoded}`, '_blank');
}

// Mobile Menu Toggle
function toggleMobileMenu() {
    const menu = document.getElementById('mobileMenu');
    menu.classList.toggle('hidden');
}

// Recalcula el precio al cambiar leche o endulzante
document.querySelectorAll('input[name="milkChoice"], #sweetnessChoice').forEach(el => {
    el.addEventListener('change', updateModalPrice);
});

// Carga inicial
window.onload = function() {
    renderMenu();
};
