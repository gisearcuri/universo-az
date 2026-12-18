import "./Contacto.css";

const INSTAGRAM_URL = "https://www.instagram.com/uniiverso.az/";
const INSTAGRAM_USER = "@uniiverso.az";
const WHATSAPP_NUMBER = "5491169707602";
const WHATSAPP_MESSAGE = "¡Hola! Estuve viendo el catálogo de Universo AZ y quisiera realizar una consulta.";
const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`;

function InstagramIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle className="contact-icon__dot" cx="17.3" cy="6.8" r="1" />
    </svg>
  );
}

function WhatsAppIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <path d="M20.5 11.7a8.4 8.4 0 0 1-12.4 7.4L3.5 20.5l1.4-4.4A8.4 8.4 0 1 1 20.5 11.7Z" />
      <path className="contact-icon__phone" d="M9 7.8c.2-.4.4-.4.7-.4h.5c.2 0 .4.1.5.4l.7 1.7c.1.3 0 .5-.1.7l-.5.6c.5 1 1.3 1.7 2.3 2.2l.6-.5c.2-.2.5-.2.7-.1l1.7.8c.3.1.4.3.4.5v.5c0 .3-.1.5-.4.7-.5.3-1.2.4-1.8.1-2.5-1-4.5-2.9-5.5-5.4-.3-.7-.2-1.4.2-1.8Z" />
    </svg>
  );
}

function Contacto() {
  return (
    <section className="contact" id="contacto">
      <header className="contact__intro">
        <span className="contact__eyebrow">CONTACTO</span>
        <h1>Nos encanta estar<br />en contacto</h1>
        <p>¿Te enamoraste de alguna de nuestras creaciones? ¿Querés consultar por un producto o hacer un pedido?</p>
        <p>Estamos para ayudarte.</p>
        <span className="contact__sparkle" aria-hidden="true">✦</span>
      </header>

      <div className="contact__channels" aria-label="Canales de contacto">
        <a
          className="contact-card contact-card--instagram"
          href={INSTAGRAM_URL}
          target="_blank"
          rel="noopener noreferrer"
        >
          <span className="contact-card__icon"><InstagramIcon /></span>
          <span className="contact-card__content">
            <span className="contact-card__label">INSTAGRAM</span>
            <strong>{INSTAGRAM_USER}</strong>
            <span>Conocé nuestras creaciones</span>
          </span>
          <span className="contact-card__arrow" aria-hidden="true">↗</span>
        </a>

        <a
          className="contact-card contact-card--whatsapp"
          href={WHATSAPP_URL}
          target="_blank"
          rel="noopener noreferrer"
        >
          <span className="contact-card__icon"><WhatsAppIcon /></span>
          <span className="contact-card__content">
            <span className="contact-card__label">WHATSAPP</span>
            <strong>Hablemos</strong>
            <span>Escribinos por WhatsApp</span>
          </span>
          <span className="contact-card__arrow" aria-hidden="true">↗</span>
        </a>
      </div>

      <footer className="contact__closing">
        <p>Seguinos en Instagram para descubrir nuestras novedades, conocer nuestras creaciones y acompañarnos en este universo de magia y creatividad.</p>
        <p>También podés escribirnos directamente por WhatsApp. ¡Nos encantará saber de vos!</p>
        <strong>Universo AZ — Pequeñas creaciones, grandes historias.</strong>
      </footer>
    </section>
  );
}

export default Contacto;
