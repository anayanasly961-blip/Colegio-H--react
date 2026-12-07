import admisiones from '../assets/images/admisiones.jpg'
import './Admisiones.css'

const Admisiones = () => {
  return (
    <main className="main admisiones">
      <section className='pasos'>
        <img src={admisiones} alt='admisones en CH' />
       
      <div>
      <h2>Proceso de admisión 2027</h2>
      <ol>
        <li>Diligencia el formulario de preinscripción.</li>
        <li>Entrega los documentos en secretaría.</li>
        <li>Asiste a la entrevista con el estudiante y el acudiente.</li>
        <li>Recibe la respuesta y formaliza la matrícula.</li>
      </ol>
      </div>
       </section>
       
      <h2>Documentos requeridos</h2>
      <table>
        <thead>
          <tr>
            <th>Documento</th>
            <th>Observación</th>
            </tr>
        </thead>

        <tbody>
          <tr>
            <td>Registro civil o tarjeta de identidad</td>
            <td>Copia legible</td>
            </tr>

          <tr>
            <td>Certificado de notas</td>
            <td>Último año cursado</td>
            </tr>

          <tr>
            <td>Paz y salvo</td>
            <td>Del colegio anterior</td>
            </tr>

          <tr>
            <td>Fotos 3x4</td>
            <td>Fondo blanco, 2 unidades</td>
            </tr>

        </tbody>
      </table>
    </main>
  )
}

export default Admisiones