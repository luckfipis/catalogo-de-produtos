import React, { useState, useEffect } from 'react'
import ProdutoCard from '../components/ProdutoCard'
import FormularioProduto from '../components/FormularioProduto'
import Loading from '../components/Loading'
import { produtosMock } from '../assets/mockData'
import './Catalogo.css'

function Catalogo({ onProdutosChange }) {
  const [produtos, setProdutos] = useState([])
  const [carregando, setCarregando] = useState(true)
  const [busca, setBusca] = useState('')
  const [mostrarFormulario, setMostrarFormulario] = useState(false)

  // Simula busca de API com useEffect + setTimeout
  useEffect(() => {
    setCarregando(true)
    const timer = setTimeout(() => {
      setProdutos(produtosMock)
      setCarregando(false)
    }, 1800)
    return () => clearTimeout(timer)
  }, [])

  // Atualiza contador no header sempre que a lista muda
  useEffect(() => {
    onProdutosChange(produtos.length)
  }, [produtos, onProdutosChange])

  function handleAdicionarProduto(novoProduto) {
    setProdutos(prev => [novoProduto, ...prev])
    setMostrarFormulario(false)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const produtosFiltrados = produtos.filter(p =>
    p.nome.toLowerCase().includes(busca.toLowerCase()) ||
    p.descricao.toLowerCase().includes(busca.toLowerCase()) ||
    (p.categoria || '').toLowerCase().includes(busca.toLowerCase())
  )

  return (
    <main className="catalogo">
      <div className="catalogo__container">

        {/* Hero */}
        <section className="catalogo__hero">
          <div className="catalogo__hero-text">
            <span className="catalogo__hero-label">Novidades da semana</span>
            <h2 className="catalogo__hero-title">
              Produtos<br />
              <em>selecionados</em>
            </h2>
            <p className="catalogo__hero-desc">
              Curadoria especial de itens artesanais e gourmet, direto de pequenos produtores.
            </p>
          </div>
          <div className="catalogo__hero-actions">
            <div className="catalogo__busca-wrapper">
              <svg className="catalogo__busca-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="11" cy="11" r="8"/><path d="M21 21l-4.35-4.35"/>
              </svg>
              <input
                type="text"
                className="catalogo__busca"
                placeholder="Buscar produtos..."
                value={busca}
                onChange={e => setBusca(e.target.value)}
              />
            </div>
            <button
              className="catalogo__btn-novo"
              onClick={() => setMostrarFormulario(prev => !prev)}
            >
              {mostrarFormulario ? '✕ Cancelar' : '+ Novo Produto'}
            </button>
          </div>
        </section>

        {/* Formulário */}
        {mostrarFormulario && (
          <div className="catalogo__form-wrapper">
            <FormularioProduto onAdicionarProduto={handleAdicionarProduto} />
          </div>
        )}

        {/* Grade de produtos */}
        {carregando ? (
          <Loading />
        ) : produtosFiltrados.length === 0 ? (
          <div className="catalogo__vazio">
            <span>🔍</span>
            <p>Nenhum produto encontrado para "<strong>{busca}</strong>"</p>
            <button onClick={() => setBusca('')}>Limpar busca</button>
          </div>
        ) : (
          <>
            <p className="catalogo__contagem">
              {produtosFiltrados.length} produto{produtosFiltrados.length !== 1 ? 's' : ''} encontrado{produtosFiltrados.length !== 1 ? 's' : ''}
            </p>
            <div className="catalogo__grid">
              {produtosFiltrados.map(produto => (
                <ProdutoCard
                  key={produto.id}
                  nome={produto.nome}
                  preco={produto.preco}
                  imagem={produto.imagem}
                  descricao={produto.descricao}
                  categoria={produto.categoria}
                />
              ))}
            </div>
          </>
        )}
      </div>
    </main>
  )
}

export default Catalogo
