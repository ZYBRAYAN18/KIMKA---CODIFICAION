import { Link } from 'react-router-dom';
function ReporteDePedidos() {

  return (
    <>

    <nav class="top-nav"><Link to="index.html">VOLVER MENÚ</Link></nav>

    <header class="main-header">
        <div class="header-container">
            <div class="logo-principal-cell">
                <div class="logo-principal">
                    <div class="logo-circle"><img src="../img/logo kimuka.png" alt="Logo"></img></div>
                    <h1>Kimuka - Reporte De Pedidos</h1>
                </div>
            </div>
            <div class="header-actions-cell">
                <button class="btn-login"><Link to="/">Administrador</Link></button>
                <button class="btn-login"><Link to="/cierre-admin">Cerrar Sesión</Link></button>
            </div>
        </div>
    </header>

    <main class="content-wrapper">
        <div class="img-principal">
            <img src="../img/panelDeReportes kk  .png" alt="Análisis Operativo"></img>
        </div>

        <div class="toolbar">
            <h2 class="table-title">Reporte de pedidos / Materiales</h2>
        </div>

        <section class="panel-gestion">
            <div class="filters-grid">
                <div class="filter-cell">
                    <label for="filtro-mes">Mes de Análisis</label>
                    <select id="filtro-mes" class="filter-select">
                        <option value="todos">Seleccionar mes</option>
                        <option value="01">Enero</option>
                        <option value="02">Febrero</option>
                        <option value="03">Marzo</option>
                    </select>
                </div>
                <div class="filter-cell">
                    <label for="filtro-material">Material Solicitado</label>
                    <select id="filtro-material" class="filter-select">
                        <option value="todos">Seleccionar material</option>
                        <option value="Seda">Seda</option>
                        <option value="Algodón">Algodón</option>
                        <option value="Lino">Lino</option>
                    </select>
                </div>
                <div class="filter-cell">
                    <label for="filtro-estado-reporte">Filtrado por Estado</label>
                    <select id="filtro-estado-reporte" class="filter-select">
                        <option value="todos">Filtrar Estado</option>
                        <option value="✔">Entregados</option>
                        <option value="✖">Cancelados</option>
                        <option value="..">En proceso</option>
                    </select>
                </div>
            </div>
        </section>

        <section class="panel-gestion">
            <div class="stats-container">
                <div class="stats-cell-left">
                    <div class="chart-box">
                        <canvas id="graficoPedidos"></canvas>
                    </div>
                </div>
                <div class="stats-cell-right">
                    <div class="highlight-info">
                        <h4>Top Comprador</h4>
                        <p id="mejor-cliente">Esperando filtro...</p>
                        <small id="detalle-material" class="display-block margin-t-10 text-muted"></small>
                    </div>
                </div>
            </div>
        </section>
    </main>
    
    </>
  )
}
export default ReporteDePedidos