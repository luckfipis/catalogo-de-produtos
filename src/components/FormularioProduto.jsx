import React, { useState } from 'react'
import './FormularioProduto.css'

const estadoInicial = {
  nome: '',
  preco: '',
  imagem: '',
  descricao: '',
  categoria: ''
}

function FormularioProduto({ onAdicionarProduto }) {
  const [form, setForm] = useState(estadoInicial)
  const [erros, setErros] = useState({})
  const [sucesso, setSucesso] = useState(false)

  function handleChange(e) {
    const { name, value } = e.target
    setForm(prev => ({ ...prev, [name]: value }))
    if (erros[name]) {
      setErros(prev => ({ ...prev, [name]: '' }))
    }
  }

  function validar() {
    const novosErros = {}
    if (!form.nome.trim()) novosErros.nome = 'Nome é obrigatório'
    if (!form.preco || isNaN(Number(form.preco)) || Number(form.preco) <= 0) {
      novosErros.preco = 'Informe um preço válido'
    }
    if (!form.descricao.trim()) novosErros.descricao = 'Descrição é obrigatória'
    return novosErros
  }

  function handleSubmit(e) {
    e.preventDefault()
    const novosErros = validar()
    if (Object.keys(novosErros).length > 0) {
      setErros(novosErros)
      return
    }

    const novoProduto = {
      id: Date.now(),
      nome: form.nome.trim(),
      preco: parseFloat(form.preco),
      imagem: form.imagem.trim() || '',
      descricao: form.descricao.trim(),
      categoria: form.categoria.trim() || 'Geral'
    }

    onAdicionarProduto(novoProduto)
    setForm(estadoInicial)
    setErros({})
    setSucesso(true)
    setTimeout(() => setSucesso(false), 3000)
  }

  return (
    <section className="formulario-section">
      <div className="formulario-header">
        <h2 className="formulario-titulo">Cadastrar Produto</h2>
        <p className="formulario-subtitulo">Adicione um novo item ao catálogo</p>
      </div>

      {sucesso && (
        <div className="formulario-sucesso">
          ✅ Produto adicionado com sucesso!
        </div>
      )}

      <form className="formulario" onSubmit={handleSubmit} noValidate>
        <div className="formulario__row">
          <div className={`formulario__grupo ${erros.nome ? 'erro' : ''}`}>
            <label htmlFor="nome">Nome do Produto *</label>
            <input
              id="nome"
              name="nome"
              type="text"
              value={form.nome}
              onChange={handleChange}
              placeholder="Ex: Café Arábica Premium"
            />
            {erros.nome && <span className="formulario__erro">{erros.nome}</span>}
          </div>

          <div className={`formulario__grupo ${erros.preco ? 'erro' : ''}`}>
            <label htmlFor="preco">Preço (R$) *</label>
            <input
              id="preco"
              name="preco"
              type="number"
              value={form.preco}
              onChange={handleChange}
              placeholder="0,00"
              min="0"
              step="0.01"
            />
            {erros.preco && <span className="formulario__erro">{erros.preco}</span>}
          </div>
        </div>

        <div className="formulario__row">
          <div className="formulario__grupo">
            <label htmlFor="categoria">Categoria</label>
            <input
              id="categoria"
              name="categoria"
              type="text"
              value={form.categoria}
              onChange={handleChange}
              placeholder="Ex: Gourmet, Naturais..."
            />
          </div>

          <div className="formulario__grupo">
            <label htmlFor="imagem">URL da Imagem</label>
            <input
              id="imagem"
              name="imagem"
              type="url"
              value={form.imagem}
              onChange={handleChange}
              placeholder="https://..."
            />
          </div>
        </div>

        <div className={`formulario__grupo ${erros.descricao ? 'erro' : ''}`}>
          <label htmlFor="descricao">Descrição *</label>
          <textarea
            id="descricao"
            name="descricao"
            value={form.descricao}
            onChange={handleChange}
            placeholder="Descreva as características, sabor, origem..."
            rows={4}
          />
          {erros.descricao && <span className="formulario__erro">{erros.descricao}</span>}
        </div>

        <button type="submit" className="formulario__submit">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
            <path d="M12 5v14M5 12h14"/>
          </svg>
          Adicionar ao Catálogo
        </button>
      </form>
    </section>
  )
}

export default FormularioProduto
