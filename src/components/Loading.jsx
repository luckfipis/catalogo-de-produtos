import React from 'react'
import './Loading.css'

function Loading() {
  return (
    <div className="loading">
      <div className="loading__spinner">
        <div className="loading__ring"></div>
        <div className="loading__ring"></div>
        <div className="loading__ring"></div>
      </div>
      <p className="loading__text">Carregando produtos...</p>
    </div>
  )
}

export default Loading
