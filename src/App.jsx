import { Routes, Route } from 'react-router-dom'
import Header from './Components/Header'
import Navbar from './Components/Navbar'
import Footer from './components/Footer'
import Home from './Pages/Home'
import Nosotros from './pages/Nosotros'
import Programas from './pages/Programas'
import Admisiones from './pages/Admisiones'
import Contacto from './pages/Contacto'

const App = () => {
  return (
    <>
      <Header />
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/nosotros" element={<Nosotros />} />
        <Route path="/programas" element={<Programas />} />
        <Route path="/admisiones" element={<Admisiones />} />
        <Route path="/contacto" element={<Contacto />} />
      </Routes>
      <Footer />
    </>
  )
}

export default App