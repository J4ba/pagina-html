// Calculadora para Buques Especiales
document.addEventListener('DOMContentLoaded', function() {
    // Función para verificar el estado de sesión
    function checkSession() {
        return localStorage.getItem('userLoggedIn') === 'true';
    }
    
    const calcularBtn = document.getElementById('calcular-especiales');
    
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
        const tonelaje = validarNumero('esp-tonelaje', 'error-esp-tonelaje');
        const dias = validarDias('esp-dias', 'error-esp-dias');
        
        if (tonelaje === null || dias === null) {
            return; // Detener si hay errores de validación
        }
        
        const tipo = document.getElementById('esp-tipo').value;
        const servicios = document.getElementById('esp-especial').value;
        
        // Cálculos de ejemplo
        let tarifaBase = tonelaje * 0.4;
        
        // Ajustar según tipo de buque
        if (tipo === 'investigacion') tarifaBase *= 0.7; // Descuento para investigación
        else if (tipo === 'militar') tarifaBase *= 1.2;
        
        // Calcular costos de servicios especiales
        let costoServicios = 0;
        if (servicios === 'seguridad') costoServicios = 800;
        else if (servicios === 'tecnicos') costoServicios = 1500;
        else if (servicios === 'completos') costoServicios = 3000;
        
        const impuestos = (tarifaBase + costoServicios) * 0.16;
        const total = (tarifaBase + costoServicios + impuestos) * dias;
        
        // Mostrar resultados
        document.getElementById('base-especiales').textContent = (tarifaBase * dias).toFixed(2);
        document.getElementById('especial-servicios').textContent = (costoServicios * dias).toFixed(2);
        document.getElementById('impuestos-especiales').textContent = (impuestos * dias).toFixed(2);
        document.getElementById('total-especiales').textContent = total.toFixed(2);
        document.getElementById('result-especiales').style.display = 'block';
        
        // Guardar cálculo
        saveCalculation({
            type: 'especial',
            total: total,
            details: {
                tonelaje: tonelaje,
                dias: dias,
                tipo: tipo,
                servicios: servicios,
                tarifaBase: tarifaBase * dias,
                especialServicios: costoServicios * dias,
                impuestos: impuestos * dias
            }
        });
    });
});

