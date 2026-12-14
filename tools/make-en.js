// Génère les pages anglaises (en/) à partir des pages françaises.
// Usage (depuis la racine du dépôt) : node tools/make-en.js .
// Après une modification de texte en français, ajouter la traduction dans `pairs` puis relancer.
const fs = require('fs');
const path = require('path');

const repo = process.argv[2];
const files = ['index.html', 'contact.html', 'projet1.html', 'projet2.html', 'projet3.html', 'projet4.html'];

const pairs = [
  // --- Navigation / commun ---
  [`>Alternance</a>`, `>Work-study</a>`],
  [`>Formation</a>`, `>Education</a>`],
  [`>Projets</a>`, `>Projects</a>`],
  [`>Compétences</a>`, `>Skills</a>`],
  [`Ouvrir ou fermer le menu`, `Open or close the menu`],
  [`Tous droits réservés.`, `All rights reserved.`],
  [`Technologies utilisées`, `Technologies used`],

  // --- Accueil : head + hero ---
  [`Portfolio de Nicolas Lyfoung, étudiant en informatique passionné par le développement web et les nouvelles technologies.`,
   `Portfolio of Nicolas Lyfoung, a computer science student passionate about web development and new technologies.`],
  [`Alternant chez PeopleSpheres · BUT Informatique 3ᵉ année`, `Work-study developer at PeopleSpheres · 3rd-year CS student`],
  [`data-roles="développeur web|curieux d'IA|adepte de DevOps|volleyeur &amp; basketteur|guitariste débutant">développeur web</span>`,
   `data-roles="web developer|AI enthusiast|DevOps fan|volleyball &amp; basketball player|beginner guitarist">web developer</span>`],
  [`En alternance chez PeopleSpheres et en 3ème année de BUT Informatique, je suis passionné par le développement web, les nouvelles technologies et la création d'applications innovantes.`,
   `On a work-study program at PeopleSpheres and in the third year of my computer science degree, I'm passionate about web development, new technologies and building innovative applications.`],
  [`Voir mes projets`, `See my projects`],
  [`Me contacter`, `Contact me`],
  [`Aller à la section Alternance`, `Go to the Work-study section`],

  // --- Accueil : alternance ---
  [`01 — En ce moment`, `01 — Right now`],
  [`En alternance chez PeopleSpheres</h2>`, `Work-study at PeopleSpheres</h2>`],
  [`Depuis le <strong>26 octobre 2026</strong>, je suis en alternance chez <strong>PeopleSpheres</strong>, en parallèle de ma troisième année de BUT Informatique à l'IUT de Montpellier.`,
   `Since <strong>October 26, 2026</strong>, I've been working at <strong>PeopleSpheres</strong> on a work-study program, alongside the third year of my BUT Informatique (a three-year computer science degree) at the IUT of Montpellier.`],
  [`J'y occupe le poste de <strong>Développeur junior R&amp;D</strong> : je corrige des bugs et je développe de nouvelles fonctionnalités, avec Laravel, PostgreSQL et Docker.`,
   `I work there as a <strong>Junior R&amp;D Developer</strong>: I fix bugs and build new features with Laravel, PostgreSQL and Docker.`],
  [`Curieux, autonome et rigoureux, j'aime comprendre comment les choses fonctionnent et aller au bout de mes idées. Travailler sur des projets concrets me motive énormément, surtout quand je peux mêler technique et logique.`,
   `Curious, self-reliant and rigorous, I like to understand how things work and to see my ideas through. Working on real-world projects motivates me a lot, especially when I can combine technique and logic.`],
  [`jours d'alternance chez PeopleSpheres, et ça continue`, `days of work-study at PeopleSpheres, and counting`],
  [`années de BUT Informatique à Montpellier`, `years of computer science studies in Montpellier`],
  [`technologies au quotidien : Laravel, PostgreSQL et Docker`, `technologies I use every day: Laravel, PostgreSQL and Docker`],
  [`mois de contrat en alternance chez PeopleSpheres`, `months of work-study contract at PeopleSpheres`],

  // --- Accueil : formation ---
  [`02 — Parcours`, `02 — Background`],
  [`>Formation</h2>`, `>Education</h2>`],
  [`2023 - Présent`, `2023 - Present`],
  [`>BUT Informatique</h3>`, `>BUT Informatique (Computer Science degree)</h3>`],
  [`Institut Universitaire Technologique de Montpellier`, `Montpellier University Institute of Technology (IUT)`],
  [`Ancien membre actif du Bureau des Étudiants (BDE)`, `Former active member of the student union (BDE)`],
  [`Baccalauréat Général`, `French Baccalauréat (general track)`],
  [`Spécialités : Mathématiques et NSI`, `Majors: Mathematics and Computer Science (NSI)`],
  [`Mention : Assez bien`, `With honours (mention "Assez bien")`],

  // --- Accueil : projet professionnel ---
  [`03 — Et après ?`, `03 — What's next?`],
  [`Projet professionnel envisagé après le BUT`, `My career plan after graduation`],
  [`Après l'obtention de mon BUT Informatique, mon objectif principal est de <strong>travailler pour acquérir de l'expérience professionnelle</strong> et découvrir concrètement les différents domaines du développement. Cette immersion me permettra de mieux comprendre les réalités du métier et d'identifier le type de développement qui me correspond le mieux.`,
   `After graduating, my main goal is to <strong>work and gain professional experience</strong> and discover the different areas of software development first-hand. This immersion will help me better understand the realities of the job and identify the kind of development that suits me best.`],
  [`Je suis particulièrement intéressé par l'exploration de plusieurs domaines : le <strong>développement web</strong> (frontend et backend), le <strong>DevOps</strong> et l'automatisation, ainsi que les <strong>applications utilisant l'intelligence artificielle</strong>. Cette phase d'expérimentation professionnelle sera déterminante pour orienter ma carrière vers la spécialisation qui me passionne le plus.`,
   `I'm particularly interested in exploring several areas: <strong>web development</strong> (frontend and backend), <strong>DevOps</strong> and automation, as well as <strong>applications powered by artificial intelligence</strong>. This period of professional experimentation will be decisive in steering my career towards the specialisation I'm most passionate about.`],
  [`Expérience terrain`, `Hands-on experience`],
  [`Acquérir des compétences en entreprise`, `Build skills in a company setting`],
  [`Explorer & découvrir`, `Explore & discover`],
  [`Tester différents types de développement`, `Try different kinds of development`],
  [`Trouver ma voie`, `Find my path`],
  [`Identifier ma spécialisation idéale`, `Identify my ideal specialisation`],

  // --- Accueil : projets ---
  [`04 — Réalisations`, `04 — Work`],
  [`Mes Projets`, `My Projects`],
  [`data-cursor="Voir"`, `data-cursor="View"`],
  [`Infrastructure Docker`, `Docker Infrastructure`],
  [`Mise en place d'une infrastructure complète de conteneurisation avec Docker pour orchestrer des applications multi-services`,
   `Setting up a complete Docker containerisation infrastructure to orchestrate multi-service applications`],
  [`Site Vitrine Flory Animation`, `Flory Animation Showcase Website`],
  [`Site vitrine Flory Animation`, `Flory Animation Showcase Website`],
  [`Site bilingue d'une compagnie de spectacles de magie et de bulles de savon, refait avec Astro : prestations, devis et avis en ligne.`,
   `Bilingual website for a magic and soap bubble show company, rebuilt with Astro: shows, quotes and reviews online.`],
  [`Stage Chaire Score`, `Chaire Score internship`],
  [`Stage - Chaire Score`, `Internship - Chaire Score`],
  [`Stage - Chaire SCORE`, `Internship - Chaire SCORE`],
  [`Développement d'une application web Python pour automatiser l'analyse de rapports financiers avec IA`,
   `Development of a Python web application that automates the analysis of financial reports with AI`],
  [`>Stage</span>`, `>Internship</span>`],
  [`IA/LLM`, `AI/LLM`],
  [`Voir le projet`, `View project`],

  // --- Accueil : compétences ---
  [`05 — Boîte à outils`, `05 — Toolbox`],
  [`>Compétences</h2>`, `>Skills</h2>`],
  [`Développement Web</h3>`, `Web Development</h3>`],
  [`Programmation</h3>`, `Programming</h3>`],
  [`Base de données</h3>`, `Databases</h3>`],
  [`Outils & DevOps`, `Tools & DevOps`],
  [`Travail d'équipe`, `Teamwork`],

  // --- Accueil : passions ---
  [`06 — Hors écran`, `06 — Off screen`],
  [`Mes passions`, `My passions`],
  [`Ballon de volley passant au-dessus d'un filet`, `Volleyball flying over a net`],
  [`Ballon de basket tiré dans un panier`, `Basketball shot into a hoop`],
  [`Cordes de guitare au-dessus de la rosace`, `Guitar strings over the sound hole`],
  [`<h3>Volley</h3>`, `<h3>Volleyball</h3>`],
  [`<h3>Basket</h3>`, `<h3>Basketball</h3>`],
  [`<h3>Guitare</h3>`, `<h3>Guitar</h3>`],
  [`Un sport où rien ne se gagne seul : lire le jeu, communiquer, couvrir ses coéquipiers.`,
   `A sport where nothing is won alone: reading the game, communicating, covering your teammates.`],
  [`Vitesse, stratégie et précision : l'esprit d'équipe au service de l'action décisive.`,
   `Speed, strategy and precision: team spirit in service of the decisive play.`],
  [`Je m'y suis mis il y a quelques mois : un accord après l'autre, pour exprimer ma créativité autrement.`,
   `I picked it up a few months ago: one chord after another, a different way to express my creativity.`],
  [`↑ survole ou touche pour servir`, `↑ hover or tap to serve`],
  [`↑ survole ou touche pour tirer`, `↑ hover or tap to shoot`],
  [`↑ gratte les cordes (souris ou tap)`, `↑ strum the strings (mouse or tap)`],

  // --- Accueil : footer ---
  [`Travaillons ensemble`, `Let's work together`],
  [`Une idée, un stage, une alternance ou juste envie d'échanger ?`, `An idea, an internship, a job opportunity or just want to chat?`],

  // --- Contact ---
  [`Contactez Nicolas Lyfoung pour vos projets de développement web ou pour toute opportunité professionnelle.`,
   `Get in touch with Nicolas Lyfoung about your web development projects or any professional opportunity.`],
  [`Contactez-moi`, `Get in touch`],
  [`Parlons de votre projet`, `Let's talk about your project`],
  [`Je suis toujours intéressé par de nouveaux projets et opportunités. N'hésitez pas à me contacter pour discuter de vos idées ou pour toute collaboration.`,
   `I'm always interested in new projects and opportunities. Feel free to reach out to discuss your ideas or any collaboration.`],
  [`Localisation`, `Location`],
  [`Nom complet`, `Full name`],
  [`Adresse email`, `Email address`],
  [`>Sujet</label>`, `>Subject</label>`],
  [`Envoyer le message`, `Send message`],
  [`Le message s'ouvre dans votre messagerie, prêt à être envoyé.`, `The message opens in your email client, ready to send.`],

  // --- Pages projet : commun ---
  [`Retour aux projets`, `Back to projects`],
  [`Vue d'ensemble`, `Overview`],
  [`Fonctionnalités principales`, `Key features`],
  [`Défis techniques`, `Technical challenges`],
  [`Compétences développées`, `Skills developed`],
  [`Expérience personnelle`, `Personal experience`],
  [`<h3>Contexte</h3>`, `<h3>Context</h3>`],
  [`Contexte du stage`, `Internship context`],
  [`Points clés`, `Key takeaways`],
  [`Projet suivant`, `Next project`],
  [`Projet précédent`, `Previous project`],
  [`Réaliser un développement d'application`, `Building an application`],
  [`Optimiser des applications`, `Optimising applications`],
  [`Gérer des données`, `Managing data`],
  [`Conduire un projet`, `Leading a project`],
  [`Administration système`, `System administration`],
  [`Créer une interface utilisateur`, `Designing a user interface`],
  [`Collaborer avec un client`, `Working with a client`],
  [`Collaborer au sein d'une équipe`, `Working within a team`],

  // --- Projet 1 : Docker ---
  [`Projet de conteneurisation et orchestration d'applications avec Docker et Docker Compose.`,
   `A project about containerising and orchestrating applications with Docker and Docker Compose.`],
  [`</i> En cours`, `</i> Ongoing`],
  [`Ce projet a permis d'automatiser le déploiement et de garantir la portabilité des environnements de développement à la production.`,
   `This project automated deployment and made environments portable from development to production.`],
  [`Architecture Docker`, `Docker architecture`],
  [`Ce projet a consisté à créer une infrastructure Docker complète pour orchestrer plusieurs services interconnectés. L'objectif était de conteneuriser une application web full-stack avec sa base de données, son serveur web et ses services auxiliaires.`,
   `This project consisted of building a complete Docker infrastructure to orchestrate several interconnected services. The goal was to containerise a full-stack web application along with its database, web server and auxiliary services.`],
  [`Le développement s'est concentré sur trois aspects principaux : la création de Dockerfiles optimisés pour chaque service, la mise en place d'une orchestration avec Docker Compose, et l'implémentation de bonnes pratiques de sécurité et de performance.`,
   `Development focused on three main aspects: writing optimised Dockerfiles for each service, setting up orchestration with Docker Compose, and applying security and performance best practices.`],
  [`Architecture multi-conteneurs avec Docker Compose`, `Multi-container architecture with Docker Compose`],
  [`Images Docker optimisées avec build multi-stage`, `Optimised Docker images using multi-stage builds`],
  [`Gestion des volumes pour la persistance des données`, `Volume management for data persistence`],
  [`Réseau Docker isolé pour la sécurité`, `Isolated Docker network for security`],
  [`Variables d'environnement pour la configuration`, `Environment variables for configuration`],
  [`Healthchecks et restart automatique des services`, `Healthchecks and automatic service restarts`],
  [`Le principal défi était d'optimiser la taille des images Docker tout en maintenant toutes les fonctionnalités nécessaires. J'ai utilisé des techniques de build multi-stage et choisi des images de base minimales (Alpine Linux) pour réduire l'empreinte.`,
   `The main challenge was to reduce the size of the Docker images while keeping every required feature. I used multi-stage build techniques and chose minimal base images (Alpine Linux) to shrink the footprint.`],
  [`La gestion de l'orchestration des services et de leurs dépendances a nécessité une attention particulière pour garantir un démarrage correct et une communication fluide entre les conteneurs.`,
   `Orchestrating the services and their dependencies required particular care to guarantee a correct start-up order and smooth communication between containers.`],
  [`Création de Dockerfiles optimisés`, `Writing optimised Dockerfiles`],
  [`Scripts d'automatisation en Bash`, `Automation scripts in Bash`],
  [`Configuration de services avec YAML`, `Service configuration with YAML`],
  [`Build multi-stage pour images légères`, `Multi-stage builds for lightweight images`],
  [`Mise en cache efficace des layers`, `Efficient layer caching`],
  [`Optimisation des temps de démarrage`, `Start-up time optimisation`],
  [`Volumes Docker pour la persistance`, `Docker volumes for persistence`],
  [`Backup et restore de conteneurs`, `Container backup and restore`],
  [`Gestion des bases de données conteneurisées`, `Managing containerised databases`],
  [`Documentation complète avec README`, `Complete documentation with a README`],
  [`Versionning avec Git et GitFlow`, `Version control with Git and GitFlow`],
  [`CI/CD avec GitHub Actions`, `CI/CD with GitHub Actions`],
  [`Sécurisation des conteneurs`, `Container hardening`],
  [`Gestion des réseaux Docker`, `Docker network management`],
  [`Monitoring et logging centralisé`, `Centralised monitoring and logging`],
  [`Projet personnel réalisé dans le cadre d'une formation DevOps pour améliorer mes compétences en conteneurisation.`,
   `A personal project carried out as part of a DevOps course to improve my containerisation skills.`],
  [`Architecture microservices`, `Microservices architecture`],
  [`Images optimisées et sécurisées`, `Optimised and secure images`],
  [`Orchestration automatisée`, `Automated orchestration`],
  [`Environnements reproductibles`, `Reproducible environments`],

  // --- Projet 2 : alternance PeopleSpheres ---
  [`Alternance PeopleSpheres - Nicolas Lyfoung`, `PeopleSpheres work-study - Nicolas Lyfoung`],
  [`Alternance de Nicolas Lyfoung chez PeopleSpheres : développeur junior R&amp;D sur l'API Laravel et le back-office d'une plateforme RH.`,
   `Nicolas Lyfoung's work-study at PeopleSpheres: junior R&amp;D developer on the Laravel API and back office of an HR platform.`],
  [`Alternance - PeopleSpheres`, `Work-study - PeopleSpheres`],
  [`Alternance en cours`, `Ongoing work-study`],
  [`>Alternance</span>`, `>Work-study</span>`],
  [`Développeur junior R&amp;D sur une plateforme RH : API Laravel, back-office, journal d'activité et sécurité.`,
   `Junior R&amp;D developer on an HR platform: Laravel API, back office, activity log and security.`],
  [`</i> Depuis octobre 2026`, `</i> Since October 2026`],
  [`</i> Développement back-end`, `</i> Back-end development`],
  [`</i> 10 mois`, `</i> 10 months`],
  [`Développeur junior R&amp;D en alternance chez PeopleSpheres, éditeur d'une plateforme RH en ligne. Je travaille sur l'API Laravel et le back-office du produit, au sein d'une équipe Scrum : corrections de bugs, nouvelles fonctionnalités et nettoyage du code.`,
   `Junior R&amp;D developer on a work-study contract at PeopleSpheres, the company behind an online HR platform. I work on the product's Laravel API and back office, in a Scrum team: bug fixes, new features and code cleanup.`],
  [`Depuis le 26 octobre 2026, je fais partie de l'équipe R&amp;D de PeopleSpheres, en parallèle de ma troisième année de BUT Informatique. Je travaille sur un vrai produit utilisé par des entreprises clientes, avec une base de code déjà importante que j'ai dû apprendre à connaître.`,
   `Since 26 October 2026, I have been part of the PeopleSpheres R&amp;D team, alongside the third year of my computer science degree. I work on a real product used by client companies, with a large existing codebase I had to learn my way around.`],
  [`Mon travail est organisé en tickets Jira, planifiés en sprints. Chaque modification passe par plusieurs environnements avant d'arriver chez les clients : test par l'équipe QA, puis préproduction, puis production.`,
   `My work is organised as Jira tickets planned in sprints. Every change goes through several environments before reaching clients: testing by the QA team, then pre-production, then production.`],
  [`Missions principales`, `Main tasks`],
  [`Journal d'activité : savoir qui a modifié quoi dans la configuration`, `Activity log: knowing who changed what in the configuration`],
  [`Correction de failles de sécurité dans l'API`, `Fixing security flaws in the API`],
  [`Fiabilisation de l'export / import de configuration entre environnements`, `Making configuration export / import between environments reliable`],
  [`Corrections de bugs signalés par les clients et l'équipe QA`, `Fixing bugs reported by clients and the QA team`],
  [`Suppression de code, de pages et de permissions devenus inutiles`, `Removing code, pages and permissions that were no longer used`],
  [`Le journal d'activité`, `The activity log`],
  [`Ma plus grosse fonctionnalité. Les administrateurs voulaient savoir qui avait modifié la configuration de leur plateforme, et quand. J'ai ajouté l'enregistrement de l'activité sur de nombreux objets : paramètres globaux, widgets, pages, modèles de page, actualités et centre de délégation.`,
   `My biggest feature. Administrators wanted to know who had changed their platform's configuration, and when. I added activity logging to many objects: global settings, widgets, pages, page templates, news and the delegation centre.`],
  [`J'ai ensuite retravaillé la page qui affiche ce journal, côté API et côté back-office : nouvelle interface, export CSV, activations et désactivations enregistrées comme des actions à part entière, et affichage du vrai nom de la personne à la place d'un compte générique.`,
   `I then reworked the page that displays this log, on both the API and the back office: a new interface, CSV export, activations and deactivations recorded as actions of their own, and the person's real name shown instead of a generic account.`],
  [`Sécurité et fiabilité de l'API`, `API security and reliability`],
  [`J'ai corrigé plusieurs failles de sécurité dans l'API, liées à des contrôles d'accès manquants et à une requête SQL construite à partir de données envoyées par l'utilisateur. J'ai aussi renforcé la validation des données reçues, pour que l'API refuse les valeurs invalides au lieu de planter avec une erreur 500.`,
   `I fixed several security flaws in the API, caused by missing access checks and by an SQL query built from user-supplied data. I also strengthened input validation, so the API rejects invalid values instead of crashing with a 500 error.`],
  [`Autre exemple : une recherche d'utilisateurs contenant « % » ou « _ » renvoyait toute la liste, car ces caractères ont un sens spécial en SQL. Je les échappe maintenant avant d'interroger PostgreSQL.`,
   `Another example: searching for users with "%" or "_" returned the whole list, because these characters have a special meaning in SQL. They are now escaped before querying PostgreSQL.`],
  [`Export / import de configuration`, `Configuration export / import`],
  [`Le back-office permet d'exporter la configuration d'un client (ses champs, leurs règles) pour l'importer ailleurs, par exemple d'un environnement de test vers la production. J'ai corrigé plusieurs cas où cet outil se trompait : des sous-champs recréés comme des champs indépendants, un import qui refusait son propre export, des messages d'erreur tronqués ou peu clairs pour l'utilisateur.`,
   `The back office can export a client's configuration (its fields and their rules) and import it elsewhere, for example from a test environment to production. I fixed several cases where this tool went wrong: subfields recreated as standalone fields, an import that rejected its own export, and error messages that were cut off or unclear to the user.`],
  [`Développement d'une API avec Laravel`, `Building an API with Laravel`],
  [`Fonctionnalités complètes, de l'API au back-office`, `Complete features, from the API to the back office`],
  [`Documentation de l'API avec Swagger`, `API documentation with Swagger`],
  [`Recherche de la cause d'un bug dans un code existant`, `Tracking down the cause of a bug in existing code`],
  [`Nettoyage et suppression de code mort`, `Cleaning up and removing dead code`],
  [`Correction de failles de sécurité`, `Fixing security flaws`],
  [`Administrer des systèmes`, `Administering systems`],
  [`Environnement de développement sous Docker`, `Docker-based development environment`],
  [`Déploiement en QA, préproduction et production`, `Deployment to QA, pre-production and production`],
  [`Authentification avec Keycloak`, `Authentication with Keycloak`],
  [`Requêtes et migrations PostgreSQL`, `PostgreSQL queries and migrations`],
  [`Vues matérialisées PostgreSQL`, `PostgreSQL materialised views`],
  [`Export / import de données de configuration`, `Exporting / importing configuration data`],
  [`Travail en sprints avec la méthode Scrum`, `Working in sprints with Scrum`],
  [`Suivi des tickets dans Jira`, `Tracking tickets in Jira`],
  [`Travailler dans une équipe informatique`, `Working in an IT team`],
  [`Intégration dans une équipe R&amp;D`, `Joining an R&amp;D team`],
  [`Échanges avec l'équipe QA`, `Working with the QA team`],
  [`Rituels Scrum avec toute l'équipe`, `Scrum ceremonies with the whole team`],
  [`Alternance de 10 mois chez PeopleSpheres, commencée le 26 octobre 2026, en parallèle de ma troisième année de BUT Informatique à l'IUT de Montpellier.`,
   `A 10-month work-study contract at PeopleSpheres, which started on 26 October 2026, alongside the third year of my computer science degree at the IUT of Montpellier.`],
  [`Plus de 35 tickets terminés en moins de deux mois`, `More than 35 tickets completed in under two months`],
  [`Un produit utilisé par de vrais clients`, `A product used by real clients`],
  [`Une fonctionnalité livrée de bout en bout`, `A feature delivered end to end`],
  [`Sécurité et qualité du code`, `Security and code quality`],

  // --- Projet 3 : Flory Animation ---
  [`Site vitrine bilingue de Flory Animation, compagnie de spectacles de magie et de bulles de savon, refait avec Astro.`,
   `Bilingual showcase website for Flory Animation, a magic and soap bubble show company, rebuilt with Astro.`],
  [`</i> Site Web`, `</i> Website`],
  [`</i> Refonte en 2026`, `</i> Rebuilt in 2026`],
  [`Site vitrine de Flory Animation, une compagnie familiale de spectacles de magie, de jonglerie et de bulles de savon. Après une première version en 2025, j'ai refait le site avec Astro : il est maintenant bilingue et permet de demander un devis ou de laisser un avis directement en ligne.`,
   `Showcase website for Flory Animation, a family company putting on magic, juggling and soap bubble shows. After a first version in 2025, I rebuilt the site with Astro: it is now bilingual and lets visitors request a quote or leave a review online.`],
  [`data-cursor="Visiter"`, `data-cursor="Visit"`],
  [`Voir le site en ligne`, `Visit the live site`],
  [`Page d'accueil du site Flory Animation`, `Home page of the Flory Animation website`],
  [`Page des prestations du site Flory Animation`, `Shows page of the Flory Animation website`],
  [`Formulaire de demande de devis du site Flory Animation`, `Quote request form of the Flory Animation website`],
  [`Flory Animation propose des spectacles de magie et de bulles de savon pour les enfants, les familles, les entreprises et les mariages, partout en France et à l'international. La première version du site, réalisée en 2025 en HTML, CSS et JavaScript, avait pour but de donner à la compagnie une présence en ligne et de présenter ses spectacles.`,
   `Flory Animation puts on magic and soap bubble shows for children, families, companies and weddings, across France and abroad. The first version of the site, built in 2025 with HTML, CSS and JavaScript, aimed to give the company an online presence and showcase its shows.`],
  [`En 2026, j'ai entièrement refait le site avec le framework Astro. L'objectif : toucher aussi une clientèle étrangère avec une version anglaise, présenter toutes les prestations en détail et transformer les visites en demandes de devis.`,
   `In 2026, I rebuilt the whole site with the Astro framework. The goals: reach foreign clients with an English version, present every show in detail, and turn visits into quote requests.`],
  [`Ce qu'apporte la refonte`, `What the rebuild brings`],
  [`Site généré avec Astro : des pages HTML statiques, rapides à charger`, `Site generated with Astro: static HTML pages that load fast`],
  [`Version anglaise complète, reliée à la version française (hreflang, sitemap bilingue)`, `Full English version, linked to the French one (hreflang, bilingual sitemap)`],
  [`Page Prestations : spectacles, ateliers, déambulation, formules mariage et infos pratiques`, `Shows page: shows, workshops, roaming acts, wedding packages and practical information`],
  [`Formulaire de demande de devis guidé : prestation, date, lieu, public, intérieur ou extérieur`, `Guided quote request form: show, date, place, audience, indoors or outdoors`],
  [`Formulaire pour laisser un avis après un spectacle`, `Form to leave a review after a show`],
  [`Boutons d'appel et de devis toujours à portée de main`, `Call and quote buttons always within reach`],
  [`Mentions légales et politique de confidentialité`, `Legal notice and privacy policy`],
  [`Le site n'a pas de serveur à maintenir : les formulaires de devis et d'avis passent par le service Web3Forms, avec un champ piège contre les robots. Si l'envoi échoue, le site ouvre la messagerie du visiteur avec un e-mail déjà rempli, pour ne perdre aucune demande.`,
   `The site has no server to maintain: the quote and review forms go through the Web3Forms service, with a honeypot field against bots. If sending fails, the site opens the visitor's email app with a pre-filled message, so no request is lost.`],
  [`Pour le référencement, chaque page a ses balises meta et son équivalent dans l'autre langue. Le site décrit la compagnie aux moteurs de recherche avec des données structurées schema.org, et fournit un sitemap et un fichier robots.txt. Les polices sont hébergées sur le site et les images sont optimisées par Astro au moment de la génération.`,
   `For SEO, every page has its own meta tags and its counterpart in the other language. The site describes the company to search engines with schema.org structured data, and provides a sitemap and a robots.txt file. Fonts are self-hosted and images are optimised by Astro at build time.`],
  [`Migration d'un site statique vers Astro`, `Migrating a static site to Astro`],
  [`Composants et mise en page réutilisables`, `Reusable components and layouts`],
  [`Formulaires connectés à un service externe`, `Forms connected to an external service`],
  [`Pages statiques et peu de JavaScript`, `Static pages with little JavaScript`],
  [`Images et polices optimisées`, `Optimised images and fonts`],
  [`SEO multilingue et données structurées`, `Multilingual SEO and structured data`],
  [`Design responsive dans l'univers de la compagnie`, `Responsive design in the company's own style`],
  [`Parcours pensé pour la demande de devis`, `User journey built around the quote request`],
  [`Navigation avec menu déroulant des prestations`, `Navigation with a shows drop-down menu`],
  [`Faire évoluer un site déjà en ligne`, `Evolving a site that is already live`],
  [`Planning et livraison des fonctionnalités`, `Planning and delivering features`],
  [`Gestion des versions avec Git`, `Version control with Git`],
  [`Communication régulière avec le client`, `Regular communication with the client`],
  [`Recueil et analyse des besoins`, `Gathering and analysing requirements`],
  [`Rédaction et traduction des contenus`, `Writing and translating content`],
  [`Projet réalisé en freelance pour Flory Animation, compagnie familiale de spectacles de magie et de bulles de savon. Première version en 2025, refonte en 2026.`,
   `A freelance project for Flory Animation, a family company putting on magic and soap bubble shows. First version in 2025, rebuilt in 2026.`],
  [`Site en ligne, utilisé par un vrai client`, `A live site used by a real client`],
  [`Bilingue français / anglais`, `Bilingual French / English`],
  [`Devis et avis en ligne`, `Online quotes and reviews`],
  [`SEO et performance`, `SEO and performance`],

  // --- Projet 4 : stage Chaire Score ---
  [`Janvier - Mars 2025`, `January - March 2025`],
  [`</i> Application IA`, `</i> AI application`],
  [`</i> 3 mois`, `</i> 3 months`],
  [`Application web en Python pour automatiser l'analyse de rapports financiers et vérifier leur conformité à une réglementation européenne en intégrant de l'IA.`,
   `A Python web application that automates the analysis of financial reports and checks their compliance with a European regulation, using AI.`],
  [`Interface de l'application d'analyse de rapports financiers`, `Interface of the financial report analysis application`],
  [`Ce projet répondait à un besoin concret de la Chaire SCORE, qui réalisait auparavant cette analyse manuellement, un processus long et répétitif compte tenu de la taille des rapports (souvent entre 150 et 600 pages). L'application vise ainsi à optimiser ce travail en le rendant automatique.`,
   `This project met a concrete need of the Chaire SCORE, which previously carried out this analysis by hand, a long and repetitive process given the size of the reports (often between 150 and 600 pages). The application streamlines that work by automating it.`],
  [`Le développement a impliqué l'utilisation majoritaire de Python. Un élément central du projet a été l'intégration d'un Large Language Model (LLM) via une API fournie par l'ISDM de Montpellier.`,
   `Development was done mostly in Python. A central part of the project was integrating a Large Language Model (LLM) through an API provided by the ISDM in Montpellier.`],
  [`Lors de mon stage, j'ai développé une application d'IA innovante permettant d'automatiser l'analyse de conformité réglementaire, remplaçant un processus manuel long et complexe. J'ai relevé plusieurs défis techniques, notamment les limites des modèles de langage et l'optimisation des performances.`,
   `During my internship, I developed an innovative AI application that automates regulatory compliance analysis, replacing a long and complex manual process. I tackled several technical challenges, notably the limits of language models and performance optimisation.`],
  [`En autonomie, j'ai appris et intégré JavaScript, FastAPI et LangChain pour mener à bien ce projet. Cette solution a eu un impact concret en répondant à un besoin métier réel. Ce stage m'a permis de renforcer mes compétences techniques, en gestion de projet et en communication.`,
   `Working independently, I learned and integrated JavaScript, FastAPI and LangChain to complete this project. The solution had a concrete impact by meeting a real business need. The internship strengthened my technical, project management and communication skills.`],
  [`Développement d'une solution d'IA innovante : Automatisation d'un processus métier complexe grâce à une application combinant FastAPI, LangChain et JavaScript.`,
   `Building an innovative AI solution: automating a complex business process with an application combining FastAPI, LangChain and JavaScript.`],
  [`Autonomie et montée en compétences : Apprentissage autodidacte de technologies variées et gestion complète du projet, de la conception à la mise en production.`,
   `Autonomy and upskilling: self-taught learning of various technologies and full ownership of the project, from design to production.`],
  [`Automatisation de l'analyse de conformité réglementaire`, `Automated regulatory compliance analysis`],
  [`Archivage et historique des analyses précédentes`, `Archive and history of previous analyses`],
  [`Interface de modification des questions d'analyse`, `Interface for editing the analysis questions`],
  [`Optimisation des requêtes vers le LLM`, `Optimised requests to the LLM`],
  [`Génération de rapports détaillés`, `Detailed report generation`],
  [`Analyse des besoins pour une application d'automatisation`, `Requirements analysis for an automation application`],
  [`Développement en Python, HTML, CSS et JavaScript`, `Development in Python, HTML, CSS and JavaScript`],
  [`Intégration d'un LLM via API`, `LLM integration through an API`],
  [`Architecture FastAPI et LangChain`, `FastAPI and LangChain architecture`],
  [`Optimisation des requêtes API vers le LLM`, `Optimising API requests to the LLM`],
  [`Évaluation et amélioration des performances`, `Measuring and improving performance`],
  [`Gestion des contraintes de temps et de ressources`, `Managing time and resource constraints`],
  [`Exploitation de données pour l'analyse automatisée`, `Using data for automated analysis`],
  [`Organisation et restitution des données`, `Organising and presenting data`],
  [`Conception d'une base de questions structurée`, `Designing a structured question base`],
  [`Gestion des étapes clés en temps limité`, `Managing key milestones on a tight schedule`],
  [`Documentation complète de l'architecture`, `Complete architecture documentation`],
  [`Intégration dans l'équipe de recherche`, `Integration into the research team`],
  [`Communication avec les différents intervenants`, `Communication with the various stakeholders`],
  [`Présentation des résultats et solutions`, `Presenting results and solutions`],
  [`Stage réalisé au sein de la Chaire Score de l'Université de Montpellier, de janvier à mars 2025. Projet en collaboration avec l'ISDM pour l'accès aux modèles de langage.`,
   `Internship carried out at the Chaire Score of the University of Montpellier, from January to March 2025. Project in collaboration with the ISDM for access to language models.`],
  [`Application web d'automatisation`, `Automation web application`],
  [`Intelligence artificielle appliquée`, `Applied artificial intelligence`],
  [`Optimisation de processus métier`, `Business process optimisation`],
  [`Développement en autonomie`, `Independent development`],
  [`Impact concret sur l'organisation`, `Concrete impact on the organisation`],
];

