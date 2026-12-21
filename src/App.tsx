import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import Home from './pages/home/Home'
import HowItWorks from './pages/howItWorks/HowItWorks'
import Impact from './pages/Impact/Impact'

function App() {
    return (
      <BrowserRouter>
        <Routes>
            <Route path="/" element={<Navigate to="/explorar" replace />} />
            <Route path="/explorar" element={<Home />} />
            <Route path="/como-funciona" element={<HowItWorks />} />
            <Route path="/impacto" element={<Impact />} />
        </Routes>
      </BrowserRouter>
    )
}

export default App