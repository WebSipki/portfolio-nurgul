import "./Contact.css";

function Contact() {
  return (
    <section className="contact">
      <div className="contact-container">
        <div className="contact-text">
          <h2>Contactez-nous</h2>
          <p>
            Vous avez un projet web en tête ?  
            Remplissez le formulaire ci-dessous ou contactez-nous directement.  
            Nous serons ravis d’échanger avec vous !
          </p>

          <form className="contact-form">
            <input type="text" placeholder="Votre nom" required />
            <input type="email" placeholder="Votre adresse e-mail" required />
            <textarea placeholder="Votre message" rows="5" required></textarea>
            <button type="submit">Envoyer le message</button>
          </form>
        </div>

        <div className="contact-map">
          <img
            src="https://maps.googleapis.com/maps/api/staticmap?center=Paris,France&zoom=13&size=600x400&key=AIzaSyA-example"
            alt="Google Map"
          />
        </div>
      </div>
    </section>
  );
}

export default Contact;