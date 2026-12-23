import { Outlet } from 'react-router';
import styles from '@/app/Layout.module.css';
import { Logo } from '@/ui/Logo';

export function Layout() {
  return (
    <>
      <header className={styles.header}>
        <Logo />
      </header>
      <main className={styles.main}>
        <Outlet />
      </main>
    </>
  );
}
