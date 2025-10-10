import './Card.css';
import { useState } from 'react';

function Card({img, titulo, autor, precio}) {

    const [count, setCount] = useState(0);

    return (
        <div className="card">
            <div className="imagen">
                <img src={img} alt={titulo} />
            </div>
            <label className="titulo">{titulo}</label>
            <br />
            <label className="autor">{autor}</label>
            <br />
            <label className="precio">${precio}</label>
            <br />
            <div className="control">
                <button
                    className="menos"
                    onClick={() => setCount(count > 0 ? count - 1 : 0)}
                    disabled={count === 0}
                >
                    -
                </button>
                <span className="num">{count}</span>
                <button 
                    className="mas" 
                    onClick={() => setCount(count < 10 ? count + 1 : 10)}>+</button>
                <button className="agregar">Agregar</button>
            </div>
        </div>
    );
}

export default Card;