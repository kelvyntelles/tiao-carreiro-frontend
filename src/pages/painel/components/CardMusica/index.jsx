import { Link } from 'react-router-dom';
import styles from './styles.module.css';
import { Eye, Trash, PencilSimpleLine } from "@phosphor-icons/react";

export default function CardMusica({ 
        numeroRanking, titulo, visualizacoes, link, 
        textValidarOrInvalidar, isValid, 
        funcValidarOrInvalidar, funcDeletarMusica
    }) {
    
    return (
        <div className={styles.card}>
            <div className={styles.numeroRanking}>
                <span>{numeroRanking}</span>
            </div>
            <div className={styles.descricao}>
                <h4>{titulo}</h4>
                <span>{visualizacoes} visualizações</span>
            </div>
            <div className={styles.acoes}>
                <button 
                    className={isValid ? styles.botaoAcaoInvalidar : styles.botaoAcaoValidar} 
                    onClick={funcValidarOrInvalidar}
                >
                    <PencilSimpleLine size={24} />
                    {textValidarOrInvalidar}
                </button>
                <a type='buttom' href={link} target='_blank' className={styles.botaoAcao}>
                    <Eye size={24} color="#0e4a8b" />    
                </a>
                <button className={styles.botaoAcao} onClick={funcDeletarMusica}>
                    <Trash size={24} color="#9f0712" />
                </button>
            </div>
        </div>
    )
}
