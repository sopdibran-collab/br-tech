import { site } from "@/config/site";

export const home = {
  hero: {
    h1: "L’air, maîtrisé.",
    sub: "Spécialistes ventilation · Suisse romande",
  },
  audiences: [
    "Particuliers",
    "Architectes",
    "Régies",
    "Entreprises générales",
    "Promoteurs",
    "Industrie",
  ],
  checklistTitle: "Dans l’offre",
  checklist: [
    "Périmètre des travaux et délais, écrits après la visite",
    "SIA, ou Minergie, seulement si le dossier du projet le prévoit",
    "À la réception : mesures de débit, schéma, PV de mise en service",
    "Entretien ensuite, si un contrat est conclu : filtres et débits",
  ],
  why: {
    title: "Travaux de ventilation",
    lead: "Logements, immeubles, bureaux et sites industriels. Siège à Renens.",
    items: [
      {
        title: "Double flux",
        text: "Pose et réglage de monoblocs : insufflation, extraction, récupération de chaleur sur l’air extrait.",
      },
      {
        title: "Gaines",
        text: "Cheminement des gaines, pose des bouches, accès laissé pour l’entretien.",
      },
      {
        title: "Extraction",
        text: "Simple flux lorsque le bâtiment ne se prête pas au double flux.",
      },
      {
        title: "Mise en service",
        text: "Réglage des débits, puis mesures, schéma et PV.",
      },
    ],
  },
  expertise: {
    title: "Installation, double flux, entretien",
    lead: "Réseau neuf ou remplacement, puis suivi des filtres et des débits.",
    items: [
      {
        title: "Installation",
        text: "Monobloc, gaines et bouches. Débits mesurés à la mise en service.",
        href: "/services/installation",
        icon: "flow",
      },
      {
        title: "Double flux",
        text: "Insufflation, extraction et échangeur de chaleur, réglés sur les locaux.",
        href: "/services/double-flux",
        icon: "doubleFlux",
      },
      {
        title: "Maintenance",
        text: "Changement des filtres, contrôle des débits, compte-rendu de passage.",
        href: "/maintenance",
        icon: "filter",
      },
    ],
    allHref: "/services",
    allLabel: "Tous les services",
  },
  method: {
    title: "Du contact à l’entretien",
    lead: "Ordre habituel d’une affaire.",
    steps: [
      {
        title: "Contact",
        text: "Vous indiquez le bâtiment, l’usage et le délai.",
        icon: "clipboard",
      },
      {
        title: "Visite",
        text: "Relevé des locaux, des réseaux déjà en place et des accès pour les gaines.",
        icon: "pin",
      },
      {
        title: "Offre",
        text: "Devis : périmètre, matériel, délais.",
        icon: "building",
      },
      {
        title: "Pose",
        text: "Monobloc ou extraction, gaines, bouches, raccordements.",
        icon: "flow",
      },
      {
        title: "Mise en service",
        text: "Réglage des débits, mesures, schéma et PV.",
        icon: "energy",
      },
      {
        title: "Entretien",
        text: "Filtres et contrôle des débits, au rythme du contrat.",
        icon: "filter",
      },
    ],
    reception:
      "Documents remis à la réception : mesures de débit, schéma, PV de mise en service. Un plan d’entretien peut suivre.",
  },

  team: {
    title: "À propos",
    lead: `BR Tech Sàrl installe et entretient la ventilation depuis Renens, dans les ${site.serviceZone.display}.`,
    href: "/a-propos",
    linkLabel: "Lire la suite",
  },
  faq: {
    title: "Questions fréquentes",
    items: [
      {
        q: "Vous êtes ventiliste ou CVC généraliste ?",
        a: "Ventilation : installation, rénovation, dépannage et entretien. Double flux, extraction, gaines, mise en service.",
      },
      {
        q: "Où intervenez-vous ?",
        a: `BR Tech Sàrl a son siège à Renens (VD), ${site.address.street}, ${site.address.postalCode}, et intervient dans les ${site.serviceZone.display}.`,
      },
      {
        q: "Quelle est la différence entre simple flux et double flux ?",
        a: "Le simple flux extrait l’air vicié et laisse entrer l’air neuf par des entrées. Le double flux insuffle et extrait, en général avec récupération de chaleur sur l’air extrait.",
      },
      {
        q: "Proposez-vous l’entretien après installation ?",
        a: "Oui. Le contrat précise le rythme, le changement des filtres et le contrôle des débits. Chaque passage fait l’objet d’un compte-rendu.",
      },
      {
        q: "Pour qui travaillez-vous ?",
        a: "Particuliers, architectes, régies, entreprises générales, promoteurs et industrie. Nous répondons aussi aux appels d’offres pour la ventilation.",
      },
      {
        q: "Comment obtenir un devis ?",
        a: "Par le formulaire, le téléphone ou l’e-mail. La visite a lieu quand il faut voir le bâtiment. Étude et plans sur demande.",
      },
    ],
  },
  band: {
    title: "Décrire le bâtiment",
    text: "Usage, délai et lieu du chantier. Réponse du lundi au vendredi, de 7h00 à 17h00.",
  },
} as const;
