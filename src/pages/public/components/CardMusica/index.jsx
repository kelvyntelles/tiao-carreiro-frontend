import { Link } from 'react-router-dom';
import styles from './styles.module.css';

export default function CardMusica({ numeroRanking, titulo, visualizacoes, url }) {
    return (
        <Link to={url} target='_blank'>
            <div className={styles.card}>
                <div className={styles.numeroRanking}>
                    <span>{numeroRanking}</span>
                </div>
                <div className={styles.descricao}>
                    <h4>{titulo}</h4>
                    <span>{visualizacoes} visualizações</span>
                </div>
            </div>
        </Link>
    )
}
