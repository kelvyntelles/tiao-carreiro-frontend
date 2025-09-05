import styles from './styles.module.css';
import perfil from '../../../../assets/perfil.png';

export default function Header() {
    return (
        <header className={styles.header}>
            <img src={perfil} alt="Foto da dupla Tião Carreiro & Pardinho" />
            <h2>Tião Carreiro & Pardinho</h2>
        </header>
    )
}
