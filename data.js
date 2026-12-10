/* =========================================================
   DONNÉES DU PORTFOLIO – c'est ici que vous modifiez le contenu
   (utilisé par index.html ET projet.html)
   ========================================================= */

// Compétences : [nom, icône, abréviation de secours]
// icône = classe Devicon, URL d'image, ou '' (affiche l'abréviation)
const SI = 'https://cdn.simpleicons.org/'; // logos Simple Icons
const SKILLS = [
  { group: 'Création de sites web (partie visible)', items: [
    ['HTML5', 'devicon-html5-plain', 'H5'], ['CSS3', 'devicon-css3-plain', 'C3'],
    ['JavaScript', 'devicon-javascript-plain', 'JS'], ['Wix', SI + 'wix/0b1b3a', 'Wx'] ] },
  { group: 'Programmation (partie serveur)', items: [
    ['PHP', 'devicon-php-plain', 'PHP'], ['Java', 'devicon-java-plain', 'Jv'] ] },
  { group: 'Bases de données (stockage des informations)', items: [
    ['MySQL', 'devicon-mysql-plain', 'My'], ['PostgreSQL', 'devicon-postgresql-plain', 'Pg'],
    ['Oracle SQL', 'devicon-oracle-original', 'Or'], ['PL/SQL', '', 'PL'] ] },
  { group: 'Qualités professionnelles', items: [
    ['Relation client', '', '🤝'], ['Communication', '', '💬'], ['Travail en équipe', '', '👥'],
    ['Rigueur', '', '✔'], ['Autonomie', '', '🧭'], ['Adaptabilité', '', '🔄'], ['Gestion de caisse', '', '🧾'], ['Bureautique', '', '🗂'] ] },
  { group: 'Outils & plateformes', items: [
    ['Oracle APEX', '', 'Ap'], ['TOAD', '', 'Td'], ['pgAdmin', '', 'pA'],
    ['IntelliJ IDEA', 'devicon-intellij-plain', 'IJ'], ['MAMP', '', 'Mp'], ['Git', 'devicon-git-plain', 'Gt'] ] }
];

