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

function Autres() {
  return (
    <section>
      <h2>Autres travails</h2>
      <p><strong>Manutentionnaire - ViaPoste - Intérimaire - juillet 2025</strong></p>
      <p>Compétences :</p>
      <p>- Rigueur</p>
      <p>- Réactivité</p>
      <br />
      <p><strong>Employé polyvalent - Boulangerie Marie Blachère - CDD - avril 2025 à juin 2025</strong></p>
      <p>Compétences :</p>
      <p>- Plonge</p>
      <p>- Plaquage de viennoiseries</p>
      <br />
      <p><strong>Employé polyvalent - McDonald's - CDI - mars 2025 à avril 2025</strong></p>
      <p>Compétences :</p>
      <p>- Gestion du stress</p>
      <p>- Travail en équipe</p>
      <p>- Cuisine</p>
      <p>- Plonge</p>
      <p>- Service à table</p>
      <br />
      <p><strong>Employé polyvalent - Epicerie Multi-Services - CDD - septembre 2023 à décembre 2023</strong></p>
      <p>Compétences :</p>
      <p>- Décoration</p>
      <p>- Sens de l'organisation</p>
      <p>- Mise en rayon</p>
      <p>- Facing</p>
      <p>- Réception de commande</p>
      <p>- Passage de commande</p>
      <br />
      <p><strong>Stagiaire - Epicerie Multi-Services - juillet 2022</strong></p>
      <p>Compétences :</p>
      <p>- Mise en rayon</p>
      <p>- Gestion des archives</p>
      <p>- Facing</p>
      <p>- Rangement de la réserve</p>
      <br />
      <p><strong>Stagiaire - Epicerie Multi-Services - décembre 2021</strong></p>
      <p>Compétences :</p>
      <p>- Mise en rayon</p>
      <p>- Réception des commandes</p>
      <p>- Aide au passage de commandes</p>
    </section>
  );
}

function Contact() {
  return (
    <section>
      <h2>Contact</h2>
      <p>Email: <a href="mailto:elo.robert41@gmail.com">elo.robert41@gmail.com</a></p>
      <p>Téléphone: <a href="tel:0777832765" rel="nofollow">07.77.83.27.65</a></p>
    </section>
  );
}

function App() {
  return (
    <main>
      <Header />
      <About />
      <Skills />
      <Formations />
      <Projects />
      <Bénévolat />
      <Autres />
      <Contact />
    </main>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<App />);
