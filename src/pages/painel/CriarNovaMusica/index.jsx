import { criarMusica } from '../../../services/api';
import styles from './styles.module.css';
import { useState } from "react";
import { useAuth } from "../../../contexts/AuthContext";

export default function CriarNovaMusica() {
    const [nomeMusica, setNomeMusica] = useState("");
    const [linkMusica, setLinkMusica] = useState("");
    const [erroSugestaoMusica, setErroSugestãoMusica] = useState("");
    const [sucessoSugestaoMusica, setSucessoSugestãoMusica] = useState("");
    const { token } = useAuth();

    function isValidUrl(url) {
        try {
            new URL(url);
            return true;
        } catch {
            return false;
        }
    }

    function handleEnviarSugestaoMusica() {
        setErroSugestãoMusica("");
        setSucessoSugestãoMusica("");

        if (!nomeMusica) {
            setErroSugestãoMusica("Informe o nome da música");
            return;
        }
        if (!linkMusica) {
            setErroSugestãoMusica("Informe o link da música");
            return;
        }
        if (!isValidUrl(linkMusica)) {
            setErroSugestãoMusica("Informe um link válido");
            return;
        }

        criarMusica({
            video_url: linkMusica,
            titulo: nomeMusica
        }, token)
        .then((response) => {
            console.log("Música criada com sucesso:", response.data);
            setNomeMusica("");
            setLinkMusica("");
            setSucessoSugestãoMusica("Música criada com sucesso!")
        })
        .catch((error) => {
            console.error("Erro ao criar música:", error);
            setErroSugestãoMusica("Essa url já foi sugerida antes.");
        });
    }

    return (
        <>
            <div className={styles.sugerirMusica}>
                <h3>Nova Música</h3>
                <br />
                <span className={styles.sucessMessage}>{sucessoSugestaoMusica}</span>
                <span className={styles.errorMessage}>{erroSugestaoMusica}</span>
                <input 
                    type="text" 
                    placeholder="Nome da música"
                    value={nomeMusica}
                    onChange={(e) => setNomeMusica(e.target.value)} 
                />
                <input 
                    type="text" 
                    placeholder="Link do YouTube" 
                    value={linkMusica}
                    onChange={(e) => setLinkMusica(e.target.value)} 
                />
                <button onClick={handleEnviarSugestaoMusica}>Criar</button>
            </div>
        </>
    )
}
