import { Link, useNavigate } from 'react-router-dom';
import styles from './styles.module.css';
import { useState } from 'react';
import { registerUser } from '../../../services/api';

export default function Register() {
  const [nome, setNome] = useState("")
  const [email, setEmail] = useState("")
  const [senha, setSenha] = useState("")
  const [confirmarSenha, setConfirmarSenha] = useState("")
  const [erroRegister, setErroRegister] = useState("")

  const navigate = useNavigate();

  async function handleRegister() {
    setErroRegister("")
    
    if (!nome || !email || !senha || !confirmarSenha) {
        setErroRegister("Preencha todos os campos")
        return
    }

    if (senha.length < 8) {
      setErroRegister("Senha precisa ter no mínimo 8 caracteres")
      return
    }

    if (senha !== confirmarSenha) {
      setErroRegister("Confirmar senha precisa ser igual a senha")
      return
    }

    try {
        const success = await registerUser(nome, email, senha);
        if (success) {
            navigate("/login");
        } else {
            setErroRegister("E-mail já cadastrado na plataforma");
        }
    } catch (error) {
        setErroRegister("Erro inesperado ao tentar logar");
        console.error(error);
    }
  }

  return (
    <div className={styles.areaLogin}>
      <div className={styles.card}>
        <div className={styles.logo} aria-label="Logo">TC</div>
        <h1 className={styles.title}>Criar Conta</h1>
        <p className={styles.subtitle}>Tiao Carreiro music</p>
        <span className={styles.erroRegister}>{erroRegister}</span>
        <input 
          className={styles.input} 
          placeholder="Nome" 
          type="text" 
          value={nome}
          onChange={(e) => setNome(e.target.value)} 
        />
        <input 
            className={styles.input} 
            placeholder="E-mail" 
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)} 
        />
        <input 
            className={styles.input} 
            placeholder="Senha" 
            type="password" 
            value={senha}
            onChange={(e) => setSenha(e.target.value)}
        />
        <input 
            className={styles.input} 
            placeholder="Confirmar senha" 
            type="password" 
            value={confirmarSenha}
            onChange={(e) => setConfirmarSenha(e.target.value)}
        />
        
        <button className={styles.btn} onClick={handleRegister}>Cadastrar-se</button>

        <Link to="/login" className={styles.link}>Fazer login</Link>
      </div>
    </div>
  );
}
