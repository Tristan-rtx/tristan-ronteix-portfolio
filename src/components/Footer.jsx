export default function Footer() {
  return (
    <footer className="bg-dark text-light mt-auto">
      <div className="container py-4">
        <div className="row">

          {/* Colonne 1 : Infos */}
          <div className="col-12 col-md-4 mb-3">
            <h5>Tristan Ronteix</h5>
            <p className="mb-1">24340 Mareuil-En-Perigord, France</p>
            <p className="mb-3">10 20 30 40 50</p>

          <div className="footer-social mt-3">
            <a
              href="https://github.com/Tristan-rtx"
              target="_blank"
              rel="noopener noreferrer nofollow"
              className="text-secondary me-3"
              aria-label="GitHub"
            >
              <i className="bi bi-github fs-4"></i>
            </a>

            <a
              href="https://www.linkedin.com/in/tristan-ronteix-51634939a/"
              target="_blank"
              rel="noopener noreferrer nofollow"
              className="text-secondary"
              aria-label="LinkedIn"
            >
              <i className="bi bi-linkedin fs-4"></i>
            </a>
          </div>

          </div>

          {/* Colonne 2 : Navigation */}
          <div className="col-12 col-md-4 mb-3">
            <h5>Navigation</h5>
            <ul className="list-unstyled">
              <li><a href="/" className="text-secondary">Accueil</a></li>
              <li><a href="/services" className="text-secondary">Services</a></li>
              <li><a href="/portfolio" className="text-secondary">Portfolio</a></li>
              <li><a href="/contact" className="text-secondary">Contact</a></li>
              <li><a href="/mentions-legales" className="text-secondary">Mentions légales</a></li>
            </ul>
          </div>

          {/* Colonne 3 : Dernières réalisations */}
          <div className="col-12 col-md-4 mb-3">
            <h5>Dernières réalisations</h5>
            <ul className="list-unstyled">
              <li><a href="/portfolio" className="text-secondary">Fresh Food</a></li>
              <li><a href="/portfolio" className="text-secondary">Restaurant Japonais</a></li>
              <li><a href="/portfolio" className="text-secondary">Espace Bien-être</a></li>
            </ul>
          </div>

        </div>
      </div>

      <div className="text-center py-2 border-top border-secondary">
        © Tristan Ronteix
      </div>
    </footer>
  );
}