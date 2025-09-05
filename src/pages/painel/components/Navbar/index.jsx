import { Link } from 'react-router-dom';
import styles from './styles.module.css';
import { useNavigate } from 'react-router-dom';

export default function Navbar() {
    const navigate = useNavigate();

    const handleLogout = () => {
        localStorage.removeItem('token');
        navigate('/login', { replace: true });
    };

    return (
        <nav className={styles.nav}>
            <Link to="/" className={styles.navLink}>Site</Link>
            <Link to="/painel/musicas-avaliadas" className={styles.navLink}>Músicas avaliadas</Link>
            <Link to="/painel/musicas-nao-avaliadas" className={styles.navLink}>Músicas pendentes de validação</Link>
            <Link to="/painel/nova-musica" className={styles.navLink}>Criar música</Link>
            <button className={styles.logoutBtn} onClick={handleLogout}>Sair</button>
        </nav>
    )
}
