import HeaderSophiaLivros from "../components/header/index.js"
import ListaDeOpcoes from "../components/List/index.js"
import HeaderStyle, { CorpoDoSite } from "../style/style.js"
import { HeaderTitle } from "../style/style.js";
import { AppStyle } from "../style/style.js";

function Home() {
  return (
    <AppStyle>
      <HeaderStyle>
        <HeaderSophiaLivros />
        <HeaderTitle>Sophia Livros</HeaderTitle>
      </HeaderStyle>
      <CorpoDoSite>
        <ListaDeOpcoes />
      </CorpoDoSite>
    </AppStyle>
  );
}

export default Home;
