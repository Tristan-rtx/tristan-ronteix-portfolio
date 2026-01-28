export default function Contact() {
  return (
    <>
      {/* Title */}
      <section className="container py-5 text-center">
        <h1>ME CONTACTER</h1>
        <p className="text-muted">
          Pour toute question, vous pouvez me contacter via le formulaire ci-dessous.
        </p>
        <div className="mx-auto border-bottom border-primary" style={{ width: 80 }} />
      </section>

      {/* Content */}
      <section className="container pb-5">
        <div className="row g-4">
          {/* Form */}
          <div className="col-12 col-lg-6">
            <div className="card shadow-sm h-100">
              <div className="card-body p-4">
                <h2 className="h4 mb-4">Formulaire de contact</h2>

                <form>
                  <div className="mb-3">
                    <label htmlFor="name" className="form-label">
                      Nom
                    </label>
                    <input
                      id="name"
                      name="name"
                      type="text"
                      className="form-control"
                      required
                    />
                  </div>

                  <div className="mb-3">
                    <label htmlFor="email" className="form-label">
                      Courriel
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      className="form-control"
                      required
                    />
                  </div>

                  <div className="mb-3">
                    <label htmlFor="phone" className="form-label">
                      Numéro de téléphone
                    </label>
                    <input
                      id="phone"
                      name="phone"
                      type="tel"
                      className="form-control"
                      required
                    />
                  </div>

                  <div className="mb-3">
                    <label htmlFor="subject" className="form-label">
                      Sujet
                    </label>
                    <input
                      id="subject"
                      name="subject"
                      type="text"
                      className="form-control"
                      required
                    />
                  </div>

                  <div className="mb-3">
                    <label htmlFor="message" className="form-label">
                      Message
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      className="form-control"
                      rows={6}
                      required
                    />
                  </div>

                  <button type="submit" className="btn btn-primary">
                    Envoyer
                  </button>
                </form>
              </div>
            </div>
          </div>

          {/* Contact info + Map */}
          <div className="col-12 col-lg-6">
            <div className="card shadow-sm h-100">
              <div className="card-body p-4">
                <h2 className="h4 mb-4">Mes coordonnées</h2>

                <ul className="list-unstyled mb-4">
                  <li className="mb-2">
                    <i className="bi bi-geo-alt-fill me-2 text-primary" />
                     24340 Mareuil-En-Perigord, France
                  </li>
                  <li className="mb-2">
                    <i className="bi bi-telephone-fill me-2 text-primary" />
                    10 20 30 40 50
                  </li>
                  <li className="mb-2">
                    <i className="bi bi-envelope-fill me-2 text-primary" />
                    monemail@gmail.com
                  </li>
                </ul>

                <div className="ratio ratio-4x3">
                  <iframe
                    title="Google Map - Tristan Ronteix"
                    src="https://www.google.com/maps?q=Mareuil-en-Périgord%2024340%20France&output=embed"
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    style={{ border: 0 }}
                    allowFullScreen
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}