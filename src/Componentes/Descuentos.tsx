import descuentos from "../img/descuentos.webp"

const Descuentos = () => {
  return (
    <>
   <div className="descuento">
   <div id="descuento" className="card mb-3">
  <div className="row g-0">
    <div className="col-md-4">
      <img id="descuento" src={descuentos} className="img-fluid rounded-start"  alt="..." />
    </div>
    <div className="col-md-8">
      <div className="card-body">
        <h5 className="card-title">Descuentos Del 50%</h5>
        <p className="card-text">Aprovecha Los Dias De Descuentos Que Estaremos Avisando Por Nuestra Pagina Web.</p>
      </div>
    </div>
  </div>
</div>
   </div>
    </>
  )
}

export default Descuentos