import "./Header.css";

function Header() {
  return (
    <>
      <header className="header">
        <button className="header__button-home">Home</button>
        <p className="header__date">01/01/2026</p>
        <button className="header__button-period">More</button>
      </header>
    </>
  );
}

export default Header;
