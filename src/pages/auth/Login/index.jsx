import styles from './styles.module.css';
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from "../../../contexts/AuthContext";

export default function Login() {
    const [email, setEmail] = useState("")
    const [senha, setSenha] = useState("")
    const [erroLogin, setErroLogin] = useState("")

    const { login } = useAuth();
    const navigate = useNavigate();

    async function handleLogin() {
        setErroLogin("")
        
        if (!email || !senha) {
            setErroLogin("Preencha todos os campos")
            return
        }

        try {
            const success = await login(email, senha);
            if (success) {
                navigate("/painel/musicas-avaliadas");
            } else {
                setErroLogin("E-mail ou senha inválidos");
            }
        } catch (error) {
            setErroLogin("Erro inesperado ao tentar logar");
            console.error(error);
        }
    }

    return (
        <div className={styles.areaLogin}>
            <div className={styles.card}>
                <div className={styles.logo} aria-label="Logo">TC</div>
                <h1 className={styles.title}>Login</h1>
                <p className={styles.subtitle}>Tiao Carreiro music</p>
                <span className={styles.erroLogin}>{erroLogin}</span>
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

                <button className={styles.btn} onClick={handleLogin}>Entrar</button>

                <Link to="/register" className={styles.link}>Criar conta</Link>
            </div>
        </div>
    );
}
