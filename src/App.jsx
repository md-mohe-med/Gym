import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Home from "./Pages/Home"
import TrainerType from "./Pages/Home/1-first-scroll/Trainer-type"
import Index from "./Pages/Home/2-second-scroll"
import Footer from "./Pages/Home/Last-section"
import About from "./Pages/Home/About"
import FooterComponent from "./Pages/Home/Footer/footer"
import Register from "./Pages/Auth/Register"
import AdminDashboard from "./Pages/Admin/AdminDashboard"

function App ()
{
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={
          <>
            <Home/>
            <TrainerType/>
            <Index/>
            <Footer/>
            <About/>
            <FooterComponent/>
          </>
        } />
        <Route path="/register" element={<Register />} />
        <Route path="/admin" element={<AdminDashboard />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App