const escapeRegex = (text) => text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const toRegex = (text) => new RegExp(escapeRegex(text).replace(/\s+/g, '\\s+'), 'g');
const sorted = pairs.slice().sort((a, b) => b[0].length - a[0].length).map(([fr, en]) => ({ fr, en, regex: toRegex(fr), hits: 0 }));

const switchFr = (file) => `<a href="en/${file}" class="navbar-link lang-switch" lang="en" hreflang="en" aria-label="English version">EN</a>`;
const switchEn = (file) => `<a href="../${file}" class="navbar-link lang-switch" lang="fr" hreflang="fr" aria-label="Version française">FR</a>`;
const altFr = (file) => `<link rel="alternate" hreflang="en" href="en/${file}">`;
const altEn = (file) => `<link rel="alternate" hreflang="fr" href="../${file}">`;

fs.mkdirSync(path.join(repo, 'en'), { recursive: true });

for (const file of files) {
  const source = path.join(repo, file);
  let html = fs.readFileSync(source, 'utf8');

  // 1. Page française : sélecteur de langue + lien alternate (une seule fois)
  if (!html.includes('lang-switch')) {
    html = html.replace(/([ \t]*)<li>\s*<a href="pdf\/cv\.pdf"/, (match, indent) => `${indent}<li>${switchFr(file)}</li>\n${match}`);
    html = html.replace(/([ \t]*)(<meta name="viewport"[^>]*>)/, (match, indent, meta) => `${indent}${meta}\n${indent}${altFr(file)}`);
    fs.writeFileSync(source, html);
  }

  // 2. Page anglaise
  let en = html;
  for (const pair of sorted) {
    en = en.replace(pair.regex, () => { pair.hits++; return pair.en; });
  }
  en = en
    .replace('<html lang="fr">', '<html lang="en">')
    .replace(switchFr(file), switchEn(file))
    .replace(altFr(file), altEn(file))
    .replace(/(href|src)="(css|js|img|pdf)\//g, '$1="../$2/');
  fs.writeFileSync(path.join(repo, 'en', file), en);

  // 3. Détection du français restant (texte visible et attributs lisibles)
  const visible = en
    .replace(/<!--[\s\S]*?-->/g, '')
    .replace(/<script[\s\S]*?<\/script>/g, '')
    .replace(/<[^>]+>/g, (tag) => (tag.match(/(?:alt|aria-label|content|placeholder|data-roles|data-cursor)="[^"]*"/g) || []).join(' '));
  visible.split(/\r?\n/).forEach((line) => {
    const text = line.trim();
    if (/[éèêëàâùûçôîï]|\b(les|des|une|pour|avec|dans|sur|mes|mon)\b/i.test(text)) console.log(`[reste FR] ${file}: ${text}`);
  });
}

sorted.filter((pair) => pair.hits === 0).forEach((pair) => console.log(`[non trouvé] ${pair.fr.slice(0, 90)}`));
console.log('Terminé.');
