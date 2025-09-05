import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import styles from './styles.module.css';
import Header from '../../pages/public/components/Header';
import Navbar from '../../pages/painel/components/Navbar';
import { Outlet } from "react-router-dom";

function isAuthenticated() {
  const token = localStorage.getItem('token');
  return !!token;
}

export default function PainelLayout() {
  const navigate = useNavigate();

  useEffect(() => {
    if (!isAuthenticated()) {
      navigate('/login', { replace: true });
    }
  }, [navigate]);

  if (!isAuthenticated()) {
    return <div className={styles.loading}>Carregando...</div>;
  }

  return (
    <>
        <Header />
        <div className={styles.container}>
            <main>
                <Navbar />
                <br />
                <Outlet />
            </main>
        </div>
    </>
  );
}
