import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Navbar } from "./components/Navbar";
import { Accueil } from "./components/Accueil";
import { Apropos } from "./components/Apropos";
import { Contact } from "./components/Contact";

function App() {

  return (
  <>
  <BrowserRouter>

  <Navbar/>

  <Routes>
    <Route path="/" element={<Accueil/>} />
    <Route path="/Apropos" element={<Apropos/>} />
    <Route path="/Contact" element={<Contact/>}/>

  </Routes>
  
  </BrowserRouter>
  
  </>
  )
}

export default App
