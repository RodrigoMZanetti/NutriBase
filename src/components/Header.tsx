import styles from "./Header.module.css";

interface Prop {
  name: string;
}

function Header({ name }: Prop) {
  return (
    <>
      <header className={styles.header}>
        <p className={styles.greeting}>Hi, {name}</p>
      </header>
    </>
  );
}
export default Header;
