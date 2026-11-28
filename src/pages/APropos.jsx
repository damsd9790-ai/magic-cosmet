import { Link } from "react-router-dom";

export default function APropos() {
  return (
    <main className="about-page">
      <section className="about-intro">
        <div className="about-copy">
          <p className="about-eyebrow">L’univers Magic Cosmet</p>
          <h2>La beauté se vit comme un <span>rituel.</span></h2>
          <p className="about-lead">
            Magic Cosmet célèbre ces instants précieux où l’on prend du temps
            pour soi. Un univers où l’élégance rencontre la simplicité, et où
            chaque geste beauté devient une petite parenthèse enchantée.
          </p>
          <Link className="about-link" to="/Produits">
            Découvrir nos produits <span aria-hidden="true">→</span>
          </Link>
        </div>

        <div className="about-visual" aria-hidden="true">
          <div className="about-orbit about-orbit-outer" />
          <div className="about-orbit about-orbit-inner" />
          <span className="about-monogram">M</span>
          <span className="about-visual-caption">L’élégance au quotidien</span>
        </div>
      </section>

      <section className="about-values" aria-label="Notre univers">
        <article className="about-value">
          <span className="about-number">01</span>
          <h3>Le plaisir du rituel</h3>
          <p>
            Créer un moment à soi, ralentir et savourer les gestes qui font du
            bien.
          </p>
        </article>
        <article className="about-value">
          <span className="about-number">02</span>
          <h3>Une beauté personnelle</h3>
          <p>
            Célébrer le style de chacune avec une approche libre, douce et
            pleine de confiance.
          </p>
        </article>
        <article className="about-value">
          <span className="about-number">03</span>
          <h3>La touche Magic</h3>
          <p>
            Faire de chaque détail une invitation à se sentir bien, tout
            simplement.
          </p>
        </article>
      </section>
    </main>
  );
}