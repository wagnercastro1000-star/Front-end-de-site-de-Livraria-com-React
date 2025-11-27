import HeaderSophiaLivros from "../components/header/index.js"
import ListaDeOpcoes from "../components/List/index.js"
import HeaderStyle, { CorpoDoSite } from "../style/style.js"
import { HeaderTitle } from "../style/style.js";
import { AppStyle } from "../style/style.js";

function Historia() {
  return (
    <AppStyle>
      <HeaderStyle>
        <HeaderSophiaLivros />
        <HeaderTitle>Nossa História</HeaderTitle>
      </HeaderStyle>
      <CorpoDoSite>
        <ListaDeOpcoes />
      </CorpoDoSite>
    </AppStyle>
  );
}

export default Historia;
