import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "../pages/Home";
import Estante from "../pages/Minha-estante";
import Contato from "../pages/Contato";
import Historia from "../pages/Historia";


function Rotas() {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/Estante" element={<Estante />} />
                <Route path="/Contato" element={<Contato />} />
                <Route path="/Historia" element={<Historia />} />


            </Routes>
        </BrowserRouter>
    );
}

export default Rotas;
