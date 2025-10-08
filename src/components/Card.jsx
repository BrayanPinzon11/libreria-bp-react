import './Card.css';

function Card(props) {
    return (
        <div className="card">
            <div class="imagen">
                <img src={props.img} alt={props.titulo} />
            </div>
            <label className="titulo">{props.titulo}</label>
            <br />
            <label class="autor">{props.autor}</label>
            <br />
            <label class="precio">${props.precio}</label>
            <br />
            <div class="control">
                <button class="menos">-</button>
                <span class="num">1</span>
                <button class="mas">+</button>
                <button class="agregar">Agregar</button>
            </div>
        </div>
    );
}

export default Card;