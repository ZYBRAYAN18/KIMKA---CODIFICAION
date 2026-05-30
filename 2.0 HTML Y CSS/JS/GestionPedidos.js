document.addEventListener('DOMContentLoaded', () => {
    const btnMostrarForm = document.getElementById('btn-mostrar-form');
    const seccionPedido = document.getElementById('seccion-anadir-pedido');
    const btnCancelar = document.getElementById('btn-cancelar-pedido');
    const formPedido = document.getElementById('form-nuevo-pedido');
    const cuerpoTabla = document.getElementById('cuerpo-tabla-pedidos'); 
    const inputId = document.getElementById('nuevo-id'); // Captura el input del ID

    if (seccionPedido) seccionPedido.style.display = 'none';

    // --- FUNCIÓN MOTOR: RENDERIZAR PEDIDOS EN LA TABLA ---
    function renderizarPedidos() {
        if (!cuerpoTabla) return;
        cuerpoTabla.innerHTML = ''; 

        const pedidos = JSON.parse(localStorage.getItem('kimuka_pedidos')) || [];

        if (pedidos.length === 0) {
            cuerpoTabla.innerHTML = `<tr><td colspan="6" class="text-center" style="color: #888;">No hay pedidos registrados en el libro operativo.</td></tr>`;
            return;
        }

        pedidos.forEach(pedido => {
            const fila = document.createElement('tr');
            
            let claseEstado = 'status-process';
            if (pedido.estado === '✔') claseEstado = 'status-success';
            if (pedido.estado === '✖') claseEstado = 'status-danger';

            // CONTROL ESTRICTO: 6 celdas exactas que calzan con tu HTML
            fila.innerHTML = `
                <td>${pedido.cliente}</td>
                <td>${pedido.correo}</td>
                <td><strong>${pedido.id}</strong></td>
                <td>${pedido.fecha}</td>
                <td><span class="status ${claseEstado}">${pedido.estado}</span></td>
                <td>
                    <button class="btn-login btn-editar-pedido" data-id="${pedido.id}">✏️</button>
                </td>
            `;
            cuerpoTabla.appendChild(fila);
        });
    }

    // --- MANEJO DEL FORMULARIO (GUARDAR / EDITAR) ---
    if (formPedido) {
        formPedido.addEventListener('submit', (e) => {
            e.preventDefault();

            const nuevoPedido = {
                cliente: document.getElementById('nuevo-cliente').value.trim(),
                correo: document.getElementById('nuevo-correo').value.trim(),
                id: inputId.value.trim(),
                fecha: document.getElementById('nueva-fecha').value,
                estado: document.getElementById('nuevo-estado').value
            };

            let pedidos = JSON.parse(localStorage.getItem('kimuka_pedidos')) || [];
            const index = pedidos.findIndex(p => p.id === nuevoPedido.id);
            
            if (index !== -1) {
                pedidos[index] = nuevoPedido; // Editar existente
                alert('Pedido actualizado con éxito.');
            } else {
                pedidos.push(nuevoPedido); // Crear nuevo
                alert('Pedido registrado en el libro operativo.');
            }

            localStorage.setItem('kimuka_pedidos', JSON.stringify(pedidos));
            
            // Liberar el estado de bloqueo del ID para el siguiente pedido nuevo
            if (inputId) inputId.readOnly = false;

            formPedido.reset();
            if (seccionPedido) seccionPedido.style.display = 'none';

            renderizarPedidos();
        });
    }

    // --- CONTROL DE VISIBILIDAD DE INTERFAZ ---
    if (btnMostrarForm && seccionPedido) {
        btnMostrarForm.addEventListener('click', () => {
            // Al ser un pedido totalmente nuevo, nos aseguramos que el ID se pueda escribir
            if (inputId) inputId.readOnly = false;
            seccionPedido.style.display = seccionPedido.style.display === 'none' ? 'block' : 'none';
        });
    }

    if (btnCancelar && seccionPedido) {
        btnCancelar.addEventListener('click', () => {
            if (inputId) inputId.readOnly = false; // Desbloquear ID al cancelar
            seccionPedido.style.display = 'none';
            if (formPedido) formPedido.reset();
        });
    }

    // Ejecución inicial automática al cargar la página
    renderizarPedidos();
});