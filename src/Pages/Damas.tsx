import enterizo from "../img/enterizo.webp"
import vestidoLoft from "../img/vestidoLoft.webp"
import vestidoSpiral from "../img/vestidoSpiral.webp"
import vestidoJade from "../img/vestidoJade.webp"
import ambarVestido from "../img/ambarVestido.webp"
import vestidoCartagena from "../img/VestidoCartagena.webp"
import ambaRobin from "../img/AmbarVestidoRobin.webp"
import vestidoBordado from "../img/vestidoBordado.webp";

import "../App.css"



const Damas = () => {
  return (
    <>
      <h2 className="titulo">Damas</h2>
      <div className="card-group">
        <div className="card">
          <img  src={enterizo} className="card-img-top" alt="..." />
          <div className="card-body">
            <p className="card-text">Enterizo Mujer - SportFitness.</p>
            <h5 className="card-title">$ 121. 500</h5>
          </div>
        </div>
        <div className="card">
          <img src={vestidoLoft} className="card-img-top" alt="..." />
          <div className="card-body">
            <p className="card-text">Vestido Loft Para Mujer Xs Rojo Negro Floral Cambio Manga Larga Cuello.</p>
            <h5 className="card-title">$ 64. 413</h5>
          </div>
        </div>
        <div className="card">
          <img src={vestidoSpiral} className="card-img-top" alt="..." />
          <div className="card-body">
            <p className="card-text">Vestido Spiral Para Mujer - Comoda Y Juvenil.</p>
            <h5 className="card-title">$ 119. 900</h5>
            
          </div>
        </div>
        <div className="card">
          <img src={vestidoJade} className="card-img-top" alt="..." />
          <div className="card-body">
            <p className="card-text">Vestido Jade Para Mujer Beige / M.</p>
            <h5 className="card-title">$ 149. 900</h5>
            
          </div>
        </div>
      </div>
      <div className="card-group">
        <div className="card">
          <img  src={ambarVestido} className="card-img-top" alt="..." />
          <div className="card-body">
            <p className="card-text">Ambar Vestido Melina.</p>
            <h5 className="card-title">$ 200. 000</h5>
          </div>
        </div>
        <div className="card">
          <img src={vestidoCartagena} className="card-img-top" alt="..." />
          <div className="card-body">
            <p className="card-text">Vestido Cartagena Verde / 10.</p>
            <h5 className="card-title">$ 299. 900</h5>
          </div>
        </div>
        <div className="card">
          <img src={ambaRobin} className="card-img-top" alt="..." />
          <div className="card-body">
            <p className="card-text">Ambas Vestido Robin.</p>
            <h5 className="card-title">$ 250. 000</h5>
            
          </div>
        </div>
        <div className="card">
          <img src={vestidoBordado} className="card-img-top" alt="..." />
          <div className="card-body">
            <p className="card-text">Vestido Con Bordado.</p>
            <h5 className="card-title">$ 249. 900</h5>
            
          </div>
        </div>
      </div>
          
      
    </>
  )
}

export default Damas
