import { site } from "@/config/site";
import type { ServicePageContent } from "@/content/types";

export const servicesHub = {
  title: "Services de ventilation",
  description: `Installation, VMC double flux et dépannage à Renens et dans les ${site.serviceZone.display}. Entretien des filtres et contrôle des débits.`,
  h1: "Installation, double flux et dépannage",
  lead: `BR Tech Sàrl étudie, pose et dépanne la ventilation depuis Renens, dans les ${site.serviceZone.display}. Installation, VMC double flux et dépannage. L’entretien est un contrat séparé.`,
  live: [
    {
      title: "Installation",
      href: "/services/installation",
      text: "Monobloc, gaines et bouches, en neuf ou en remplacement. Débits mesurés à la mise en service.",
      icon: "flow",
    },
    {
      title: "VMC double flux",
      href: "/services/double-flux",
      text: "Insufflation, extraction et récupération de chaleur. Débits réglés selon les locaux.",
      icon: "doubleFlux",
    },
    {
      title: "Dépannage",
      href: "/services/depannage",
      text: "Diagnostic, réparation de gaines ou de bouches, remise en service. Le délai est fixé après le diagnostic.",
      icon: "wrench",
    },
  ],
  later: [
    {
      title: "Remplacement / rénovation",
      href: "/contact?type=renovation",
      text: "Reprise d’une installation existante. Décrivez le bâtiment et ce qui est déjà en place.",
      icon: "building",
    },
    {
      title: "Simple flux / extraction",
      href: "/contact?type=extraction",
      text: "Extraction de l’air vicié lorsque le bâtiment ne se prête pas au double flux.",
      icon: "flow",
    },
    {
      title: "Étude / devis / planification",
      href: "/contact?type=etude",
      text: "Analyse du besoin, plans et devis, avant la pose.",
      icon: "clipboard",
    },
    {
      title: "Nettoyage de conduits",
      href: "/contact?type=nettoyage",
      text: "Nettoyage des gaines, chiffré à part ou inclus dans le contrat d’entretien.",
      icon: "filter",
    },
    {
      title: "Réparation conduits / bouches",
      href: "/contact?type=reparation",
      text: "Gaines et bouches remises en état après diagnostic.",
      icon: "wrench",
    },
  ],
  maintenance: {
    title: "Maintenance",
    href: "/maintenance",
    text: "Contrat : rythme des passages, filtres, contrôle des débits, compte-rendu.",
    icon: "filter",
  },
  band: {
    title: "Demander un devis",
    text: "Précisez le bâtiment et le travail : pose, double flux, dépannage ou entretien.",
  },
} as const;

export const installationPage: ServicePageContent = {
  path: "/services/installation",
  title: "Installateur ventilation Suisse romande",
  description: `Pose de ventilation à Renens et dans les ${site.serviceZone.display} : gaines, bouches, monobloc, mesures de débit. Devis après visite.`,
  h1: "Installation de ventilation à Renens et en Suisse romande",
  lead: `Pose de réseaux neufs ou en remplacement : monobloc double flux ou extraction, gaines, bouches, réglage des débits à la mise en service. BR Tech Sàrl intervient depuis Renens, dans les ${site.serviceZone.display}, pour des logements, des immeubles, des bureaux et des sites industriels. Le devis suit la visite.`,
  serviceName: "Installation de ventilation",
  contactType: "installation",
  includeLausanne: true,
  audience: {
    professionals:
      "Pose selon le cahier des charges : monobloc, gaines, bouches. À la réception : mesures de débit, schéma et PV.",
    individuals:
      "En logement : visite, devis, pose du réseau et réglage des débits. Le périmètre est écrit avant le début des travaux.",
  },
  sections: [
    {
      title: "Réseau",
      answer:
        "Caisson ou monobloc, gaines, bouches d’extraction et d’insufflation. Simple flux ou double flux, selon le bâtiment et le dossier.",
      body: "Les débits, le chemin des gaines et l’accès pour l’entretien viennent du relevé et du cahier des charges. Le cas avec récupération de chaleur est détaillé sur la page VMC double flux.",
    },
    {
      title: "Visite, pose, réception",
      answer:
        "Contact, visite technique, offre écrite, pose, mise en service, puis entretien si un contrat est conclu.",
      body: "L’offre décrit le périmètre, les hypothèses et le planning. Sur le chantier : pose du réseau, raccordements, accès conservés pour la maintenance. À la réception : mesures de débit, schéma et PV de mise en service.",
    },
    {
      title: "Normes du dossier",
      answer:
        "SIA ou Minergie, quand le dossier du projet le prévoit.",
      body: "Les dossiers de ventilation renvoient en pratique à la SIA 382/1, à la SIA 180 (humidité et climat intérieur) et, en habitation, à la SIA 382/5. Nous suivons ce que le cahier des charges retient.",
    },
    {
      title: "Documents de réception",
      answer: "Mesures de débit, schéma, PV de mise en service.",
      body: `Siège : ${formatAddressInline()}, Renens. Un plan d’entretien peut être proposé après la réception.`,
    },
  ],
  faq: [
    {
      q: "Quelle norme suisse concerne la ventilation des logements ?",
      a: "Les dossiers d’habitation renvoient en pratique à la SIA 382/5, avec la SIA 382/1 et la SIA 180 pour l’humidité et le climat intérieur. Nous appliquons ce que le cahier des charges retient.",
    },
    {
      q: "Où intervenez-vous pour une installation ?",
      a: `Depuis Renens, dans les ${site.serviceZone.display}.`,
    },
    {
      q: "Une régie ou un immeuble peut-il demander un devis ventilation ?",
      a: "Oui. Le devis suit la compréhension du besoin, et une visite si le bâtiment doit être vu. Étude et plans sur demande.",
    },
  ],
  related: [
    { label: "Tous les services", href: "/services" },
    { label: "VMC double flux", href: "/services/double-flux" },
    { label: "Dépannage", href: "/services/depannage" },
    { label: "Maintenance", href: "/maintenance" },
  ],
  band: {
    title: "Chiffrer une installation",
    text: "Lieu du chantier, type de bâtiment, neuf ou remplacement.",
  },
};

