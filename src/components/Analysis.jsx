import "./Analysis.css";

function Analysis() {
  return (
    <>
      <div className="chart">
        <img
          src="/public/bodyfat-man.png"
          alt="Body fat chart for man"
          className="chart__image"
        />
        <img
          src="/public/bodyfat-woman.png"
          alt="Body fat chat for woman"
          className="chart__image"
        />
      </div>
    </>
  );
}

export default Analysis;
