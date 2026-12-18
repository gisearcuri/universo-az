import "./SobreNosotros.css";

function SobreNosotros() {
  return (
    <section className="about" id="nosotros">
      <header className="about__hero">
        <span className="about__eyebrow">SOBRE NOSOTROS</span>
        <h1>Un mundo de creatividad,<br />magia y dedicación</h1>
        <p>Un pequeño universo artesanal nacido de las manos, la imaginación y el cariño por cada detalle.</p>
        <span className="about__sparkle" aria-hidden="true">✦</span>
      </header>

      <article className="about__chapter about__chapter--beginnings">
        <div className="about__copy">
          <span className="about__chapter-number">I · DESDE 2006</span>
          <h2>Nuestros comienzos</h2>
          <p>Todo comenzó en 2006, cuando las primeras clases de porcelana fría despertaron algo que nunca volvería a apagarse: el amor por crear.</p>
          <p>Lo que empezó como una curiosidad pronto se convirtió en una pasión. Descubrir que con las manos, la imaginación y un poco de paciencia podían transformarse materiales simples en pequeñas obras llenas de personalidad fue el comienzo de un camino que continúa hasta hoy.</p>
          <p>Con los años, cada creación fue encontrando su propia identidad. Y entre todas ellas, hubo unos compañeros muy especiales que se ganaron un lugar en este universo: los duendes.</p>
        </div>
        <figure className="about__photo about__photo--craft">
          <img
            src="/images/about/proceso-creativo-referencia.jpg"
            alt="Manos modelando porcelana fría junto a herramientas de trabajo"
          />
          <figcaption>
            El trabajo detrás de cada pieza
          </figcaption>
        </figure>
      </article>

      <article className="about__chapter about__chapter--companions">
        <div className="about__image about__image--gnome">
          <img src="/images/products/gnomo-1.jpg" alt="Duende artesanal de Universo AZ" />
        </div>
        <div className="about__copy">
          <span className="about__chapter-number">II · PEQUEÑOS GUARDIANES</span>
          <h2>Nuestros compañeros mágicos</h2>
          <p>Dicen que los duendes son pequeños guardianes de la naturaleza, compañeros silenciosos que habitan entre los árboles, los jardines y los rincones mágicos del mundo.</p>
          <p>En Universo AZ nos gusta imaginar que cada uno tiene una personalidad, una historia y un propósito. Algunos parecen custodiar los hogares, otros acompañan la Navidad y algunos simplemente llegan para regalar una sonrisa.</p>
          <p>Cada duende se crea a mano, dedicándole tiempo y atención a cada detalle. Porque creemos que la magia no está solamente en lo que vemos, sino también en el cariño y la dedicación que hay detrás de cada pieza.</p>
        </div>
      </article>

      <article className="about__chapter about__chapter--roots">
        <div className="about__copy">
          <span className="about__chapter-number">III · A ORILLAS DEL RÍO</span>
          <h2>Nuestras raíces</h2>
          <p>Nuestro pequeño universo creativo tiene sus raíces en Dique Luján, una localidad del partido de Tigre, en la provincia de Buenos Aires.</p>
          <p>A orillas del río Luján y rodeado por los paisajes característicos del Delta, este rincón conserva la tranquilidad y la esencia de los antiguos pueblos ribereños.</p>
          <p>Estas tierras también guardan una historia mucho más antigua: fueron habitadas por pueblos originarios que dejaron su huella en la región. En las cercanías se encuentra Punta Querandí, un importante territorio arqueológico, cultural y sagrado donde se preserva la memoria de nuestros antepasados.</p>
          <p>De este entorno natural, de su tranquilidad y de su historia nace también parte de nuestra inspiración.</p>
        </div>
        <figure className="about__photo about__photo--bridge">
          <img
            src="/images/about/puente-dique-lujan.jpg"
            alt="Puente vehicular entre Villa La Ñata y Dique Luján sobre el canal Villanueva"
          />
          <figcaption>
            Puente Villa La Ñata–Dique Luján · Imagen de{" "}
            <a href="https://exploradorturistico.blogspot.com/2014/03/villa-la-nata-dique-lujan.html" target="_blank" rel="noreferrer">Explorador Turístico</a>
          </figcaption>
        </figure>
      </article>

      <footer className="about__closing">
        <span aria-hidden="true">✦</span>
        <p>Desde aquel primer encuentro con la porcelana fría hasta cada nuevo duende que cobra vida, hay algo que nunca cambió: las ganas de imaginar, crear y compartir.</p>
        <p>Porque para nosotros, cada pieza es mucho más que un objeto decorativo. Es tiempo, dedicación, creatividad y una pequeña historia hecha con las manos.</p>
        <h2>Bienvenidos a Universo AZ.</h2>
      </footer>
    </section>
  );
}

export default SobreNosotros;
