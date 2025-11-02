import "./Realisations.css";

function Realisations() {
  const categories = [
    {
      title: "🏗️ Sites du secteur de la construction",
      projets: [
        {
          img: "https://images.pexels.com/photos/585419/pexels-photo-585419.jpeg",
          title: "Projet 1 - Construction",
          desc: "Site vitrine professionnel pour une entreprise du bâtiment.",
          link: "https://websipki.github.io/projet-1/",
          github: "https://github.com/WebSipki/projet-1"
        },
        {
          img: "https://images.pexels.com/photos/159306/construction-site-build-construction-work-159306.jpeg",
          title: "Projet 2 - BTP Moderne",
          desc: "Un site moderne pour présenter les services et réalisations d'une société BTP.",
          link: "https://websipki.github.io/projet-2/",
          github: "https://github.com/WebSipki/projet-2",
        },
      ],
    },
    {
      title: "🍽️ Sites de restaurants et cafés",
      projets: [
        {
          img: "https://images.pexels.com/photos/302899/pexels-photo-302899.jpeg",
          title: "Kafe Sitesi",
          desc: "Site vitrine pour un café, design moderne et responsive.",
          link: "https://websipki.github.io/KafeSitesi/",
          github: "https://github.com/WebSipki/KafeSitesi",
        },
        {
          img: "https://images.pexels.com/photos/262978/pexels-photo-262978.jpeg",
          title: "Restaurant Site 1",
          desc: "Site vitrine élégant pour un restaurant local.",
          link: "https://websipki.github.io/restaurant-site/",
          github: "https://github.com/WebSipki/restaurant-site",
        },
        {
          img: "https://images.pexels.com/photos/2619970/pexels-photo-2619970.jpeg",
          title: "Restaurant Site 2",
          desc: "Une expérience en ligne raffinée pour un restaurant gastronomique.",
          link: "https://websipki.github.io/restaurant-site2/",
          github: "https://github.com/WebSipki/restaurant-site2",
        },
        {
          img: "https://images.pexels.com/photos/70497/pexels-photo-70497.jpeg",
          title: "Restaurant Website",
          desc: "Site web moderne et responsive pour un café & restaurant.",
          link: "https://websipki.github.io/restaurant-website/",
          github: "https://github.com/WebSipki/restaurant-website",
        },
      ],
    },
    {
      title: "🛍️ Sites e-commerce",
      projets: [
        {
          img: "https://images.pexels.com/photos/5632403/pexels-photo-5632403.jpeg",
          title: "E-Commerce",
          desc: "Boutique en ligne performante et optimisée pour tous les appareils.",
          link: "https://websipki.github.io/e-commerces/",
          github: "https://github.com/WebSipki/e-commerces",
        },
      ],
    },
  ];

  return (
    <section className="realisations">
      <h2>Nos Réalisations</h2>

      {categories.map((cat, index) => (
        <div key={index} className="category">
          <h3>{cat.title}</h3>
          <div className="projects-grid">
            {cat.projets.map((projet, i) => (
              <div className="project-card" key={i}>
                <img src={projet.img} alt={projet.title} />
                <h4>{projet.title}</h4>
                <p>{projet.desc}</p>
                <div className="buttons">
                  <a
                    href={projet.link}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Voir le projet
                  </a>
                  <a
                    href={projet.github}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    GitHub
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}
    </section>
  );
}

export default Realisations;