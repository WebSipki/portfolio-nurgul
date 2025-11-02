import "./APropos.css";
import { FaLightbulb, FaRocket, FaHandshake } from "react-icons/fa";

function APropos() {
  const valeurs = [
    {
      icon: <FaLightbulb />,
      title: "Créativité",
      text: "Des designs uniques et une identité forte pour chaque projet.",
      bgColor: "#fce4ec",
    },
    {
      icon: <FaRocket />,
      title: "Performance",
      text: "Des sites rapides et optimisés pour tous les supports.",
      bgColor: "#e3f2fd",
    },
    {
      icon: <FaHandshake />,
      title: "Accompagnement",
      text: "Un suivi personnalisé, de la conception à la mise en ligne.",
      bgColor: "#fff3e0",
    },
  ];

  return (
    <section className="apropos">
      <div className="apropos-container">
        <div className="apropos-text">
          <h2>À propos de nous</h2>
          <p>
            Nous sommes une agence web passionnée par la création de sites modernes, 
            performants et élégants. Notre objectif est d’aider les entreprises à 
            renforcer leur présence en ligne et à développer leur visibilité.
          </p>
        </div>

        <div className="apropos-image">
          <img
            src="https://images.pexels.com/photos/3184292/pexels-photo-3184292.jpeg"
            alt="Notre équipe"
          />
        </div>
      </div>

      <div className="valeurs">
        <h3>Nos valeurs</h3>
        <div className="valeurs-grid">
          {valeurs.map((valeur, index) => (
            <div
              className="valeur-card"
              key={index}
              style={{ backgroundColor: valeur.bgColor }}
            >
              <div className="icon">{valeur.icon}</div>
              <h4>{valeur.title}</h4>
              <p>{valeur.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default APropos;