// app.js
function Header() {
  return (
    <header>
        <h1>Eloise Robert</h1>
        <p>🚀 Développeuse Web passionnée - Disponible avril 2026</p>
        <p>✅ Ce que j'apporte :</p>
        <p>- Sites web performants et responsives</p>
        <p>- Expérience client réelle (e-commerce, vitrine, association)</p>
        <p>- Stack technique : HTML/CSS/JS/Node.JS et React</p>
        <p>- Capacité à livrer des projets complets</p>
        <p>🎯 Ce que je recherche :</p>
        <p>Alternance dans une PME dynamique pour contribuer à vos projets web (Dans les alentours de Beaugency, Blois ou Orléans)</p>
    </header>
  );
}

function About() {
  return (
    <section>
      <h2>À propos</h2>
      <p>Passionnée de développement web, je bosse avec HTML, CSS, JS, React et Node.JS.</p>
    </section>
  );
}

function PostLinkedin() {
  return (
    <section>
      <h2>Mon dernier post Linkedin</h2>
      <div className="linkedin-embed">
        <iframe 
          src="https://www.linkedin.com/embed/feed/update/urn:li:share:7377667405545910272?collapsed=1" 
          title="Post intégré" 
          allowFullScreen
        ></iframe>
      </div>
    </section>
  );
};

function Skills() {
  const skills = ["HTML", "CSS", "JavaScript", "React", "Node JS"];
  return (
    <section>
      <h2>Compétences</h2>
      <ul>{skills.map(s => <li key={s}>{s}</li>)}</ul>
    </section>
  );
}

function Formations() {
  return (
    <section>
      <h2>Formations</h2>
      <p><strong>La Fabrique Numérique du 41 - CCI centre - octobre 2025 à avril 2027</strong></p>
      <p>Titre professionnel de niveau 5 (équivalent à bac+2) de Développeur web et Web mobile.</p>
      <br />
      <p><strong>CNED - bac professionnel Méter Relation Client - septembre 2020 à juillet 2022</strong></p>
      <p>J'ai dû arrêter au cours de l'année de première à cause de soucis de santé.</p>
    </section>
  );
};

function Projects() {
  return (
    <section>
      <h2>Projets</h2>
        <p><strong>Elec'Rénov - juillet 2025</strong></p>
        <p>Fait avec : HTML / CSS / JavaScript</p>
        <p>Site web fictif réalisé dans le cadre de ma formation à la Fabrique du Numérique 41.</p>
        <p>L'exercice consistait à créer une présence en ligne pour un artisan local.</p>
        <p>Site full responsive</p>
        <p>Site internet hébergé avec Github Pages.</p>
        <p><a href="https://elo41flo.github.io/elo41flo.github.io-elecrenov/">Voir Elec'Rénov</a></p>
        <br />
        <p><strong>Encre & Art - juillet 2025</strong></p>
        <p>Fait avec : HTML / CSS / JavaScript</p>
        <p>Site fictif réalisé dans le cadre de ma formation à la Fabrique du Numérique 41.</p>
        <p>L'exercice consistait à devoir créer un site web complet sur le thème d'un évènement culturel.</p>
        <p>J'ai choisis de partir sur un évènement de tatouage.</p>
        <p>Site full responsive.</p>
        <p>Site internet hébergé avec Github Pages.</p>
        <p><a href="https://elo41flo.github.io/encre-art/">Voir Encre & Art</a></p>
        <br />
        <p><strong>Fleur de Pau - février 2025 à avril 2025</strong></p>
        <p>J'ai fait le site web d'une amie pour sa micro-entreprise, elle souhaitait un site web e-commerce.</p>
        <p>J'ai utilisé HTML / CSS / JavaScript pour le front-end et j'ai utilisé Node.JS pour le back-end.</p>
        <p>Je lui ai fait une interface simple et sobre, avec une interface administrateur pour qu'elle puisse ajouté, supprimé et modifié les produits qu'elle voulais vendre.</p>
        <p>J'ai créer une interface de connexion / inscription avec l'aide de Firebase.</p>
        <p>J'ai également intégré quelques API comme Firebase (pour la base de donnée), Paypal (pour l'intégration d'un mode de paiement), Mondial Relay (pour qu'elle puisse envoyé les colis partout en France pour pas trop chère de frais d'envoi) et Mailjet (pour que la gestion des mails soient plus simple côté utilisateur comme du côté de la gérante.</p>
        <p>J'ai fait un site responsive design, ce qui permet que le site soit utilisable sur téléphone, tablette et pc de façon ergonomique.</p>
        <p>Site internet hébergé avec Vercel.</p>
        <p><a href="https://www.fleurdepau.fr">Voir Fleur de Pau</a></p>
        <br />
        <p><strong>Portfolio - mars 2024 à aujourd'hui</strong></p>
        <p>Fait avec HTML / CSS / JavaScript</p>
        <p>Mon site web portfolio.</p>
        <p>Site full responsive.</p>
        <p>Site internet hébergé avec Netlify.</p>
        <p><a href="https://portfolio-codeuronline.netlify.app/">Voir Portfolio</a></p>
        <br />
      <p><a href="https://github.com/elo41flo">Voir mes autres projets sur GitHub</a></p>
    </section>
  );
}

