import historia from '../assets/images/historia.jpg'
import './Nosotros.css'

const Nosotros = () => {
  return (
    <main className="main nosotros">
      <section className="historia">
        <img src={historia} alt="Nuestra historia del Colegio Horizonte" />
        <div>
          <h2>Quiénes somos</h2>
          <p>El Colegio Horizonte nació en 2001 como una apuesta de la comunidad por una educación de calidad en el Cauca.</p>
        </div>
      </section>

      <div className="bloques">
        <article>
          <h3>Misión</h3>
          <p>Formar personas íntegras, críticas y competentes que aporten al desarrollo de su región.</p>
        </article>

        <article>
          <h3>Visión</h3>
          <p>En 2030 ser reconocidos como el colegio líder en innovación educativa del suroccidente colombiano.</p>
        </article>

        <article>
          <h3>Valores</h3>
          <ul>
            <li>Respeto</li>
            <li>Responsabilidad</li>
            <li>Solidaridad</li>
          </ul>
        </article>
      </div>
    </main>
  )
}

export default Nosotros