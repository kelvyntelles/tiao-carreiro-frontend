import styles from './styles.module.css';
import { Outlet } from "react-router-dom";

export default function AuthLayout() {
  return (
    <div className={styles.container}>
        <main>
          <Outlet />
        </main>
    </div>
  );
}
