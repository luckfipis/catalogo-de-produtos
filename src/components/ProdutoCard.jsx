import React, { useState } from 'react'
import './ProdutoCard.css'

function ProdutoCard({ nome, preco, imagem, descricao, categoria }) {
  const [imgError, setImgError] = useState(false)

  const precoFormatado = new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL'
  }).format(preco)

  return (
    <div className="produto-card">
      <div className="produto-card__image-wrapper">
        {!imgError ? (
          <img
            src={imagem}
            alt={nome}
            className="produto-card__image"
            onError={() => setImgError(true)}
          />
        ) : (
          <div className="produto-card__image-placeholder">
            <span>📦</span>
          </div>
        )}
        {categoria && (
          <span className="produto-card__badge">{categoria}</span>
        )}
      </div>

      <div className="produto-card__body">
        <h3 className="produto-card__nome">{nome}</h3>
        <p className="produto-card__descricao">{descricao}</p>
        <div className="produto-card__footer">
          <span className="produto-card__preco">{precoFormatado}</span>
          <button className="produto-card__btn">
            Adicionar
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <path d="M12 5v14M5 12h14"/>
            </svg>
          </button>
        </div>
      </div>
    </div>
  )
}

export default ProdutoCard
