// Nombres predeterminados
const personas = ['Caro', 'Seba', 'Mica'];

// Inicializar campos de entrada
window.onload = function() {
    const container = document.getElementById('personas');
    personas.forEach(nombre => {
        const div = document.createElement('div');
        div.className = 'mb-4 animate__animated animate__fadeIn';
        div.innerHTML = `
            <h5 class="mb-3">
                <span class="badge bg-primary me-2">👤</span>
                ${nombre}
            </h5>
            <div class="row g-3">
                <div class="col-md-6">
                    <label class="form-label" for="base_${nombre}">
                        <span class="text-muted me-2">📊</span>
                        Consumo Base
                    </label>
                    <input type="number" 
                           class="form-control" 
                           id="base_${nombre}" 
                           step="0.01" 
                           min="0"
                           placeholder="Ingrese consumo base"
                           required>
                </div>
                <div class="col-md-6">
                    <label class="form-label" for="final_${nombre}">
                        <span class="text-muted me-2">📈</span>
                        Consumo Final
                    </label>
                    <input type="number" 
                           class="form-control" 
                           id="final_${nombre}" 
                           step="0.01" 
                           min="0"
                           placeholder="Ingrese consumo final"
                           required>
                </div>
            </div>
        `;
        container.appendChild(div);
    });
};

function calcular() {
    // Obtener el monto total de la factura
    const factura = parseFloat(document.getElementById('factura').value);
    if (!factura || factura <= 0) {
        alert('Por favor ingrese un monto válido para la factura');
        return;
    }

    // Recopilar datos de las personas
    const data = personas.map(nombre => ({
        name: nombre,
        base: parseFloat(document.getElementById(`base_${nombre}`).value) || 0,
        final: parseFloat(document.getElementById(`final_${nombre}`).value) || 0
    }));

    // Validar datos
    for (let person of data) {
        if (person.base < 0 || person.final < 0) {
            alert('Los consumos no pueden ser negativos.');
            return;
        }
        if (person.final < person.base) {
            alert(`Para ${person.name}: Consumo FINAL debe ser >= Consumo BASE.`);
            return;
        }
    }

    try {
        // Calcular consumos
        const results = data.map(p => ({
            ...p,
            consumo: p.final - p.base
        }));

        // Calcular consumo total
        const total_consumo = results.reduce((sum, p) => sum + p.consumo, 0);
        
        if (total_consumo <= 0) {
            alert("El consumo total debe ser mayor que 0.");
            return;
        }

        // Calcular porcentajes y montos
        results.forEach(p => {
            p.porcentaje = (p.consumo * 100) / total_consumo;
            p.monto = (factura * p.porcentaje) / 100;
        });

        mostrarResultados({
            total_consumo: total_consumo,
            results: results
        });
    } catch (error) {
        alert('Error en el cálculo: ' + error.message);
    }
}

function mostrarResultados(data) {
    const tbody = document.getElementById('resultados');
    tbody.innerHTML = '';
    
    data.results.forEach((p, index) => {
        const tr = document.createElement('tr');
        tr.className = 'animate__animated animate__fadeInUp';
        tr.style.animationDelay = `${index * 0.1}s`;
        tr.innerHTML = `
            <td>
                <span class="badge bg-primary me-2">👤</span>
                ${p.name}
            </td>
            <td>
                <span class="badge bg-info me-2">⚡</span>
                ${p.consumo.toFixed(2)}
            </td>
            <td>
                <span class="badge bg-success me-2">📊</span>
                ${p.porcentaje.toFixed(2)}%
            </td>
            <td>
                <span class="badge bg-warning me-2">💰</span>
                $${p.monto.toFixed(2)}
            </td>
        `;
        tbody.appendChild(tr);
    });

    const consumoTotal = document.getElementById('consumoTotal');
    consumoTotal.className = 'alert alert-info mt-3 animate__animated animate__fadeIn';
    consumoTotal.style.display = 'block';
    consumoTotal.innerHTML = `
        <h4 class="alert-heading mb-3">📊 Resumen Total</h4>
        <p class="display-6 mb-0">
            <span class="badge bg-primary me-2">⚡</span>
            Consumo total: ${data.total_consumo.toFixed(2)} kW
        </p>
    `;
}

function limpiar() {
    document.getElementById('factura').value = '';
    personas.forEach(nombre => {
        document.getElementById(`base_${nombre}`).value = '';
        document.getElementById(`final_${nombre}`).value = '';
    });
    document.getElementById('resultados').innerHTML = '';
    document.getElementById('consumoTotal').style.display = 'none';
}