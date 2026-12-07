//import React from 'react'
import primaria from '../assets/images/primaria.jpg'
import secundaria from '../assets/images/secundaria.jpg'
import media from '../assets/images/media.jpg'
 import './programas.css'

const Programas = () => {
  return (
    <main className='main programas'>
        <h2>Nuestros programas</h2>

        <div className='tarjetas'>
            <article className='tarjeta'>
              <div className='tarjeta-foto primaria'>
                <img src={primaria} alt="primaria en CH" />
    
                </div>
                 <h3>Primaria</h3>
                <p>Grados 1.° a 5.°. Lectura, matemáticas y exploración del entorno.</p>
            </article>

              <article className='tarjeta'>
                <div className='tarjeta-foto secundaria'>
                <img src={secundaria} alt="programa de secundaria" />
                </div>
                <h3>Secundaria</h3>
                <p>Grados 6.° a 9.°. Ciencias, inglés y pensamiento computacional.</p>
            </article>

              <article className='tarjeta'>
                 <div className='tarjeta-foto media'>
                <img src={media} alt="programa de media técnica SENA" />
                </div>
                <h3>Media técnica</h3>
                <p>Grados 10.° y 11.°. con enfásis en el desarrollo de software en articulación con el SENA.</p>
            </article>
        </div>
    </main>
  )
}

export default Programas
