

export default function Legal() {
  return (
    <>

      <section className="container py-5 text-center">
        <h1>MENTIONS LÉGALES</h1>
        <p className="text-muted">
          Informations légales concernant l’éditeur, l’hébergeur et les crédits du site.
        </p>
        <div className="mx-auto border-bottom border-primary" style={{ width: 80 }} />
      </section>

      <section className="container pb-5">
        <div className="accordion" id="legalAccordion">
          <div className="accordion-item">
            <h2 className="accordion-header" id="headingEditor">
              <button className="accordion-button" type="button" data-bs-toggle="collapse" data-bs-target="#collapseEditor">
                L’éditeur du site
              </button>
            </h2>
            <div id="collapseEditor" className="accordion-collapse collapse show" data-bs-parent="#legalAccordion">
              <div className="accordion-body">
                <p className="mb-2"><strong>Tristan Ronteix</strong></p>
                <p className="mb-1">24340 Mareuil-En-Perigord, France</p>
                <p className="mb-1">Téléphone : 10 20 30 40 50</p>
                <p className="mb-0">Email : monemail@gmail.com</p>
              </div>
            </div>
          </div>

          <div className="accordion-item">
            <h2 className="accordion-header" id="headingHost">
              <button className="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#collapseHost">
                L’hébergeur du site
              </button>
            </h2>
            <div id="collapseHost" className="accordion-collapse collapse" data-bs-parent="#legalAccordion">
              <div className="accordion-body">
                <p className="mb-2"><strong>alwaysdata</strong></p>
                <p className="mb-1">910 rue Faubourg Saint-Honoré</p>
                <p className="mb-1">75008 Paris, France</p>
                <a className="mb-4" href="https://www.alwaysdata.com/fr/" target="_blank" rel="noopener noreferrer nofollow">alwaysdata</a>
              </div>
            </div>
          </div>

          <div className="accordion-item">
            <h2 className="accordion-header" id="headingCredits">
              <button className="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#collapseCredits">
                Crédits
              </button>
            </h2>
            <div id="collapseCredits" className="accordion-collapse collapse" data-bs-parent="#legalAccordion">
              <div className="accordion-body">
                <p className="mb-2">
                  Images :
                  <a className="ms-1" href="https://pixabay.com/" target="_blank" rel="noopener noreferrer nofollow">Pixabay</a>
                </p>
                <p className="mb-0">
                  Favicon :
                  <a className="ms-1" href="https://www.flaticon.com/" target="_blank" rel="noopener noreferrer nofollow">Flaticon</a>
                </p>
                <p className="mb-3">
                  Ce site a été réaliser par Tristan Ronteix étudiant au
                  <a className="ms-3" href="https://www.centre-europeen-formation.fr/" target="_blank" rel="noopener noreferrer nofollow">Centre Européen de Formation</a>
                </p>
                 
              </div>
            </div>
          </div>

        </div>
      </section>
    </>
  );
}