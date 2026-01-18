const form = document.getElementById('registroForm');
const inputs = document.querySelectorAll('.input-group input');
const btnSubmit = document.getElementById('btnSubmit');
const progressBar = document.getElementById('progressBar');
const togglePassword = document.getElementById('togglePassword');

// Expresiones regulares
const patterns = {
    nombre: /^.{3,}$/,
    email: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
    password: /^(?=.*[0-9])(?=.*[!@#$%^&*])[a-zA-Z0-9!@#$%^&*]{8,}$/,
    edad: (val) => val >= 18
};

// Estado de validación
const fields = {
    nombre: false,
    email: false,
    password: false,
    confirmPassword: false,
    edad: false
};

// Validación principal
const validateField = (input) => {
    const fieldName = input.id;
    const value = input.value.trim();
    let isValid = false;
    let errorMsg = "";

    // Lógica específica por campo
    if (fieldName === 'confirmPassword') {
        const pass = document.getElementById('password').value;
        isValid = value === pass && value !== "";
        errorMsg = "No coincide.";
    } else if (fieldName === 'edad') {
        isValid = patterns.edad(value);
        errorMsg = "Mínimo 18.";
    } else {
        isValid = patterns[fieldName].test(value);
        if(fieldName === 'nombre') errorMsg = "Mínimo 3 letras.";
        if(fieldName === 'email') errorMsg = "Email inválido.";
        if(fieldName === 'password') errorMsg = "Faltan requisitos.";
    }

    // Actualizar UI
    updateFieldUI(input, isValid, errorMsg);
    
    // Actualizar estado
    fields[fieldName] = isValid;
    
    // Calcular fuerza de contraseña si es el campo password
    if (fieldName === 'password') updatePasswordStrength(value);
    
    // Actualizar barra de progreso general
    updateProgressBar();
    
    // Habilitar botón submit
    checkFormCompletion();
};

// Función visual para Inputs
const updateFieldUI = (input, isValid, errorMsg) => {
    const container = input.parentElement;
    const icon = container.querySelector('.status-icon');
    const errorSpan = container.querySelector('.error-msg');

    if (isValid) {
        input.classList.remove('invalid');
        input.classList.add('valid');
        if(icon) {
            icon.classList.remove('fa-times-circle', 'invalid');
            icon.classList.add('fa-check-circle', 'valid');
        }
        errorSpan.innerText = "";
    } else {
        // Solo mostrar error si el usuario ha escrito algo
        if (input.value.length > 0) {
            input.classList.remove('valid');
            input.classList.add('invalid');
            if(icon) {
                icon.classList.remove('fa-check-circle', 'valid');
                icon.classList.add('fa-times-circle', 'invalid');
            }
            errorSpan.innerText = errorMsg;
        } else {
            // Limpiar si borra todo
            input.classList.remove('valid', 'invalid');
            if(icon) icon.classList.remove('valid', 'invalid');
            errorSpan.innerText = "";
        }
    }
};

// Barra de progreso general (Gamificación)
const updateProgressBar = () => {
    const totalFields = Object.keys(fields).length;
    const validFields = Object.values(fields).filter(Boolean).length;
    const percentage = (validFields / totalFields) * 100;
    
    progressBar.style.width = `${percentage}%`;
    
    // Cambio de color según progreso
    if(percentage < 50) progressBar.style.background = "#ff4b2b";
    else if(percentage < 100) progressBar.style.background = "#f1c40f";
    else progressBar.style.background = "#00f260";
};

// Medidor de fuerza de contraseña visual
const updatePasswordStrength = (password) => {
    const bar = document.getElementById('strengthBar');
    let strength = 0;

    if (password.length >= 8) strength++;
    if (password.match(/[0-9]/)) strength++;
    if (password.match(/[!@#$%^&*]/)) strength++;
    if (password.length > 12) strength++;

    let width = '0%';
    let color = 'transparent';

    switch (strength) {
        case 1: width = '25%'; color = '#ff4b2b'; break; // Débil
        case 2: width = '50%'; color = '#ffa502'; break; // Normal
        case 3: width = '75%'; color = '#2ecc71'; break; // Buena
        case 4: width = '100%'; color = '#00f260'; break; // Fuerte
    }
    
    bar.style.width = width;
    bar.style.backgroundColor = color;
};

const checkFormCompletion = () => {
    const isComplete = Object.values(fields).every(Boolean);
    btnSubmit.disabled = !isComplete;
};

// Listeners
inputs.forEach(input => {
    input.addEventListener('input', (e) => validateField(e.target));
    input.addEventListener('blur', (e) => validateField(e.target)); // Validar al salir
});

// Mostrar/Ocultar contraseña
togglePassword.addEventListener('click', () => {
    const passInput = document.getElementById('password');
    const type = passInput.getAttribute('type') === 'password' ? 'text' : 'password';
    passInput.setAttribute('type', type);
    togglePassword.classList.toggle('fa-eye-slash');
});

// Manejo del Submit
form.addEventListener('submit', (e) => {
    e.preventDefault();
    // Efecto de éxito
    const originalText = btnSubmit.innerHTML;
    btnSubmit.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Enviando...';
    
    setTimeout(() => {
        alert('🎉 ¡Registro Exitoso! Bienvenido al sistema.');
        form.reset();
        resetUI();
        btnSubmit.innerHTML = originalText;
    }, 1500);
});

// Reiniciar UI
form.addEventListener('reset', () => {
    setTimeout(resetUI, 10);
});

function resetUI() {
    inputs.forEach(input => {
        input.classList.remove('valid', 'invalid');
        const icon = input.parentElement.querySelector('.status-icon');
        if(icon) icon.classList.remove('valid', 'invalid');
    });
    document.querySelectorAll('.error-msg').forEach(s => s.innerText = '');
    document.getElementById('strengthBar').style.width = '0%';
    progressBar.style.width = '0%';
    Object.keys(fields).forEach(k => fields[k] = false);
    btnSubmit.disabled = true;
}