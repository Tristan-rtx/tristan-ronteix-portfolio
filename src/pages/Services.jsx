import banner from "../assets/banner.jpg";

export default function Services() {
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
        <h1>MON OFFRE DE SERVICES</h1>
        <p className="text-muted">
          Voici les prestations sur lesquelles je peux intervenir.
        </p>
        <div className="mx-auto border-bottom border-primary" style={{ width: 80 }} />
      </section>

      {/* Cards */}
      <section className="container pb-5">
        <div className="row g-4">
          <div className="col-12 col-md-6 col-lg-4">
            <div className="card hover-card h-100 text-center p-3">
              <div className="display-5 text-primary">
                <i className="bi bi-pencil"></i>
              </div>
              <div className="card-body">
                <h5 className="card-title">UX DESIGN</h5>
                <p className="card-text text-muted">
                  L’UX Design consiste à concevoir des produits (sites, applis) utiles,
                  utilisables et désirables.
                </p>
              </div>
            </div>
          </div>

          <div className="col-12 col-md-6 col-lg-4">
            <div className="card hover-card h-100 text-center p-3">
              <div className="display-5 text-primary">
                <i className="bi bi-code-slash"></i>
              </div>
              <div className="card-body">
                <h5 className="card-title">DÉVELOPPEMENT WEB</h5>
                <p className="card-text text-muted">
                  Développement de sites vitrine, applications web, intégration responsive
                  et performances.
                </p>
              </div>
            </div>
          </div>

          <div className="col-12 col-md-6 col-lg-4">
            <div className="card hover-card h-100 text-center p-3">
              <div className="display-5 text-primary">
                <i className="bi bi-search"></i>
              </div>
              <div className="card-body">
                <h5 className="card-title">RÉFÉRENCEMENT</h5>
                <p className="card-text text-muted">
                  Optimisation SEO : structure, contenus, performance, accessibilité et
                  bonnes pratiques.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}