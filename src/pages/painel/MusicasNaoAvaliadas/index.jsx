import styles from './styles.module.css';
import { useCallback, useEffect, useState } from "react";
import { useAuth } from "../../../contexts/AuthContext";
import { deletarMusicaById, getMusicasPendenteValidacao, validarOrInvalidarMusica } from "../../../services/api";
import CardMusica from '../components/CardMusica';

export default function MusicasNaoAvaliadas() {
    const [musicas, setMusicas] = useState([])
    const { token } = useAuth();

    const fetchMusicas = useCallback(async () => {
        try {
            const response = await getMusicasPendenteValidacao(token);
            const data = response.data?.data ?? response.data;
            setMusicas(Array.isArray(data) ? data : []);
        } catch (error) {
            console.error("Erro ao buscar músicas:", error);
        }
    }, [token]);

    const validarMusica = useCallback(async (musicaId) => {
        try {
            await validarOrInvalidarMusica(musicaId, token);
            fetchMusicas();
        } catch (error) {
            console.error("Erro ao atualizar música:", error);
        }
    }, [token, fetchMusicas]);

    const deletarMusica = useCallback(async (musicaId) => {
        try {
            await deletarMusicaById(musicaId, token);
            fetchMusicas();
        } catch (error) {
            console.error("Erro ao atualizar música:", error);
        }
    }, [token, fetchMusicas]);

    useEffect(() => {
        if (token) {
            fetchMusicas();
        }
    }, [fetchMusicas, validarMusica, deletarMusica, token]);

    return (
        <>
            <h3>Musicas não avaliadas</h3>
            <div className={styles.areaMusicas}>
                {musicas.length > 0 ? (
                musicas.map((musica, index) => (
                    <CardMusica 
                        key={musica.id}
                        numeroRanking={index + 1}
                        titulo={musica.titulo}
                        visualizacoes={musica.views}
                        link={musica.video_url}
                        isValid={musica.is_valid}
                        textValidarOrInvalidar="Validar"
                        funcValidarOrInvalidar={() => validarMusica(musica.id)}
                        funcDeletarMusica={() => deletarMusica(musica.id)}
                    />
                ))
                ) : (
                    <p>Carregando músicas...</p>
                )}
            </div>
        </>
    )
}
