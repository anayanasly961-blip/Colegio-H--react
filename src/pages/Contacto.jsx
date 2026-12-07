//import React from 'react'
import contactanos from '../assets/images/contactanos.jpg'
import './contacto.css'
const contacto = () => {
  return (
    <main className="main contacto">
<section>
    <h2>Contáctanos</h2>
    <img src={contactanos} alt="contáctanos del colegio H" />
    <p>Escríbenos y te responderemos en menos de 24 horas hábiles</p>
</section>
    <form>
      <label htmlFor='nombre'>Nombre completo</label>
      <input type='text' id='nombre'/>

       <label htmlFor='correo'>Correo electrónico</label>
      <input type='email' id='correo'/>

       <label htmlFor='nombre'>Asunto</label>
      <select id='asunto'>
        <option>Información general</option>
      </select>

       <label htmlFor='mensaje'>Mensaje</label>
      <textarea id='mensaje' rows="5" />

      <button type='Submit' className='boton'>Enviar</button>
    </form>
    </main>
  )
}

export default contacto
