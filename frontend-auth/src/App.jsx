import { BrowserRouter as BrowserRoutes, Routes, Route } from "react-router-dom"
import Navbar from "./components/Navbar"
import Home from "./pages/Home"
import Adm from "./pages/Adm"
import Contatos from "./pages/Contatos"

function App() {
  return (
    <BrowserRoutes>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/adm" element={<Adm />} />
        <Route path="/contatos" element={<Contatos />} />
      </Routes>
    </BrowserRoutes>
  )
}

export default App