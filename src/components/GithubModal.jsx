import { useEffect, useState } from "react";

export default function GithubModal({ show, onClose }) {
  const [profile, setProfile] = useState(null);
  const [error, setError] = useState("");

  // Fetch une seule fois au montage (exigence du sujet)
  useEffect(() => {
    let isMounted = true;

    async function load() {
      try {
        const res = await fetch("https://api.github.com/users/Tristan-rtx");
        if (!res.ok) throw new Error("Erreur lors du chargement GitHub");
        const data = await res.json();
        if (isMounted) setProfile(data);
      } catch (e) {
        if (isMounted) setError("Impossible de charger le profil GitHub.");
      }
    }

    load();
    return () => {
      isMounted = false;
    };
  }, []);

  if (!show) return null;

  return (
    <>
      {/* Backdrop */}
      <div className="modal-backdrop show" onClick={onClose} />

      {/* Modal */}
      <div className="modal show d-block" tabIndex="-1" role="dialog" aria-modal="true">
        <div className="modal-dialog modal-dialog-centered" role="document">
          <div className="modal-content">
            <div className="modal-header bg-dark text-white">
              <h5 className="modal-title">Profil GitHub</h5>
              <button type="button" className="btn-close btn-close-white" onClick={onClose} />
            </div>

            <div className="modal-body">
              {error && <div className="alert alert-danger">{error}</div>}

              {!error && !profile && <p>Chargement...</p>}

              {profile && (
                <div className="d-flex gap-3 align-items-start">
                  <img
                    src={profile.avatar_url}
                    alt="Avatar GitHub"
                    width="90"
                    height="90"
                    className="rounded-circle"
                  />
                  <div>
                    <h6 className="mb-1">{profile.name || profile.login}</h6>
                    {profile.bio && <p className="mb-2 text-muted">{profile.bio}</p>}

                    <ul className="list-unstyled mb-3">
                      <li><strong>Repos :</strong> {profile.public_repos}</li>
                      <li><strong>Followers :</strong> {profile.followers}</li>
                      <li><strong>Following :</strong> {profile.following}</li>
                    </ul>

                    <a
                      className="btn btn-primary"
                      href={profile.html_url}
                      target="_blank"
                      rel="noopener noreferrer nofollow"
                    >
                      Voir sur GitHub
                    </a>
                  </div>
                </div>
              )}
            </div>

            <div className="modal-footer">
              <button className="btn btn-secondary" onClick={onClose}>
                Fermer
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}