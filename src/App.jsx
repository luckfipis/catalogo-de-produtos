import React, { useState } from 'react'
import Header from './components/Header'
import Catalogo from './pages/Catalogo'

function App() {
  const [totalProdutos, setTotalProdutos] = useState(0)

  return (
    <>
      <Header totalProdutos={totalProdutos} />
      <Catalogo onProdutosChange={setTotalProdutos} />
    </>
  )
}

export default App
