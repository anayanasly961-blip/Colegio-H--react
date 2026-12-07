//import React from 'react'
import { Link } from 'react-router-dom'
import colegio from '../assets/images/colegio.jpg'
import './Home.css'

const Home = () => {
  return (
    <main className='main home'>
        <section className='historia'>
            <img src={colegio} alt="historia del CH" />
             <div className='histo-texto'>
                <h2>Bienvenidos al Colegio Horizonte</h2>
                <p>Más de 25 años formando niños y jóvenes con valores, ciencia y tecnología</p>
                <Link to="/admisiones" className='boton'>Inscribete ahora</Link>
      
             </div>
        </section>

        <h2>¿Por qué elegirnos?</h2>
        <div className='motivos'>
            <article>
                <h3>Docentes calificados</h3>
                <p>Profesores con formación de posgrado y actualización constante.</p>
            </article>

             <article>
                <h3>Laboratorios modernos</h3>
                <p>Salas de sistemas, robótica y ciencias naturales.</p>
            </article>

             <article>
                <h3>Formación integral</h3>
                <p>Arte, deporte y convivencia como parte del día a día.</p>
            </article>
        </div>
    </main>
   
  )
}

export default Home