// Projets. image = capture ('img/xxx.jpg'), '' = visuel par défaut ; images = galerie [] ;
// github = lien du dépôt GitHub (« Voir le projet »), report = rapport PDF à télécharger (dossier rapports/),
// demo = lien en ligne ('' = bouton masqué). Un champ vide masque son bouton.
// context / role / features : sections masquées si vides
const GH = 'https://github.com/dimbyanwell-gif/Project.git'; 
const PROJECTS = [
  { slug: 'supercar', cat: 'scolaire', label: 'Projet scolaire', title: 'SuperCar', image: 'img/supercar.svg', images: [], demo: '',
    github: GH , report: '',
    text: "Site web pour un concessionnaire automobile : les clients parcourent les véhicules, demandent un essai en ligne, et l'équipe gère le tout depuis un espace d'administration.",
    context: "Réalisé en BTS SIO option SLAM (MCCI Business School) pour SuperCar, société mauricienne de vente de véhicules neufs et reconditionnés. L'objectif : améliorer sa visibilité en ligne et gérer les demandes d'essai des clients.",
    role: "Développeur principal : conception de la base de données, développement Front-End et Back-End, tests et déploiement, selon une méthodologie agile avec des itérations régulières.",
    features: ["Galerie de véhicules filtrable par marque et fiche détaillée de chaque voiture", "Page services, formulaire de demande d'essai et page de contact", "Back-office : CRUD des voitures et des services, approbation ou refus des demandes d'essai, statistiques recalculées automatiquement", "Sécurité : requêtes préparées, protection XSS (htmlspecialchars), pages admin protégées par session", "Déploiement sur AlwaysData (FileZilla, phpMyAdmin) et tests multi-navigateurs / responsive"],
    tech: ['PHP', 'MySQL / MariaDB', 'HTML', 'CSS', 'JavaScript'] },
  { slug: 'vms', cat: 'scolaire', label: 'Projet scolaire', title: 'VMS – Voucher Management System', image: 'img/vms.svg', images: [], demo: '',
    github: GH , report: 'rapports/Rapport_VMS.pdf',
    text: "Logiciel de gestion des bons cadeaux : demande, validation, émission d'un bon avec QR code, puis utilisation sécurisée en magasin (sans risque de double usage).",
    context: "Projet de développement logiciel 2025-2026 (RP2). Il automatise le cycle de vie des bons cadeaux, de la demande à l'utilisation en magasin, et limite les risques de fraude par double utilisation.",
    role: "",
    features: ["Architecture MVC avec interfaces FXML", "Workflow d'approbation multi-niveaux : demande, paiement, approbation", "Génération de vouchers uniques avec QR code / code-barres, export PDF et envoi par email", "Redemption en magasin avec prévention de la double utilisation et historique complet", "Gestion des rôles : administrateur siège, manager, agent / comptable, superviseur magasin", "Modules clients, demandes, vouchers, magasins, utilisateurs et tableau de bord"],
    tech: ['JavaFX 17', 'PostgreSQL', 'MVC'] },
  { slug: 'trading', cat: 'perso', label: 'Projet personnel', title: 'Trading Automatisées', image: 'img/trading.svg', images: [], demo: '',
    github: GH , report: 'rapports/Rapport_Trading.pdf',
    text: "Une série d'outils pour les marchés financiers, du plus simple au plus avancé : un calculateur de gain/perte, un robot qui repère des signaux d'achat/vente, puis un assistant qui combine analyse automatique et intelligence artificielle.",
    context: "Projet personnel né de mon intérêt pour les marchés financiers : estimer rapidement le gain ou la perte d'une position avant de la prendre.",
    role: "Conception et développement complets, de l'interface aux calculs.",
    features: [], tech: ['Python'] }, // À compléter : fonctionnalités détaillées
  { slug: 'atm', cat: 'perso', label: 'Projet personnel', title: 'ATM – Distributeur bancaire', image: 'img/atm.svg', images: [], demo: '',
    github: GH , report: 'rapports/Rapport_ATM.pdf',
    text: "Simulation d'un distributeur de billets : identification, consultation du solde, retrait et dépôt.",
    context: "", role: "Conception et développement complets.", features: [], tech: ['Python'] }, // À vérifier : technologie, fonctionnalités
  { slug: 'payroll', cat: 'stage', label: 'Projet de stage · CIEL Textile', title: 'Payroll System', image: 'img/payroll.svg', images: [], demo: '',
    github: GH , report: 'rapports/Rapport_Payroll.pdf',
    text: "Application web de gestion de la paie des employés, réalisée pendant mon stage en entreprise.",
    context: "Réalisé pendant mon stage de six semaines au service informatique de CIEL Textile (Floréal), encadré par un développeur logiciel.",
    role: "Stagiaire développeur Full Stack : développement de l'application et traitement des données.",
    features: ["Application web développée avec Oracle APEX", "Base de données et traitements en SQL / PL/SQL", "Manipulation et traitement des données avec Oracle et TOAD"],
    tech: ['Oracle APEX', 'SQL / PL/SQL', 'TOAD'] },
  { slug: 'kot-robert', cat: 'stage', label: 'Projet de stage · Kot Robert', title: 'Site de commande Kot Robert', image: 'img/kot-robert.svg', images: [], demo: '',
    github: GH , report: 'rapports/Rapport_Kot_Robert.pdf',
    text: "Site de commande en ligne pour un restaurant : le client choisit ses plats, compose son panier et envoie sa commande par WhatsApp.",
    context: "Projet de digitalisation du restaurant Kot Robert (Quatre-Bornes, Maurice), mené par une équipe de quatre stagiaires répartis sur quatre modules. Le site de commande est le module 4.",
    role: "Conception du modèle de données, Front-End, Back-End, base MySQL et déploiement du site de commande.",
    features: ["Consultation du menu et composition du panier", "Commande envoyée directement par WhatsApp (lien wa.me)", "Panneau d'administration pour gérer le contenu", "Back-end PHP sécurisé (PDO, requêtes préparées) et upload d'images optimisées avec PHP GD", "Hébergement mutualisé AlwaysData, front-end en JavaScript vanilla"],
    tech: ['HTML5', 'CSS3', 'JavaScript', 'PHP (PDO)', 'MySQL'] }
];