function Bénévolat() {
  return (
    <section>
      <h2>Bénévolats</h2>
      <p><strong>Bénévole - Comme tu veux - février 2025 à juin 2025</strong></p>
      <p>Association sur la base de dons et redistribuer par lots pour 1€ symbolique.</p>
      <p>J'aidé en boutique, au rangement et au tri des dons.</p>
      <br />
      <p><strong>Bénévole - Art et Mise - janvier 2023 à octobre 2024</strong></p>
      <p>Association d'art.</p>
      <p>J'ai participé à l'organisation des portes ouvertes et différents évènements comme des vernissages.</p>
      <p>J'ai également créer un site web pour l'assocation.</p>
    </section>
  );
};

function MapCV() {
  React.useEffect(() => {
    const map = L.map("map-cv").setView([47.59, 1.52], 11);

    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OSM</a>',
    }).addTo(map);

    const jobs = [
      { coords: [47.713038, 1.507318], label: "ViaPoste - Mer - Intérim - Juillet 2025 <br> Rigueur <br> Réactivité" },
      { coords: [47.819071, 1.640989], label: "Marie Blachère - Messas - CDD - Avril 2025 à Juin 2025 <br> Plonge <br> Plaquage de viennoiseries" },
      { coords: [47.76688, 1.61284], label: "McDonald's - Tavers - CDI - Mars 2025 à Avril 2025 <br> Service à table <br> Plonge <br> Cuisine <br> Gestion du stress <br> Travail en équipe" },
      { coords: [47.796975, 1.523960], label: "Epicerie Multi-Services - Josnes - CDD - Septembre 2023 à Décembre 2023 <br> Décoration <br> Sens de l'organisation <br> Mise en rayon <br> Facing <br> Réception de commandes <br> Passage de commande" },
      { coords: [47.796940, 1.523925], label: "Epicerie Multi-Services - Josnes - Stage - Juillet 2022 <br> Mise en rayon <br> Gestion des archives" },
      { coords: [47.796900, 1.523900], label: "Epicerie Multi-Services - Josnes - Stage - Décembre 2021 <br> Mise en rayon <br> Commerce <br> Facing <br> Vente" },
    ];

    jobs.forEach(job =>
      L.marker(job.coords).addTo(map).bindPopup(`<b>${job.label}</b>`)
    );
  }, []);

  return <div id="map-cv"></div>;
}

function Contact() {
  return (
    <section>
      <h2>Contact</h2>
      <p>Email: <a href="mailto:elo.robert41@gmail.com">elo.robert41@gmail.com</a></p>
      <p>Téléphone: <a href="tel:0777832765" rel="nofollow">07.77.83.27.65</a></p>
      <a class="libutton" href="https://www.linkedin.com/comm/mynetwork/discovery-see-all?usecase=PEOPLE_FOLLOWS&followMember=eloise-robert-0b36902a6" target="_blank">Suis-moi sur LinkedIn</a>
    </section>
  );
}

function App() {
  return (
    <main>
      <Header />
      <About />
      <PostLinkedin />
      <Skills />
      <Formations />
      <Projects />
      <Bénévolat />
      <MapCV />
      <Contact />
    </main>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<App />);