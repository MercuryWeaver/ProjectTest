import { BrowserRouter, Routes, Route, Link } from 'react-router-dom'
import './App.css'
import SDhome from './Pages/Student/Home'
import Thome from './Pages/Teacher/Home'
import Login from './Pages/Login'


function App() {
  return (
    <div className="font-poppins">
      <BrowserRouter>
        <Routes>
            <Route path="/Home-Siswa" element={<SDhome />} />
            <Route path="/Home-Teacher" element={<Thome />} />
            <Route path="/Login" element={<Login />} />
        </Routes>
      </BrowserRouter>  
    </div>

  )
}

export default App
