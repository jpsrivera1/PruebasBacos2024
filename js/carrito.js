// Carrito de compras
let cartItems = [];
let cartCount = 0;
let cartTotal = 0;

document.addEventListener('DOMContentLoaded', function() {
    // Inicializar el carrito desde localStorage si existe
    loadCartFromStorage();
    
    // Inicializar botones de añadir al carrito
    initAddToCartButtons();
    
    // Inicializar toggle del carrito
    initCartToggle();
    
    // Inicializar botones del carrito
    initCartButtons();
    
    // Inicializar filtros de categoría en la página de productos
    initCategoryFilters();
    
    // Inicializar validación del formulario de contacto
    initContactForm();
    
    // Inicializar preguntas frecuentes en la página de planes
    initFaqItems();
});

// Función para inicializar botones de añadir al carrito
function initAddToCartButtons() {
    const addToCartButtons = document.querySelectorAll('.add-to-cart');
    if (addToCartButtons.length > 0) {
        addToCartButtons.forEach(button => {
            button.addEventListener('click', function() {
                const productId = this.getAttribute('data-id');
                const productName = this.getAttribute('data-name');
                const productPrice = parseFloat(this.getAttribute('data-price'));
                const productImg = this.getAttribute('data-img');
                
                addToCart(productId, productName, productPrice, productImg);
                updateCartUI();
                showCartNotification(productName);
            });
        });
    }
}

// Función para inicializar el toggle del carrito
function initCartToggle() {
    const cartToggle = document.querySelector('.cart-toggle');
    const cartPreview = document.querySelector('.cart-preview');
    
    if (cartToggle && cartPreview) {
        cartToggle.addEventListener('click', function() {
            cartPreview.classList.toggle('active');
        });
        
        // Cerrar carrito al hacer clic fuera
        document.addEventListener('click', function(event) {
            if (!cartPreview.contains(event.target) && !cartToggle.contains(event.target)) {
                cartPreview.classList.remove('active');
            }
        });
    }
}

// Función para inicializar botones del carrito
function initCartButtons() {
    const checkoutBtn = document.querySelector('.checkout-btn');
    const clearCartBtn = document.querySelector('.clear-cart-btn');
    
    if (checkoutBtn) {
        checkoutBtn.addEventListener('click', function() {
            if (cartItems.length > 0) {
                alert('Procesando tu compra. ¡Gracias por tu pedido!');
                clearCart();
                updateCartUI();
            } else {
                alert('Tu carrito está vacío. Agrega productos antes de realizar el pago.');
            }
        });
    }
    
    if (clearCartBtn) {
        clearCartBtn.addEventListener('click', function() {
            if (cartItems.length > 0) {
                if (confirm('¿Estás seguro de que deseas vaciar el carrito?')) {
                    clearCart();
                    updateCartUI();
                }
            } else {
                alert('Tu carrito ya está vacío.');
            }
        });
    }
}

// Función para inicializar filtros de categoría
function initCategoryFilters() {
    const categoryButtons = document.querySelectorAll('.category-btn');
    const productItems = document.querySelectorAll('.product-item');
    
    if (categoryButtons.length > 0 && productItems.length > 0) {
        categoryButtons.forEach(button => {
            button.addEventListener('click', function() {
                const category = this.getAttribute('data-category');
                
                // Actualizar clase activa
                categoryButtons.forEach(btn => btn.classList.remove('active'));
                this.classList.add('active');
                
                // Filtrar productos
                productItems.forEach(item => {
                    if (category === 'all' || item.getAttribute('data-category') === category) {
                        item.style.display = 'block';
                    } else {
                        item.style.display = 'none';
                    }
                });
            });
        });
    }
}

// Función para inicializar el formulario de contacto
function initContactForm() {
    const contactForm = document.getElementById('contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            if (validateContactForm()) {
                alert('¡Mensaje enviado con éxito! Te contactaremos pronto.');
                contactForm.reset();
            }
        });
    }
}

