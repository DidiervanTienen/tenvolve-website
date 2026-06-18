import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Home from './pages/Home'
import Diensten from './pages/Diensten'
import OverTenvolve from './pages/OverTenvolve'
import Contact from './pages/Contact'

export default function App() {
  return (
    <Router>
      <div className="min-h-screen bg-[#0a0f1e] text-white" style={{ overflowX: 'clip' }}>
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/diensten" element={<Diensten />} />
          <Route path="/over-tenvolve" element={<OverTenvolve />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
        <Footer />
      </div>
    </Router>
  )
}
