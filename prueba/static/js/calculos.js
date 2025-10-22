/*// Especiales
document.getElementById('btnCalcularEsp').addEventListener('click', () => {
    const tarifa = parseFloat(document.getElementById('tarifaEsp').value);
    const tonelaje = parseFloat(document.getElementById('tonelajeEsp').value);
    if (isNaN(tonelaje) || tonelaje < 0) { 
        alert('Ingrese un tonelaje válido'); 
        return; 
    }
    const total = tarifa * tonelaje;
    document.getElementById('resultadoEsp').textContent = total.toFixed(2) + ' USD';
});

// Pasajeros
document.getElementById('btnCalcularPas').addEventListener('click', () => {
    const tarifa = parseFloat(document.getElementById('tarifaPas').value);
    const tonelaje = parseFloat(document.getElementById('tonelajePas').value);
    if (isNaN(tonelaje) || tonelaje < 0) { 
        alert('Ingrese un tonelaje válido'); 
        return; 
    }
    const total = tarifa * tonelaje;
    document.getElementById('resultadoPas').textContent = total.toFixed(2) + ' USD';
});

//Comerciales
document.addEventListener('DOMContentLoaded', () => {
    document.getElementById('btnCalcular').addEventListener('click', () => {
    const tarifa = parseFloat(document.getElementById('tarifaCom').value);
    const tonelaje = parseFloat(document.getElementById('tonelaje').value);
    if (isNaN(tonelaje) || tonelaje < 0) { alert('Ingrese un tonelaje válido'); return; }
    const total = tarifa * tonelaje;
        document.getElementById('resultado').textContent = total.toFixed(2) + ' USD';
        });
    });*/

// Comerciales
document.addEventListener('DOMContentLoaded', () => {
    const btn = document.getElementById('btnCalcular');

    btn.addEventListener('click', () => {
        const tonelaje = parseFloat(document.getElementById('tonelaje').value);
        const dias = parseInt(document.getElementById('dias').value);
        const tipo = document.getElementById('tipo').value;
        const servicios = document.getElementById('servicios').value;

        // Validaciones básicas
        if (isNaN(tonelaje) || tonelaje <= 0) {
            alert('Ingrese un tonelaje válido');
            return;
        }
        if (isNaN(dias) || dias < 1) {
            alert('Ingrese una cantidad de días válida');
            return;
        }

        // Tarifa base
        let tarifaBase = tonelaje * 0.5;

        // Ajustes por tipo
        if (tipo === 'contenedores') tarifaBase *= 1.2;
        if (tipo === 'granel') tarifaBase *= 0.9;
        if (tipo === 'liquido') tarifaBase *= 1.1;

        // Servicios
        let costoServicios = 0;
        if (servicios === 'medio') costoServicios = 500;
        if (servicios === 'completo') costoServicios = 1200;

        // Impuestos y total
        const subtotal = (tarifaBase + costoServicios) * dias;
        const impuestos = subtotal * 0.16;
        const total = subtotal + impuestos;

        // Mostrar resultados
        document.getElementById('resBase').textContent = (tarifaBase * dias).toFixed(2);
        document.getElementById('resServicios').textContent = (costoServicios * dias).toFixed(2);
        document.getElementById('resImpuestos').textContent = impuestos.toFixed(2);
        document.getElementById('resTotal').textContent = total.toFixed(2);
        document.getElementById('resultado').style.display = 'block';

        mostrarHistorial();
        // Guardar cálculo
        saveCalculation({
            type: 'comercial',
            total: total,
            details: {
                tonelaje: tonelaje,
                dias: dias,
                tipo: tipo,
                servicios: servicios,
                total: total.toFixed(2)
            }
        });
    });

    });