// Función para inicializar preguntas frecuentes
function initFaqItems() {
    const faqItems = document.querySelectorAll('.faq-item');
    
    if (faqItems.length > 0) {
        faqItems.forEach(item => {
            const question = item.querySelector('.faq-question');
            
            question.addEventListener('click', () => {
                // Cerrar otros items
                faqItems.forEach(otherItem => {
                    if (otherItem !== item) {
                        otherItem.classList.remove('active');
                    }
                });
                
                // Toggle estado actual
                item.classList.toggle('active');
            });
        });
    }
}

// Función para añadir productos al carrito
function addToCart(id, name, price, img) {
    // Verificar si el producto ya está en el carrito
    const existingItem = cartItems.find(item => item.id === id);
    
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cartItems.push({
            id: id,
            name: name,
            price: price,
            img: img,
            quantity: 1
        });
    }
    
    // Actualizar contador y total
    updateCartCountAndTotal();
    
    // Guardar en localStorage
    saveCartToStorage();
}

// Función para eliminar un producto del carrito
function removeFromCart(id) {
    cartItems = cartItems.filter(item => item.id !== id);
    
    // Actualizar contador y total
    updateCartCountAndTotal();
    
    // Guardar en localStorage
    saveCartToStorage();
    
    // Actualizar UI
    updateCartUI();
}

// Función para actualizar contador y total del carrito
function updateCartCountAndTotal() {
    cartCount = cartItems.reduce((total, item) => total + item.quantity, 0);
    cartTotal = cartItems.reduce((total, item) => total + (item.price * item.quantity), 0);
}

// Función para actualizar la interfaz del carrito
function updateCartUI() {
    // Actualizar contador
    const cartCountElements = document.querySelectorAll('.cart-count');
    cartCountElements.forEach(element => {
        element.textContent = cartCount;
    });
    
    // Actualizar items del carrito
    const cartItemsContainer = document.querySelector('.cart-items');
    if (cartItemsContainer) {
        cartItemsContainer.innerHTML = '';
        
        if (cartItems.length === 0) {
            cartItemsContainer.innerHTML = '<p class="empty-cart">Tu carrito está vacío</p>';
        } else {
            cartItems.forEach(item => {
                const cartItemElement = document.createElement('div');
                cartItemElement.className = 'cart-item';
                cartItemElement.innerHTML = `
                    <div class="cart-item-image">
                        <img src="${item.img}" alt="${item.name}">
                    </div>
                    <div class="cart-item-details">
                        <div class="cart-item-title">${item.name}</div>
                        <div class="cart-item-price">Q${item.price.toFixed(2)} x ${item.quantity}</div>
                        <div class="cart-item-total">Q${(item.price * item.quantity).toFixed(2)}</div>
                    </div>
                    <div class="cart-item-remove" data-id="${item.id}">
                        <i class="fas fa-times"></i>
                    </div>
                `;
                cartItemsContainer.appendChild(cartItemElement);
                
                // Añadir evento para eliminar
                const removeButton = cartItemElement.querySelector('.cart-item-remove');
                removeButton.addEventListener('click', function() {
                    const id = this.getAttribute('data-id');
                    removeFromCart(id);
                });
            });
        }
    }
    
    // Actualizar total
    const cartTotalElement = document.getElementById('cart-total-price');
    if (cartTotalElement) {
        cartTotalElement.textContent = `Q${cartTotal.toFixed(2)}`;
    }
}

