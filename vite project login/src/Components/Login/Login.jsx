import React, { useState } from "react";
// Importa o React e o hook useState, que permite criar estados dentro do componente funcional

import { FaUser, FaLock } from "react-icons/fa";
// Importa os ícones de usuário e cadeado da biblioteca react-icons para usar no input

import "./ArteLogin.css";
// Importa o arquivo de estilos CSS específico do login

const Login = () => {
  // Componente funcional do Login

  // Criamos dois estados: um para o email/usuário e outro para a senha
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  // Função que será chamada quando o usuário enviar o formulário
  const handleSubmit = (event) => {
    event.preventDefault();
    // Evita que a página seja recarregada ao enviar o formulário

    // Aqui apenas mostramos um alerta com os dados digitados pelo usuário
    // No futuro, você poderia enviar esses dados para um backend
    alert(`Enviando os dados:\nE-mail: ${username}\nSenha: ${password}`);
  };

  return (
    <div className="container">
      {/* Container principal do formulário */}

      <form onSubmit={handleSubmit}>
        {/* Formulário que dispara handleSubmit ao enviar */}
        <h1>Acesse o Sistema</h1>
        {/* Título do formulário */}

        {/* Input do usuário */}
        <div className="input-field">
          <FaUser className="icon" />
          {/* Ícone de usuário */}
          <input
            type="email"
            // Tipo email: ajuda na validação automática do navegador
            placeholder="E-mail"
            // Texto que aparece antes de digitar
            required
            // Campo obrigatório
            onChange={(e) => setUsername(e.target.value)}
            // Atualiza o estado username sempre que o usuário digita
          />
        </div>

        {/* Input da senha */}
        <div className="input-field">
          <FaLock className="icon" />
          {/* Ícone de cadeado */}
          <input
            type="password"
            // Tipo password: esconde os caracteres digitados
            placeholder="Senha"
            required
            onChange={(e) => setPassword(e.target.value)}
            // Atualiza o estado password sempre que o usuário digita
          />
        </div>

        {/* Checkbox "Lembre de mim" e link de recuperação de senha */}
        <div className="recall-forget">
          <label>
            <input type="checkbox" />
            {/* Checkbox que o usuário pode marcar */}
            Lembre de mim
          </label>
          <a href="#">Esqueceu a senha?</a>
          {/* Link para recuperação de senha */}
        </div>

        {/* Botão de envio */}
        <button type="submit">Entrar</button>
        {/* O tipo submit garante que o formulário será enviado */}

        {/* Link para registrar caso não tenha conta */}
        <div className="signnup-link">
          <p>
            Não tem uma conta? <a href="#">Registrar</a>
            {/* Link para página de cadastro */}
          </p>
        </div>
      </form>
    </div>
  );
};

export default Login;
// Exporta o componente Login para ser usado em outros arquivos
