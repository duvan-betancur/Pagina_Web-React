import { Link } from "react-router-dom"
import camisetaPolo from "../img/camisa-polo.webp"
import pantalonJogger from "../img/pantalon-jogger.webp"
import buzoHombre from "../img/buzo-hombre.webp"
import camisaHombreNegra from "../img/camisaHombreNegra.webp"


import "../App.css"

const Hombres = () => {
    return (
        <>
            <h2 className="titulo">Caballero</h2>
            <div className="card-group1">
                <div className="card">
                    <img id="card-img" src={camisetaPolo} className="card-img-top" alt="..." />
                    <div className="card-body">
                        <p className="card-text">Enterizo Mujer - SportFitness.</p>
                        <h5 className="card-title">$ 121. 500</h5>
                    </div>
                </div>
                <div className="card">
                    <img id="card-img" src={pantalonJogger} className="card-img-top" alt="..." />
                    <div className="card-body">
                        <p className="card-text">Vestido Loft Para Mujer Xs Rojo Negro Floral Cambio Manga Larga Cuello.</p>
                        <h5 className="card-title">$ 64. 413</h5>
                    </div>
                </div>
                <div className="card">
                    <img id="card-img" src={buzoHombre} className="card-img-top" alt="..." />
                    <div className="card-body">
                        <p className="card-text">Camisa Tejida Crudo S.</p>
                        <h5 className="card-title">$ 169. 900</h5>
                    </div>
                </div>
                <div className="card">
                    <img id="card-img" src={camisaHombreNegra} className="card-img-top" alt="..." />
                    <div className="card-body">
                        <p className="card-text">Camisa Hombre Negro MP.</p>
                        <h5 className="card-title">$ 56. 700</h5>
                    </div>
                </div>
                </div>
           
          
          <button className="boton1"><Link  to="/caballeros">Ver Mas</Link></button>

        </>
    )
}

export default Hombres
