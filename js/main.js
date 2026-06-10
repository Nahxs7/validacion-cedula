// 1. Diccionario de provincias
const provincias = {
    '01': 'Azuay', '02': 'Bolívar', '03': 'Cañar', '04': 'Carchi', '05': 'Cotopaxi', 
    '06': 'Chimborazo', '07': 'El Oro', '08': 'Esmeraldas', '09': 'Guayas', '10': 'Imbabura', 
    '11': 'Loja', '12': 'Los Ríos', '13': 'Manabí', '14': 'Morona Santiago', '15': 'Napo', 
    '16': 'Pastaza', '17': 'Pichincha', '18': 'Tungurahua', '19': 'Zamora Chinchipe', 
    '20': 'Galápagos', '21': 'Sucumbíos', '22': 'Orellana', '23': 'Santo Domingo', '24': 'Santa Elena'
};

// 2. Función de validación (Módulo 10 y reglas de Registro Civil)
function validarCedula(cedula) {
    if (cedula.length !== 10 || !/^\d+$/.test(cedula)) {
        return { valida: false, error: "La cédula debe tener exactamente 10 números." };
    }

    const codigoProvincia = cedula.substring(0, 2);
    if (codigoProvincia < 1 || codigoProvincia > 24) {
        return { valida: false, error: "Los dos primeros dígitos (provincia) son inválidos." };
    }

    const tercerDigito = parseInt(cedula.charAt(2), 10);
    if (tercerDigito >= 6) {
        return { valida: false, error: "El tercer dígito es inválido para una persona natural." };
    }

    let suma = 0;
    for (let i = 0; i < 9; i++) {
        let digito = parseInt(cedula.charAt(i), 10);
        if (i % 2 === 0) {
            digito *= 2;
            if (digito > 9) digito -= 9;
        }
        suma += digito;
    }

    const decenaSuperior = Math.ceil(suma / 10) * 10;
    let digitoCalculado = decenaSuperior - suma;
    if (digitoCalculado === 10) digitoCalculado = 0;

    const digitoVerificador = parseInt(cedula.charAt(9), 10);

    if (digitoCalculado === digitoVerificador) {
        const nombreProvincia = provincias[codigoProvincia];
        return { valida: true, mensaje: `Cédula válida (Región: ${nombreProvincia})` };
    } else {
        return { valida: false, error: "El dígito verificador final no coincide." };
    }
}

// 3. Captura de elementos del DOM e interacción
document.addEventListener('DOMContentLoaded', () => {
    const inputCedula = document.getElementById('cedula');
    const spanMensaje = document.getElementById('mensaje');
    const btnSubmit = document.getElementById('btn-submit');

    inputCedula.addEventListener('input', (e) => {
        // Forzar a que solo se escriban números
        e.target.value = e.target.value.replace(/\D/g, ''); 
        const valor = e.target.value;

        // Resetear estado por defecto
        btnSubmit.disabled = true;
        inputCedula.style.borderColor = '#e0e0e0';
        spanMensaje.textContent = '';

        if (valor.length === 10) {
            const resultado = validarCedula(valor);
            
            if (resultado.valida) {
                inputCedula.style.borderColor = '#28a745'; // Verde éxito
                spanMensaje.style.color = '#28a745';
                spanMensaje.textContent = resultado.mensaje;
                btnSubmit.disabled = false; // Habilitar el botón de login
            } else {
                inputCedula.style.borderColor = '#dc3545'; // Rojo error
                spanMensaje.style.color = '#dc3545';
                spanMensaje.textContent = resultado.error;
            }
        }
    });
});