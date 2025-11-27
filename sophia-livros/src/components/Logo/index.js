import estanteDeLivros from "../../assets/images/estanteDeLivros.jpg";
import { HeaderImg } from "../../style/style";

function Logo() {
    return (
        <div>
            <HeaderImg src={estanteDeLivros} alt="estante de livros" />
        </div>
    );
}

export default Logo;
