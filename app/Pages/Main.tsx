'use client'
import Header from '../Components/Header';
import Center from '../Components/Center';
import About from '../Components/About';
import styles from './Main.module.css';

export default function Main() {
  return (
    <div className={styles.mainContainer}>
      <Header />
      <main className={styles.mainContent}>
        <Center />
      </main>
      <About />
    </div>
  );
}
