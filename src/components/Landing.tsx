type LandingProps = {
  onBegin: () => void;
};

function Landing({ onBegin }: LandingProps) {
  return (
    <section className="landing">
      <p className="landing-kicker">A daily game of wizarding knowledge</p>
      <h1 className="landing-title">Fantasillion</h1>
      <p className="landing-tagline">
        Seven questions. One Wizarding World.
        <br />
        How obscure is your knowledge?
      </p>
      <button className="begin-button" onClick={onBegin}>
        Begin Today's Dive
      </button>
    </section>
  );
}

export default Landing;