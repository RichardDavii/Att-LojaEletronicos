import { useState } from 'react';
import Header from './Components/Header';
import Catalogo from './Components/pages/Catalogo';
import BuscaProdutos from './Components/pages/BuscaProdutos';
import InfoProduto from './Components/pages/InfoProduto';


function App() {


  const [aba, setAba] = useState<number>(1);

  const retornarAba = () => {

    switch (aba) {
      case 1:
        return <Catalogo />
      case 2:
        return <BuscaProdutos setAba={setAba} />
      case 4:
        return <InfoProduto />
    }

  }

  return (
    <>
      <Header setAba={setAba} />
      {retornarAba()}
    </>
  )
}

export default App
