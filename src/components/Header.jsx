import './Header.css'
import logo from '../assets/images/logo.png'

const Header = () => {
  return (
    <header className="header">
      <img src={logo} alt="Logo del Colegio Horizonte" />
      <div>
        <h1>Colegio Horizonte</h1>
        <p>Educamos para transformar el futuro</p>
      </div>
    </header>
  )
}

export default Header