import "./Services.css";

function Services() {
  const services = [
    {
      img: "/images/web_dev.jpg", // local yol
      onlineImg: "https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg", // online fallback
      icon: "💻",
      title: "Développement Web",
      text: "Création de sites vitrines modernes et performants pour toutes les entreprises.",
    },
    {
      img: "/images/mobile_app.jpg",
      onlineImg: "https://images.pexels.com/photos/50711/pexels-photo-50711.jpeg",
      icon: "📱",
      title: "Applications Mobiles",
      text: "Développement d'applications mobiles natives ou cross-platform pour iOS et Android.",
    },
    {
      img: "/images/ecommerce.jpg",
      onlineImg: "https://images.pexels.com/photos/3944389/pexels-photo-3944389.jpeg",
      icon: "🛒",
      title: "E-commerce",
      text: "Solutions e-commerce optimisées et sécurisées pour vendre vos produits en ligne.",
    },
    {
      img: "/images/uiux_design.jpg",
      onlineImg: "https://images.pexels.com/photos/3184306/pexels-photo-3184306.jpeg",
      icon: "🎨",
      title: "Design UI/UX",
      text: "Conception d’interfaces élégantes et expérience utilisateur optimisée.",
    },
  ];

  return (
    <section className="services">
      <h2>Nos Services</h2>
      <div className="services-grid">
        {services.map((service, index) => (
          <div className="service-card" key={index}>
            <div className="service-img">
              <img
                src={service.img}
                alt={service.title}
                onError={(e) => (e.target.src = service.onlineImg)} // Eğer local image yoksa online fallback
              />
            </div>
            <div className="icon">{service.icon}</div>
            <h3>{service.title}</h3>
            <p>{service.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Services;