import { useState } from "react";
import "../App.css"
import Swal from "sweetalert2";




const Contacto = () => { 

  
  const boton = () => {
    if (!nombre || !apellido || !correo || !telefono) {
      Swal.fire({
        title: "Error",
        text: "Por favor completa todos los campos",
        icon: "error",
      });
      return;;
    }else{  
      Swal.fire({
        title: "Drag me!",
        icon: "success",
        draggable: true
      });
    }
  }
    const [nombre, setNombre] = useState("")
    const [apellido, setApellido] = useState("")
    const [correo, setCorreo] = useState("")
    const [telefono, setTelefono] = useState("")
  

  return (
    <>
      <div className="contacto">
        <h2>Contacto</h2>
        <div>
          <input type="text"
            onChange={(e) => {
              setNombre(e.target.value)
            }}
            placeholder="Ingresa tu nombre" /> <br />
          <input type="text"
            onChange={(e) => {
              setApellido(e.target.value)
            }}
            placeholder="Ingresa tu apellido" /> <br />
          <input type="email"
            onChange={(e) => {
              setCorreo(e.target.value)
            }}
            placeholder="Correo electronico" /> <br />
          <input type="number"
            onChange={(e) => {
              setTelefono(e.target.value)
            }}
            placeholder="Ingrese tu telefono" /> <br />
          <button className="boton" onClick={boton}>Enviar</button>

        </div>
      </div>

    </>
  )
}

export default Contacto