// Especiales
document.addEventListener('DOMContentLoaded', () => {
    const btnEsp = document.getElementById('btnCalcularEsp');

    btnEsp.addEventListener('click', () => {
        const tonelaje = parseFloat(document.getElementById('tonelajeEsp').value);
        const dias = parseInt(document.getElementById('diasEsp').value);
        const tipo = document.getElementById('tipoEsp').value;
        const servicios = document.getElementById('serviciosEsp').value;

        if (isNaN(tonelaje) || tonelaje <= 0) { alert('Ingrese un tonelaje válido'); return; }
        if (isNaN(dias) || dias < 1) { alert('Ingrese una cantidad de días válida'); return; }

        let tarifaBase = tonelaje * 0.4;
        if (tipo === 'militar') tarifaBase *= 1.2;
        if (tipo === 'investigacion') tarifaBase *= 0.7;

        let costoServicios = 0;
        if (servicios === 'seguridad') costoServicios = 800;
        if (servicios === 'tecnicos') costoServicios = 1500;
        if (servicios === 'completos') costoServicios = 3000;

        const subtotal = (tarifaBase + costoServicios) * dias;
        const impuestos = subtotal * 0.16;
        const total = subtotal + impuestos;

        document.getElementById('resBaseEsp').textContent = (tarifaBase * dias).toFixed(2);
        document.getElementById('resServiciosEsp').textContent = (costoServicios * dias).toFixed(2);
        document.getElementById('resImpuestosEsp').textContent = impuestos.toFixed(2);
        document.getElementById('resTotalEsp').textContent = total.toFixed(2);
        document.getElementById('resultadoEsp').style.display = 'block';

        const historial = JSON.parse(localStorage.getItem('historialEspecial') || '[]');
        historial.push({fecha: new Date().toLocaleString(), tonelaje, dias, tipo, servicios, total: total.toFixed(2)});
        localStorage.setItem('historialEspecial', JSON.stringify(historial));
        mostrarHistorialEsp();
    });

    function mostrarHistorialEsp() {
        const historial = JSON.parse(localStorage.getItem('historialEspecial') || '[]');
        const lista = document.getElementById('historialEsp');
        lista.innerHTML = '';
        historial.forEach(item => {
            const li = document.createElement('li');
            li.className = 'list-group-item';
            li.textContent = `${item.fecha} | ${item.tonelaje} TRG, ${item.dias} días, Total: ${item.total} USD`;
            lista.appendChild(li);
        });
    }

    mostrarHistorialEsp();
});

// Pasajeros
document.addEventListener('DOMContentLoaded', () => {
    const btnPas = document.getElementById('btnCalcularPas');

    btnPas.addEventListener('click', () => {
        const tonelaje = parseFloat(document.getElementById('tonelajePas').value);
        const dias = parseInt(document.getElementById('diasPas').value);
        const tipo = document.getElementById('tipoPas').value;

        if (isNaN(tonelaje) || tonelaje <= 0) { alert('Ingrese un tonelaje válido'); return; }
        if (isNaN(dias) || dias < 1) { alert('Ingrese una cantidad de días válida'); return; }

        let tarifaBase = tonelaje * 0.5;
        if (tipo === 'crucero') tarifaBase *= 1.5;
        if (tipo === 'yate') tarifaBase *= 2;

        const subtotal = tarifaBase * dias;
        const impuestos = subtotal * 0.16;
        const total = subtotal + impuestos;

        document.getElementById('resBasePas').textContent = (tarifaBase * dias).toFixed(2);
        document.getElementById('resImpuestosPas').textContent = impuestos.toFixed(2);
        document.getElementById('resTotalPas').textContent = total.toFixed(2);
        document.getElementById('resultadoPas').style.display = 'block';

        const historial = JSON.parse(localStorage.getItem('historialPasajeros') || '[]');
        historial.push({fecha: new Date().toLocaleString(), tonelaje, dias, tipo, total: total.toFixed(2)});
        localStorage.setItem('historialPasajeros', JSON.stringify(historial));
        mostrarHistorialPas();
    });

    function mostrarHistorialPas() {
        const historial = JSON.parse(localStorage.getItem('historialPasajeros') || '[]');
        const lista = document.getElementById('historialPas');
        lista.innerHTML = '';
        historial.forEach(item => {
            const li = document.createElement('li');
            li.className = 'list-group-item';
            li.textContent = `${item.fecha} | ${item.tonelaje} TRG, ${item.dias} días, Total: ${item.total} USD`;
            lista.appendChild(li);
        });
    }

    mostrarHistorialPas();
});