function formatAddressInline() {
  return `${site.address.street}, ${site.address.postalCode}`;
}

export const doubleFluxPage: ServicePageContent = {
  path: "/services/double-flux",
  title: "VMC double flux Suisse romande",
  description: `Pose et réglage de VMC double flux (monobloc, récupération de chaleur) dans les ${site.serviceZone.display}, depuis Renens.`,
  h1: "VMC double flux en Suisse romande",
  lead: `Une VMC double flux insuffle l’air neuf et extrait l’air vicié. Un échangeur récupère la chaleur de l’air extrait. BR Tech Sàrl pose et règle ces monoblocs depuis Renens, dans les ${site.serviceZone.display}, pour des logements, des immeubles et des bureaux. Le gain dépend du bâtiment et de la pose.`,
  serviceName: "Installation de VMC double flux",
  contactType: "double-flux",
  includeLausanne: true,
  audience: {
    professionals:
      "Débits et récupération de chaleur selon les plans. Offre, pose, mesures à la mise en service.",
    individuals:
      "Air neuf insufflé, air vicié extrait, chaleur reprise sur l’extrait. Le résultat dépend de l’étanchéité du logement et du réglage des débits.",
  },
  sections: [
    {
      title: "Simple flux ou double flux",
      answer:
        "Le simple flux extrait l’air vicié et laisse entrer l’air neuf par des entrées. Le double flux insuffle et extrait, en général avec récupération de chaleur sur l’air extrait.",
      body: "Le choix dépend de l’étanchéité du bâtiment, des débits demandés et du cahier des charges. L’option retenue est écrite dans l’offre. Si la hauteur de faux plafond, l’accès ou le local technique empêchent le double flux, une extraction seule peut être chiffrée.",
    },
    {
      title: "Récupération de chaleur",
      answer:
        "Un double flux avec récupération de chaleur réduit les pertes liées au renouvellement d’air par rapport à une extraction sans récupération. Le gain dépend de l’installation et du bâtiment.",
      body: "Le caisson ne fait pas le résultat à lui seul : le dimensionnement, l’étanchéité des gaines et les débits mesurés à la mise en service comptent autant. Sur un dossier Minergie, la ventilation suit le cahier des charges du projet. Les exigences cantonales sont celles du dossier.",
    },
    {
      title: "Bâtiments",
      answer:
        "Logement, immeuble ou petits bureaux : les débits suivent les locaux et l’usage.",
      body: "Le monobloc, le diamètre des gaines et l’emplacement des bouches dépendent des volumes et de l’accès pour changer les filtres.",
    },
    {
      title: "Mise en service",
      answer:
        "Pose des réseaux et du monobloc, équilibrage des débits, mesures, schéma, PV.",
      body: "Contact, visite ou lecture des plans, offre, pose, puis mesures. Le planning s’appuie sur le relevé.",
    },
    {
      title: "Habitation",
      answer:
        "En habitation, les dossiers renvoient en pratique à la SIA 382/5. La SIA 382/1 et la SIA 180 interviennent selon le projet.",
      body: "Nous appliquons les références que le cahier des charges retient.",
    },
    {
      title: "Entretien",
      answer: "Les filtres et les débits se tiennent par des passages réguliers.",
      body: "Un filtre encrassé fait chuter le débit. Le rythme est celui du fabricant et du contrat. Détail sur la page Maintenance.",
    },
  ],
  faq: [
    {
      q: "Quelle est la différence entre VMC simple flux et double flux ?",
      a: "Le simple flux extrait l’air vicié et laisse entrer l’air neuf par des entrées. Le double flux insuffle et extrait, en général avec récupération de chaleur sur l’air extrait.",
    },
    {
      q: "La VMC double flux améliore-t-elle l’efficacité énergétique ?",
      a: "Un double flux avec récupération de chaleur réduit les pertes liées au renouvellement d’air par rapport à une extraction sans récupération. Le gain dépend de l’installation et du bâtiment.",
    },
    {
      q: "Quelle norme suisse s’applique à la VMC en habitation ?",
      a: "Les dossiers d’habitation renvoient en pratique à la SIA 382/5. La SIA 382/1 et la SIA 180 (humidité, climat intérieur) complètent selon le projet.",
    },
    {
      q: "À quelle fréquence entretenir une VMC en Suisse ?",
      a: "Il n’existe pas une fréquence légale unique. Le rythme est fixé par le fabricant et par le contrat d’entretien. En logement, le passage filtres est souvent annuel.",
    },
  ],
  related: [
    { label: "Installation", href: "/services/installation" },
    { label: "Maintenance", href: "/maintenance" },
    { label: "Demander un devis", href: "/contact?type=double-flux" },
  ],
  band: {
    title: "Chiffrer un double flux",
    text: "Logement, immeuble ou bureaux. Visite si les plans ne suffisent pas à poser le monobloc et les gaines.",
  },
};
