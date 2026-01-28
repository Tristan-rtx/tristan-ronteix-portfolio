import { useState } from "react";
import GithubModal from "../components/GithubModal";

import heroBg from "../assets/hero-bg.jpg";
import aboutImg from "../assets/john-doe-about.jpg";

export default function Home() {
  const [showModal, setShowModal] = useState(false);

  return (
    <>
      {/* HERO */}
      <section
        className="d-flex align-items-center justify-content-center text-center text-white"
        style={{
          minHeight: "100vh",
          backgroundImage: `url(${heroBg})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          position: "relative",
        }}
      >
        {/* overlay sombre */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            backgroundColor: "rgba(0,0,0,0.45)",
          }}
        />
        <div style={{ position: "relative" }}>
          <h1 className="display-4">Bonjour, je suis Tristan Ronteix</h1>
          <h2 className="display-6">Développeur web full stack</h2>
          <button
             className="btn btn-danger mt-3"
              onClick={() => setShowModal(true)}
          >
             En savoir plus
          </button>
        </div>
      </section>
      
      <GithubModal
  show={showModal}
  onClose={() => setShowModal(false)}
/>

      {/* A PROPOS + COMPETENCES */}
      <section className="container my-5">
        <div className="card shadow-sm p-4">
          <div className="row g-4">
            <div className="col-12 col-md-6">
              <h3 className="border-bottom border-primary pb-2">A propos</h3>
              <img
                src={aboutImg}
                alt="John Doe au travail"
                className="img-fluid my-3 rounded"
              />
              <p>Je m'appelle Tristan Ronteix, je rentre dans ma 29<sup>eme</sup> année et je suis actuellement une formation de développeur web
                et web mobile avec le Centre Européen de Formation. Je me qualifierai comme un profil curieux et créatif.</p>
              <p>Je sais me donner les moyens d'atteindre mes objectifs grâce au travail et a mon autonomie développer en parallele a ma polyvalence.</p>
              
            </div>

            <div className="col-12 col-md-6">
              <h3 className="border-bottom border-primary pb-2">Mes compétences</h3>

              <div className="mt-3">
                <div className="d-flex justify-content-between">
                  <span>HTML5</span><span>80%</span>
                </div>
                <div className="progress mb-3">
                  <div className="progress-bar bg-danger" style={{ width: "80%" }} />
                </div>

                <div className="d-flex justify-content-between">
                  <span>CSS3</span><span>80%</span>
                </div>
                <div className="progress mb-3">
                  <div className="progress-bar bg-info" style={{ width: "80%" }} />
                </div>

                <div className="d-flex justify-content-between">
                  <span>JAVASCRIPT</span><span>70%</span>
                </div>
                <div className="progress mb-3">
                  <div className="progress-bar bg-warning" style={{ width: "70%" }} />
                </div>

                <div className="d-flex justify-content-between">
                  <span>REACT</span><span>50%</span>
                </div>
                <div className="progress mb-3">
                  <div className="progress-bar bg-success" style={{ width: "50%" }} />
                </div>

                <div className="d-flex justify-content-between">
                  <span>PHP</span><span>10%</span>
                </div>
                <div className="progress">
                  <div className="progress-bar bg-primary" style={{ width: "10%" }} />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}