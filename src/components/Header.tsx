import styles from "./Header.module.css";

interface Prop {
  title: string;
}

function Header({ title }: Prop) {
  return (
    <>
      <header className={styles.header}>
        <p className={styles.greeting}>{title}</p>
      </header>
    </>
  );
}
export default Header;
