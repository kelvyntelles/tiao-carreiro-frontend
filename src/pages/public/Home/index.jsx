import styles from './styles.module.css';
import { useEffect, useState, useCallback } from 'react';
import { enviarSugestaoMusica, getOutrasMusicas, getTopMusicas } from '../../../services/api';
import CardMusica from '../components/CardMusica';
import Header from '../components/Header';

export default function Home() {
  const [nomeMusica, setNomeMusica] = useState("");
  const [linkMusica, setLinkMusica] = useState("");
  const [erroSugestaoMusica, setErroSugestãoMusica] = useState("");
  const [sucessoSugestaoMusica, setSucessoSugestãoMusica] = useState("");
  
  const [topMusicas, setTopMusicas] = useState([]);

  const [outrasMusicas, setOutrasMusicas] = useState([]);
  const [outrasPage, setOutrasPage] = useState(1);
  const [outrasLastPage, setOutrasLastPage] = useState(1);
  const [outrasLoading, setOutrasLoading] = useState(false);
  const [outrasError, setOutrasError] = useState(null);

  const fetchTopMusicas = useCallback(async () => {
    try {
      const response = await getTopMusicas();
      const data = response.data?.data ?? response.data;
      setTopMusicas(Array.isArray(data) ? data : []);
    } catch (error) {
      console.error("Erro ao buscar top músicas:", error);
    }
  }, []);

  const fetchOutrasMusicas = useCallback(async (page = 1) => {
    setOutrasLoading(true);
    setOutrasError(null);
    try {
      const response = await getOutrasMusicas(page);
      const payload = response.data?.data ?? response.data;
      const { current_page, last_page } = response.data ?? {};
      const currentPageFromResponse = current_page ?? page;

      setOutrasMusicas(Array.isArray(payload) ? payload : []);
      setOutrasPage(currentPageFromResponse);
      setOutrasLastPage(last_page ?? 1);
    } catch (err) {
      setOutrasError('Erro ao carregar outras músicas');
      console.error(err);
    } finally {
      setOutrasLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchTopMusicas();
    fetchOutrasMusicas(1);
  }, [fetchTopMusicas, fetchOutrasMusicas]);

  const goToOutrasPage = (p) => {
    if (p < 1 || p > outrasLastPage || p === outrasPage) return;
    fetchOutrasMusicas(p);
  };

  const goPrevOutras = () => goToOutrasPage(outrasPage - 1);
  const goNextOutras = () => goToOutrasPage(outrasPage + 1);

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

        enviarSugestaoMusica({
            video_url: linkMusica,
            titulo: nomeMusica
        })
        .then((response) => {
            console.log("Sugestão enviada com sucesso:", response.data);
            setNomeMusica("");
            setLinkMusica("");
            setSucessoSugestãoMusica("Sugestão enviada com sucesso!")
        })
        .catch((error) => {
            console.error("Erro ao enviar sugestão:", error);
            setErroSugestãoMusica("Essa url já foi sugerida antes.");
        });
    }

  return (
    <>
      <Header />
      <div className={styles.container}>
        <main>
          <div className={styles.sugerirMusica}>
            <h3>Sugerir Nova Música</h3>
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
            <button onClick={handleEnviarSugestaoMusica}>Enviar</button>
          </div>
          <br />
          <h3>Top Músicas</h3>
          <div className={styles.areaTopMusicas}>
            {topMusicas.length > 0 ? (
              topMusicas.map((musica, index) => (
                <CardMusica 
                  key={musica.id}
                  numeroRanking={index + 1}
                  titulo={musica.titulo}
                  visualizacoes={musica.views}
                  url={musica.video_url}
                />
              ))
            ) : (
              <p>Carregando músicas...</p>
            )}
          </div>

          <h3>Outras Músicas</h3>
          <div className={styles.areaTopMusicas}>
            {outrasMusicas.length > 0 ? (
              outrasMusicas.map((musica, index) => (
                <CardMusica 
                  key={musica.id}
                  numeroRanking={topMusicas.length + index + 1}
                  titulo={musica.titulo}
                  visualizacoes={musica.views}
                  url={musica.video_url}
                />
              ))
            ) : (
              <p>Carregando músicas...</p>
            )}
          </div>

          <div className={styles.paginationContainer}>
            <button onClick={goPrevOutras} disabled={outrasPage <= 1 || outrasLoading}>Anterior</button>
            <span>Página {outrasPage} de {outrasLastPage}</span>
            <button onClick={goNextOutras} disabled={outrasPage >= outrasLastPage || outrasLoading}>Próximo</button>
          </div>

          {outrasError && <p style={{ color: 'red' }}>{outrasError}</p>}
        </main>
      </div>
    </>
  );
}
