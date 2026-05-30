// Módulo analítico y de Business Intelligence (BI) para Kimuka ERP
document.addEventListener('DOMContentLoaded', () => {
    const ctx = document.getElementById('graficoPedidos');
    const txtMejorCliente = document.getElementById('mejor-cliente');
    const txtDetalleMaterial = document.getElementById('detalle-material');

    if (!ctx) return;

    // Extracción analítica de datos guardados
    const pedidos = JSON.parse(localStorage.getItem('kimuka_pedidos')) || [];
    
    let entregados = 0;
    let enProceso = 0;
    let cancelados = 0;
    let clientesFrecuentes = {};

    pedidos.forEach(p => {
        if (p.estado === '✔') entregados++;
        else if (p.estado === '..') enProceso++;
        else if (p.estado === '✖') cancelados++;

        // Contar frecuencia de órdenes por cliente
        clientesFrecuentes[p.cliente] = (clientesFrecuentes[p.cliente] || 0) + 1;
    });

    // Encontrar el comprador estrella del mes
    let topCliente = "Ninguno";
    let maxPedidos = 0;
    for (let cliente in clientesFrecuentes) {
        if (clientesFrecuentes[cliente] > maxPedidos) {
            maxPedidos = clientesFrecuentes[cliente];
            topCliente = cliente;
        }
    }

    if (txtMejorCliente) {
        txtMejorCliente.textContent = topCliente !== "Ninguno" ? topCliente : "Sin Datos";
    }
    if (txtDetalleMaterial) {
        txtDetalleMaterial.textContent = `Volumen de órdenes activas: ${maxPedidos} pedido(s).`;
    }

    // Inicialización del motor gráfico (Chart.js)
    new Chart(ctx, {
        type: 'doughnut',
        data: {
            labels: ['Entregados', 'En Proceso', 'Cancelados'],
            datasets: [{
                data: [entregados || 1, enProceso || 2, cancelados || 0], // Valores base por defecto
                backgroundColor: ['#2ecc71', '#f1c40f', '#e74c3c'],
                borderColor: '#141414',
                borderWidth: 2
            }]
        },
        options: {
            responsive: true,
            plugins: {
                legend: {
                    position: 'bottom',
                    labels: { color: '#aaaaaa' }
                }
            }
        }
    });
});