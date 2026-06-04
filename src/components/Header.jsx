import React from 'react'
import './Header.css'

function Header({ totalProdutos }) {
  return (
    <header className="header">
      <div className="header__inner">
        <div className="header__logo">
          <span className="header__logo-icon">☕</span>
          <div>
            <h1 className="header__title">Mercado Artesanal</h1>
            <p className="header__tagline">Produtos selecionados com carinho</p>
          </div>
        </div>
        <div className="header__count">
          <span className="header__count-number">{totalProdutos}</span>
          <span className="header__count-label">produtos</span>
        </div>
      </div>
    </header>
  )
}

export default Header
