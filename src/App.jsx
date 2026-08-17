import React, { useState, useEffect } from 'react'
import { HashRouter as Router, Routes, Route, Link } from 'react-router-dom'

function App() {
  //Cadastro com hooks..
  const [tarefas, setTarefas] = useState(() => {
    const salvas = localStorage.getItem('tarefas');
    return salvas ? JSON.parse(salvas) : [];
  });
  const [texto, setTexto] = useState('');

  //Salvar dados no localStorage ao atualizar...
  useEffect(() => {
    localStorage.setItem('tarefas', JSON.stringify(tarefas));
  }, [tarefas]);

  const adicionar = (e) => {
    e.preventDefault();
    if (!texto.trim()) return;
    setTarefas([...tarefas, { texto }]);
    setTexto('');
  }
  const remover = (index) => {
    setTarefas(tarefas.filter((_, i) => i !== index));
  }

  return (
    <>
      <div>
        <h2>
          Gerenciador de Tarefas
        </h2>
        <form onSubmit={adicionar}>
          <input type="text" placeholder='digite uma nova tarefa...' value={texto}
            onChange={(e) => setTexto(e.target.value)} />
          <button type='submit'>Adicionar</button>
        </form>
        <ul>
          {tarefas.map((item, index) =>
            <li key={index}>
              {item.texto}
              <button onClick={() => remover(index)}>Remover</button>
            </li>
          )}
        </ul>
      </div>
    </>
  )
}

export default App