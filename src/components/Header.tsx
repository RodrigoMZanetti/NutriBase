import styles from "./Header.module.css";

interface Prop {
  name: string;
}

function Header({ name }: Prop) {
  return (
    <>
      <header className={styles.header}>
        <p className={styles.greeting}>{name}</p>
      </header>
    </>
  );
}
export default Header;
