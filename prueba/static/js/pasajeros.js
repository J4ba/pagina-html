// Calculadora para Buques de Pasaje
document.addEventListener('DOMContentLoaded', function() {
    // Función para verificar el estado de sesión
    function checkSession() {
        return localStorage.getItem('userLoggedIn') === 'true';
    }
    
    const calcularBtn = document.getElementById('calcular-pasaje');
    
    // Funciones de validación
    function validarNumero(inputId, errorId) {
        const input = document.getElementById(inputId);
        const error = document.getElementById(errorId);
        const valor = parseFloat(input.value);
        
        if (isNaN(valor) || valor < 0) {
            error.style.display = 'block';
            return null;
        } else {
            error.style.display = 'none';
            return valor;
        }
    }
    
    function validarDias(inputId, errorId) {
        const input = document.getElementById(inputId);
        const error = document.getElementById(errorId);
        const valor = parseInt(input.value);
        
        if (isNaN(valor) || valor < 1) {
            error.style.display = 'block';
            return null;
        } else {
            error.style.display = 'none';
            return valor;
        }
    }
    
    calcularBtn.addEventListener('click', function() {
        // Validar entrada
        const eslora = validarNumero('pas-eslora', 'error-pas-eslora');
        const pasajeros = validarNumero('pas-pasajeros', 'error-pas-pasajeros');
        const dias = validarDias('pas-dias', 'error-pas-dias');
        
        if (eslora === null || pasajeros === null || dias === null) {
            return; // Detener si hay errores de validación
        }
        
        const tipo = document.getElementById('pas-tipo').value;
        
        // Cálculos de ejemplo
        let tarifaBase = eslora * 80;
        
        // Ajustar según tipo de buque
        if (tipo === 'crucero') tarifaBase *= 1.5;
        else if (tipo === 'yate') tarifaBase *= 2;
        
        const tarifaPasajero = pasajeros * 10;
        const impuestos = (tarifaBase + tarifaPasajero) * 0.16;
        const total = (tarifaBase + tarifaPasajero + impuestos) * dias;
        
        // Mostrar resultados
        document.getElementById('base-pasaje').textContent = (tarifaBase * dias).toFixed(2);
        document.getElementById('pasajero-pasaje').textContent = (tarifaPasajero * dias).toFixed(2);
        document.getElementById('impuestos-pasaje').textContent = (impuestos * dias).toFixed(2);
        document.getElementById('total-pasaje').textContent = total.toFixed(2);
        document.getElementById('result-pasaje').style.display = 'block';
        
        // Guardar cálculo
        saveCalculation({
            type: 'pasaje',
            total: total,
            details: {
                eslora: eslora,
                pasajeros: pasajeros,
                dias: dias,
                tipo: tipo,
                tarifaBase: tarifaBase * dias,
                tarifaPasajero: tarifaPasajero * dias,
                impuestos: impuestos * dias
            }
        });
    });
});
