import styled from "styled-components";

const HeaderStyle = styled.header`
  background-color: #FFFDD0;
  display: flex;
  font-size: calc(10px + 2vmin);
`

const HeaderImg = styled.img`
width: 250px;
height:210px;
margin-left: 0px;
`

const HeaderTitle = styled.h1`
color: black;
margin: auto;
font-size: 100px;
`

const ListaDeOpcoesStyle = styled.ul`
list-style: none;
font-size: 20px;
padding: 30px;
margin-top:20px;
`

const ItensListaDeOpcoesStyle = styled.li`
font-family: "Inter", sans-serif;
color: black;
font-size: 30px;
margin-top: 30px;
cursor: pointer;
&:hover { font-weight: bold;
}
`

const CorpoDoSite = styled.div`
  background-color: #dedede;
`;

const AppStyle = styled.div`
  margin: 0;
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', 'Oxygen',
    'Ubuntu', 'Cantarell', 'Fira Sans', 'Droid Sans', 'Helvetica Neue',
    sans-serif;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  `

export default HeaderStyle
export { HeaderImg }
export { HeaderTitle }
export {ListaDeOpcoesStyle}
export {ItensListaDeOpcoesStyle}
export {CorpoDoSite}
export {AppStyle}