// Función para mostrar notificación al añadir producto
function showCartNotification(productName) {
    // Crear elemento de notificación
    const notification = document.createElement('div');
    notification.className = 'cart-notification';
    notification.innerHTML = `
        <div class="notification-content">
            <i class="fas fa-check-circle"></i>
            <p>${productName} añadido al carrito</p>
        </div>
    `;
    
    // Añadir al DOM
    document.body.appendChild(notification);
    
    // Mostrar con animación
    setTimeout(() => {
        notification.classList.add('show');
    }, 10);
    
    // Ocultar después de 3 segundos
    setTimeout(() => {
        notification.classList.remove('show');
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 3000);
}

// Función para limpiar el carrito
function clearCart() {
    cartItems = [];
    cartCount = 0;
    cartTotal = 0;
    saveCartToStorage();
}

// Guardar carrito en localStorage
function saveCartToStorage() {
    localStorage.setItem('tecnoCompuCart', JSON.stringify({
        items: cartItems,
        count: cartCount,
        total: cartTotal
    }));
}

// Cargar carrito desde localStorage
function loadCartFromStorage() {
    const savedCart = localStorage.getItem('tecnoCompuCart');
    if (savedCart) {
        const cartData = JSON.parse(savedCart);
        cartItems = cartData.items || [];
        cartCount = cartData.count || 0;
        cartTotal = cartData.total || 0;
        updateCartUI();
    }
}

// Función para validar formulario de contacto
function validateContactForm() {
    const name = document.getElementById('name');
    const email = document.getElementById('email');
    const phone = document.getElementById('phone');
    const subject = document.getElementById('subject');
    const message = document.getElementById('message');
    let isValid = true;
    
    // Validar nombre
    if (!name || name.value.trim() === '') {
        showError(name, 'Por favor, ingresa tu nombre');
        isValid = false;
    } else {
        showSuccess(name);
    }
    
    // Validar email
    if (email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (email.value.trim() === '') {
            showError(email, 'Por favor, ingresa tu correo electrónico');
            isValid = false;
        } else if (!emailRegex.test(email.value.trim())) {
            showError(email, 'Por favor, ingresa un correo electrónico válido');
            isValid = false;
        } else {
            showSuccess(email);
        }
    }
    
    // Validar teléfono
    if (phone && phone.value.trim() === '') {
        showError(phone, 'Por favor, ingresa tu número de teléfono');
        isValid = false;
    } else {
        showSuccess(phone);
    }
    
    // Validar asunto
    if (subject && subject.value === '') {
        showError(subject, 'Por favor, selecciona un asunto');
        isValid = false;
    } else {
        showSuccess(subject);
    }
    
    // Validar mensaje
    if (!message || message.value.trim() === '') {
        showError(message, 'Por favor, ingresa tu mensaje');
        isValid = false;
    } else {
        showSuccess(message);
    }
    
    return isValid;
}

// Función para mostrar error en el formulario
function showError(input, message) {
    if (!input) return;
    
    const formControl = input.parentElement;
    formControl.className = 'form-control error';
    const small = formControl.querySelector('small');
    if (small) {
        small.innerText = message;
    }
}

// Función para mostrar éxito en el formulario
function showSuccess(input) {
    if (!input) return;
    
    const formControl = input.parentElement;
    formControl.className = 'form-control success';
}

// Estilos CSS adicionales para el carrito
const style = document.createElement('style');
style.textContent = `
    .cart-notification {
        position: fixed;
        bottom: 20px;
        right: 20px;
        background: #2ecc71;
        color: #fff;
        padding: 15px 20px;
        border-radius: 5px;
        box-shadow: 0 3px 10px rgba(0,0,0,0.2);
        transform: translateY(100px);
        opacity: 0;
        transition: all 0.3s ease;
        z-index: 1000;
    }
    
    .cart-notification.show {
        transform: translateY(0);
        opacity: 1;
    }
    
    .notification-content {
        display: flex;
        align-items: center;
    }
    
    .notification-content i {
        margin-right: 10px;
        font-size: 1.2rem;
    }
    
    .notification-content p {
        margin: 0;
    }
    
    .cart-item-remove {
        cursor: pointer;
        color: #e74c3c;
        padding: 5px;
    }
    
    .cart-item-remove:hover {
        color: #c0392b;
    }
    
    .empty-cart {
        text-align: center;
        color: #7f8c8d;
        padding: 20px 0;
    }
`;

document.head.appendChild(style);