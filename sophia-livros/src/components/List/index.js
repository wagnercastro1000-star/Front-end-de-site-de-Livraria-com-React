import { ListaDeOpcoesStyle } from "../../style/style"
import { ItensListaDeOpcoesStyle } from "../../style/style"

import { Link } from "react-router-dom"

function ListaDeOpcoes() {
    return (
        <ListaDeOpcoesStyle>
            <ItensListaDeOpcoesStyle><Link to="/">Home</Link></ItensListaDeOpcoesStyle>
            <ItensListaDeOpcoesStyle><Link to="/estante">Estante</Link></ItensListaDeOpcoesStyle>
            <ItensListaDeOpcoesStyle><Link to="/contato">Contato</Link></ItensListaDeOpcoesStyle>
            <ItensListaDeOpcoesStyle><Link to="/historia">Nossa História</Link></ItensListaDeOpcoesStyle>

        </ListaDeOpcoesStyle>
    )
}

export default ListaDeOpcoes