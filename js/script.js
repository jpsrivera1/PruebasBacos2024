// Script para el sitio web TecnoCompu

// Función para mostrar menú responsive
document.addEventListener('DOMContentLoaded', function() {
    // Seleccionar elementos del DOM cuando estén cargados
    const header = document.querySelector('header');
    
    // Detectar scroll para cambiar estilos del header
    window.addEventListener('scroll', function() {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });
    
    // Animación para elementos que aparecen al hacer scroll
    const animatedElements = document.querySelectorAll('.product-card, .reason-card');
    
    // Función para verificar si un elemento es visible en la ventana
    function isElementInViewport(el) {
        const rect = el.getBoundingClientRect();
        return (
            rect.top <= (window.innerHeight || document.documentElement.clientHeight) &&
            rect.bottom >= 0
        );
    }
    
    // Función para manejar animaciones de scroll
    function handleScrollAnimations() {
        animatedElements.forEach(element => {
            if (isElementInViewport(element)) {
                element.classList.add('visible');
            }
        });
    }
    
    // Verificar elementos visibles al cargar la página
    handleScrollAnimations();
    
    // Verificar elementos visibles al hacer scroll
    window.addEventListener('scroll', handleScrollAnimations);
    
    // Agregar comportamiento smooth scroll para los enlaces de navegación
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });
});

// Función para validar formulario de contacto
function validateContactForm() {
    const name = document.getElementById('name');
    const email = document.getElementById('email');
    const message = document.getElementById('message');
    let isValid = true;
    
    // Validar nombre
    if (name && name.value.trim() === '') {
        showError(name, 'Por favor, ingresa tu nombre');
        isValid = false;
    } else if (name) {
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
    
    // Validar mensaje
    if (message && message.value.trim() === '') {
        showError(message, 'Por favor, ingresa tu mensaje');
        isValid = false;
    } else if (message) {
        showSuccess(message);
    }
    
    return isValid;
}

// Función para mostrar error en el formulario
function showError(input, message) {
    const formControl = input.parentElement;
    formControl.className = 'form-control error';
    const small = formControl.querySelector('small');
    if (small) {
        small.innerText = message;
    }
}

// Función para mostrar éxito en el formulario
function showSuccess(input) {
    const formControl = input.parentElement;
    formControl.className = 'form-control success';
}

// Agregar funcionalidad al formulario de contacto cuando exista en la página
document.addEventListener('DOMContentLoaded', function() {
    const contactForm = document.getElementById('contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            if (validateContactForm()) {
                // Aquí se podría implementar la lógica para enviar el formulario
                alert('¡Mensaje enviado con éxito! Te contactaremos pronto.');
                contactForm.reset();
            }
        });
    }
});