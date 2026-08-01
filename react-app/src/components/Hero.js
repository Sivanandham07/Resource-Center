import "./Hero.css";

export default function Hero({ setOpen }) {

  return (

    <section className="hero">

      <h1>Share Knowledge.</h1>

      <h1>Learn Together.</h1>

      <p>
        Upload your study notes and help students succeed.
      </p>

      <button onClick={() => setOpen(true)}>
        Upload Notes
      </button>

    </section>

  );

}