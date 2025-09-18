import portada from "../img/portada.webp"
import portada2 from "../img/portada2.jpeg"
import portada3 from "../img/portada3.jpeg"
import "../App.css"

const Portada = () => {
  return (
    
    <div id="carouselExampleCaptions" className="carousel slide" data-bs-ride="carousel">
    <div className="carousel-indicators">
      <button type="button" data-bs-target="#carouselExampleCaptions" data-bs-slide-to="0" className="active" aria-current="true" aria-label="Slide 1"></button>
      <button type="button" data-bs-target="#carouselExampleCaptions" data-bs-slide-to="1" aria-label="Slide 2"></button>
      <button type="button" data-bs-target="#carouselExampleCaptions" data-bs-slide-to="2" aria-label="Slide 3"></button>
    </div>
    <div className="carousel-inner">
      <div className="carousel-item active">
        <img src={portada} className="d-block w-100" alt="..." />
        <div className="carousel-caption d-none d-md-block">
          <h3 className="titulo">Descuentos del 50% </h3>
          <p className="texto">Recibe hasta el 50% de descuento por tu primera compra.</p>
        </div>
      </div>
      <div className="carousel-item">
        <img src={portada2}  className="d-block w-100" alt="..." />
        <div className="carousel-caption d-none d-md-block">
          <h3 className="titulo">Ofertas En Fechas Especiales</h3>
          <p className="texto">En Nuestras Fechas Especiales Recibe Descuentos Unicos .</p>
        </div>
      </div>
      <div className="carousel-item">
        <img src={portada3}  className="d-block w-100" alt="..." />
        <div className="carousel-caption d-none d-md-block">
        </div>
      </div>
    </div>
    <button className="carousel-control-prev" type="button" data-bs-target="#carouselExampleCaptions" data-bs-slide="prev">
      <span className="carousel-control-prev-icon" aria-hidden="true"></span>
      <span className="visually-hidden">Previous</span>
    </button>
    <button className="carousel-control-next" type="button" data-bs-target="#carouselExampleCaptions" data-bs-slide="next">
      <span className="carousel-control-next-icon" aria-hidden="true"></span>
      <span className="visually-hidden">Next</span>
    </button>
  </div>
  
  )
}

export default Portada
