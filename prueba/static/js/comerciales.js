// Calculadora para Buques Comerciales
document.addEventListener('DOMContentLoaded', function() {
    // Función para verificar el estado de sesión
    function checkSession() {
        return localStorage.getItem('userLoggedIn') === 'true';
    }
    
    const calcularBtn = document.getElementById('calcular-comercial');
    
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
        const tonelaje = validarNumero('com-tonelaje', 'error-com-tonelaje');
        const dias = validarDias('com-dias', 'error-com-dias');
        
        if (tonelaje === null || dias === null) {
            return; // Detener si hay errores de validación
        }
        
        const tipo = document.getElementById('com-tipo').value;
        const servicios = document.getElementById('com-servicios').value;
        
        // Cálculos de ejemplo (fórmulas reales dependerían de las tarifas del puerto)
        let tarifaBase = tonelaje * 0.5;
        
        // Ajustar según tipo de carga
        if (tipo === 'contenedores') tarifaBase *= 1.2;
        else if (tipo === 'granel') tarifaBase *= 0.9;
        else if (tipo === 'liquido') tarifaBase *= 1.1;
        
        // Calcular costos de servicios
        let costoServicios = 0;
        if (servicios === 'medio') costoServicios = 500;
        else if (servicios === 'completo') costoServicios = 1200;
        
        const impuestos = (tarifaBase + costoServicios) * 0.16;
        const total = (tarifaBase + costoServicios + impuestos) * dias;
        
        // Mostrar resultados
        document.getElementById('base-comercial').textContent = (tarifaBase * dias).toFixed(2);
        document.getElementById('servicios-comercial').textContent = (costoServicios * dias).toFixed(2);
        document.getElementById('impuestos-comercial').textContent = (impuestos * dias).toFixed(2);
        document.getElementById('total-comercial').textContent = total.toFixed(2);
        document.getElementById('result-comercial').style.display = 'block';
        
        // Guardar cálculo
        saveCalculation({
            type: 'comercial',
            total: total,
            details: {
                tonelaje: tonelaje,
                dias: dias,
                tipo: tipo,
                servicios: servicios,
                tarifaBase: tarifaBase * dias,
                costoServicios: costoServicios * dias,
                impuestos: impuestos * dias
            }
        });
    });
});

