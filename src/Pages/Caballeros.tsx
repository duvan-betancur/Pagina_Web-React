import camisetaChavignon from "../img/camisetaChevignon.webp"
import bermudaRegular from "../img/bermudaRegular.webp"
import camisetaOversize from "../img/camisetaOversize.webp"
import camisetaRifle from "../img/camisetaRifle.webp"
import buzoMFC from "../img/busoMFC.webp"
import camisetaHRifle from "../img/camisetaHRifle.webp"
import camisetaAdulto from "../img/camisetaAdulto.webp"
import hombreCamisa from "../img/hombreCamiseta.webp"
import "../App.css"



const Caballeros = () => {
    return (
    <>
            <h2 className="titulo">Caballero</h2>
            <div className="card-group1">
                <div className="card">
                    <img src={camisetaChavignon} className="card-img-top1" alt="..." />
                    <div className="card-body">
                    <p className="card-text">{}.</p>
                    <h5 className="card-title">$ 79. 950</h5>
                    </div>
                </div>
                <div className="card">
                    <img src={bermudaRegular} className="card-img-top1" alt="..." />
                    <div className="card-body">
                        <p className="card-text">Bermuda Regular  Fit.</p>
                        <h5 className="card-title">$ 124. 990</h5>
                    </div>
                </div>
                <div className="card">
                    <img src={camisetaOversize} className="card-img-top1" alt="..." />
                    <div className="card-body">
                        <p className="card-text">Camiseta Oversize Texrurizada Para Hombre.</p>
                        <h5 className="card-title">$ 89. 990</h5>
                    </div>
                </div>
                <div className="card">
                    <img src={camisetaRifle} className="card-img-top1" alt="..." />
                    <div className="card-body">
                        <p className="card-text">Rifle Hombre Camiseta Talla Rifle .</p>
                        <h5 className="card-title">$ 69. 990</h5>
                    </div>
                </div>
            </div>
            <div className="card-group1">
                <div className="card">
                    <img src={buzoMFC} className="card-img-top1" alt="..." />
                    <div className="card-body">
                    <p className="card-text">{}.</p>
                    <h5 className="card-title">$ 79. 950</h5>
                    </div>
                </div>
                <div className="card">
                    <img src={camisetaHRifle} className="card-img-top1" alt="..." />
                    <div className="card-body">
                        <p className="card-text">Bermuda Regular  Fit.</p>
                        <h5 className="card-title">$ 124. 990</h5>
                    </div>
                </div>
                <div className="card">
                    <img src={camisetaAdulto} className="card-img-top1" alt="..." />
                    <div className="card-body">
                        <p className="card-text">Camiseta Oversize Texrurizada Para Hombre.</p>
                        <h5 className="card-title">$ 89. 990</h5>
                    </div>
                </div>
                <div className="card">
                    <img id="card-imagen" src={hombreCamisa} className="card-img-top1" alt="..." />
                    <div className="card-body">
                        <p className="card-text">Hombre Camisa Levis.</p>
                        <h5 className="card-title">$ 114. 900</h5>
                    </div>
                </div>
                </div>
     </>
    )
}

export default Caballeros
