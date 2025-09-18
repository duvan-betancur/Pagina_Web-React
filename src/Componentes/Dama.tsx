import { Link } from "react-router-dom"
import bluzaZurcido from "../img/bluzaZurcido.webp"
import chaquetaBiker from "../img/chaquetaBiker.webp"
import camisaTejidaCrudo from "../img/camisaTejidaCrudo.webp"
import vestidoMangaCortaNegro from "../img/vestidoLargoMangaCortaNegro.webp"
import "../App.css"




const Dama = () => {


  return (
    <>
         <h2 className="titulo">Dama</h2>
      <div className="card-group1">
        <div className="card">
          <img id="card-img" src={bluzaZurcido} className="card-img-top" alt="..." />
          <div className="card-body">
            <p className="card-text">Enterizo Mujer - SportFitness.</p>
            <h5 className="card-title">$ 121. 500</h5>
          </div>
        </div>
        <div className="card">
          <img id="card-img" src={chaquetaBiker} className="card-img-top" alt="..." />
          <div className="card-body">
            <p className="card-text">Vestido Loft Para Mujer Xs Rojo Negro Floral Cambio Manga Larga Cuello.</p>
            <h5 className="card-title">$ 64. 413</h5>
          </div>
        </div>
        <div className="card">
          <img id="card-img" src={camisaTejidaCrudo} className="card-img-top" alt="..." />
          <div className="card-body">
            <p className="card-text">Camisa Tejida Crudo S.</p>
            <h5 className="card-title">$ 169. 900</h5>
          </div>
        </div>
        <div className="card">
          <img id="card-img" src={vestidoMangaCortaNegro} className="card-img-top" alt="..." />
          <div className="card-body">
            <p className="card-text">Vestido Largo Manga Corta Negro.</p>
            <h5 className="card-title">$ 139. 950</h5>
          </div>
        </div>
      </div>
       
         
          <button className="boton1"><Link to="/damas">Ver Mas</Link></button>
          
    </>
  )
}

export default Dama
