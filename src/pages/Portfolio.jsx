import banner from "../assets/banner.jpg";

import freshFood from "../assets/fresh-food.jpg";
import restoJap from "../assets/restaurant-japonais.jpg";
import bienEtre from "../assets/espace-bien-etre.jpg";
import seo from "../assets/seo.jpg";
import coder from "../assets/coder.jpg";
import screens from "../assets/screens.jpg";

export default function Portfolio() {
  return (
    <>
      {/* Banner */}
      <div style={{ height: "250px", overflow: "hidden" }}>
        <img
          src={banner}
          alt="Bannière"
          style={{ width: "100%", height: "100%", objectFit: "cover" }}
        />
      </div>

      {/* Title */}
      <section className="container py-5 text-center">
        <h1>PORTFOLIO</h1>
        <p className="text-muted">
          Voici quelques-unes de mes réalisations.
        </p>
        <div className="mx-auto border-bottom border-primary" style={{ width: 80 }} />
      </section>

      {/* Cards */}
      <section className="container pb-5">
        <div className="row g-4">

          {[
            { img: freshFood, title: "Fresh Food", text: "Site de vente de produits frais en ligne." },
            { img: restoJap, title: "Restaurant Japonais", text: "Site vitrine pour un restaurant japonais." },
            { img: bienEtre, title: "Espace Bien-être", text: "Présentation d’un espace de détente et bien-être." },
            { img: seo, title: "SEO", text: "Optimisation du référencement naturel." },
            { img: coder, title: "Création d’une API", text: "Développement d’une API sécurisée." },
            { img: screens, title: "Maquette d’un site web", text: "Réalisation de maquettes responsive." },
          ].map((project, index) => (
            <div key={index} className="col-12 col-md-6 col-lg-4">
              <div className="card hover-card h-100">
                <img
                  src={project.img}
                  className="card-img-top"
                  alt={project.title}
                />
                <div className="card-body text-center">
                  <h5 className="card-title">{project.title}</h5>
                  <p className="card-text text-muted">{project.text}</p>
                  <button className="btn btn-outline-primary">
                    Voir le projet
                  </button>
                </div>
              </div>
            </div>
          ))}

        </div>
      </section>
    </>
  );
}