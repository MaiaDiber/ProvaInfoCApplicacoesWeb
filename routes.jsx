import { BrowserRouter, Routes, Route } from "react-router";
import Inicio  from "./pages/Inicio.jsx";
import Dividir from "./pages/Dividir.jsx";
import Multiplicar from "./pages/Multiplicar.jsx";

export default function Navegação (){
    return (
        <BrowserRouter>
        <Routes>
            <Route path="/" element={<Inicio/>}/>
            <Route path="/Div" element={<Dividir/>}/>
            <Route path="/Mult" element={<Multiplicar/>}/>
        </Routes>
        </BrowserRouter>
    )
}