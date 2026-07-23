import "./Ilustrations.css";

function Ilustrations() {
  return (
    <div className="ilustrations">
      <div className="ilustrations__upperbody">
        <label className="ilustrations__label">Neck</label>
        <img src="neck.png" alt="neck image" className="ilustrations__image" />

        <label className="ilustrations__label">Male chest</label>
        <img
          src="male-chest.png"
          alt="abdominal image "
          className="ilustrations__image"
        />

        <label className="ilustrations__label">Female chest</label>
        <img
          src="female-chest.png"
          alt="abdominal image "
          className="ilustrations__image"
        />

        <label className="ilustrations__label">Arm</label>
        <img
          src="arm.png"
          alt="abdominal image "
          className="ilustrations__image"
        />

        <label className="ilustrations__label">Waist</label>
        <img
          src="waist.png"
          alt="abdominal image "
          className="ilustrations__image"
        />

        <label className="ilustrations__label">Abdominal</label>
        <img
          src="abdomen.png"
          alt="abdominal image "
          className="ilustrations__image"
        />
      </div>

      <div className="ilustrations__lowerbody">
        <label className="ilustrations__label">Hip</label>
        <img src="hip.png" alt="neck image" className="ilustrations__image" />

        <label className="ilustrations__label">Thight</label>
        <img
          src="thigh.png"
          alt="abdominal image "
          className="ilustrations__image"
        />

        <label className="ilustrations__label">Calf</label>
        <img
          src="calf.png"
          alt="abdominal image "
          className="ilustrations__image"
        />
      </div>
    </div>
  );
}

export default Ilustrations;
