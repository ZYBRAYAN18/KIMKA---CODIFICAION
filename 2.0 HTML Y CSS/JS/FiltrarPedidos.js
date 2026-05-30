// Motor Unificado de Búsqueda y Filtrado de Órdenes de Producción
document.addEventListener('DOMContentLoaded', () => {
    const tablaBody = document.querySelector('#tabla-pedidos tbody');
    const inputBusqueda = document.getElementById('input-busqueda');
    const filtroEstado = document.getElementById('filtro-estado');

    function actualizarTablaPedidos() {
        if (!tablaBody) return;
        tablaBody.innerHTML = '';

        const pedidos = JSON.parse(localStorage.getItem('kimuka_pedidos')) || [];
        const query = inputBusqueda ? inputBusqueda.value.toLowerCase() : '';
        const estadoSel = filtroEstado ? filtroEstado.value : 'todos';

        const filtrados = pedidos.filter(p => {
            const coincideID = p.id.toLowerCase().includes(query);
            const coincideCliente = p.cliente.toLowerCase().includes(query);
            
            let coincideEstado = true;
            if (estadoSel === 'entregado') coincideEstado = (p.estado === '✔');
            if (estadoSel === 'proceso') coincideEstado = (p.estado === '..');
            if (estadoSel === 'cancelado') coincideEstado = (p.estado === '✖');

            return (coincideID || coincideCliente) && coincideEstado;
        });

        if (filtrados.length === 0) {
            tablaBody.innerHTML = '<tr><td colspan="7" class="text-center text-muted">No se registran órdenes bajo este criterio.</td></tr>';
            return;
        }

        filtrados.forEach(p => {
            let claseEstado = 'status-pending';
            if (p.estado === '✔') claseEstado = 'status-success';
            if (p.estado === '✖') claseEstado = 'status-fail';

            const fila = document.createElement('tr');
            fila.innerHTML = `
                <td>${p.cliente}</td>
                <td>${p.correo}</td>
                <td><strong>${p.id}</strong></td>
                <td>${p.fecha}</td>
                <td>-- -- --</td>
                <td><span class="status ${claseEstado}">${p.estado}</span></td>
                <td><button class="btn-login btn-editar-pedido" data-id="${p.id}">✏️</button></td>
            `;
            tablaBody.appendChild(fila);
        });
    }

    if (inputBusqueda) inputBusqueda.addEventListener('input', actualizarTablaPedidos);
    if (filtroEstado) filtroEstado.addEventListener('change', actualizarTablaPedidos);
    window.addEventListener('pedidosActualizados', actualizarTablaPedidos);

    actualizarTablaPedidos();
});