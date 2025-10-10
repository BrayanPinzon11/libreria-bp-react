import './Aside.css';

function Aside() {
    return (
        <aside className="sidebar">
        <h2>Filtros</h2>
        <ul>
          <li><button>Todos</button></li>
          <li><button>Novela</button></li>
          <li><button>Ciencia</button></li>
          <li><button>Historia</button></li>
          <li><button>Tecnología</button></li>
        </ul>
        <h2>Productos</h2>
        <section id="productos">
          <div className="producto" id="producto">
            <h3>Cantidad</h3>
          </div>
          <div id="cantidad">
            <button id="borrar">Borrar</button>
            <button id="ver">Ver carrito</button>
          </div>
        </section>
      </aside>
    );
}

export default Aside;