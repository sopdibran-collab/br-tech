import { site } from "@/config/site";
import type { ServicePageContent } from "@/content/types";

export const maintenancePage: ServicePageContent = {
  path: "/maintenance",
  title: "Entretien VMC Suisse romande",
  description: `Entretien de VMC dans les ${site.serviceZone.display}, depuis Renens. Contrats, filtres, débits, nettoyage de gaines.`,
  h1: "Maintenance et entretien de VMC",
  lead: `Changement des filtres, contrôle des débits, hygiène des gaines. BR Tech Sàrl tient des contrats d’entretien depuis Renens, dans les ${site.serviceZone.display}.`,
  serviceName: "Maintenance et entretien de VMC",
  contactType: "maintenance",
  includeLausanne: true,
  audience: {
    professionals:
      "Planning des passages, filtres, débits, compte-rendu par bâtiment.",
    individuals:
      "En logement, le contrat indique à quel rythme les filtres sont changés et si les débits sont mesurés.",
  },
  sections: [
    {
      title: "Contrat",
      answer:
        "Le contrat fixe le rythme des passages et la liste de ce qui est contrôlé : filtres, bouches, débits.",
      body: "Sans passage, les filtres s’encrassent et les débits baissent. Le périmètre écrit est le même type de document pour une régie et pour un logement.",
    },
    {
      title: "Fréquence",
      answer:
        "Il n’existe pas une fréquence légale unique. Le rythme vient du fabricant et du contrat. En logement, le passage filtres est souvent annuel.",
      body: "Un local poussiéreux, un usage continu ou un dossier plus exigeant rapprochent les passages. La consigne du fabricant est recopiée dans le contrat.",
    },
    {
      title: "Contrôles",
      answer:
        "Filtres, bouches, débits. L’hygiène des gaines concerne l’air qui circule, pas le ménage des locaux.",
      body: "Selon le contrat : contrôle visuel, remplacement ou nettoyage des filtres, relevé de débits si prévu, notes écrites. Le nettoyage des gaines est inclus ou chiffré à part.",
    },
    {
      title: "Compte-rendu",
      answer:
        "Rendez-vous, passage, compte-rendu. Suite éventuelle : pièce, nettoyage de gaine, dépannage.",
      body: "Le compte-rendu note ce qui a été fait et ce qui reste ouvert. Une panne suit la page Dépannage.",
    },
    {
      title: "Normes et contrat",
      answer:
        "La fréquence n’est pas fixée par une norme unique. Le contrat et la notice du fabricant priment.",
      body: "La SIA 382/1, la SIA 382/5 en habitation et la SIA 180 aident à lire les débits et l’humidité quand le dossier s’y réfère. Elles ne remplacent pas le contrat d’entretien.",
    },
  ],
  faq: [
    {
      q: "À quelle fréquence entretenir une VMC en Suisse ?",
      a: "Il n’existe pas une fréquence légale unique. Le rythme est fixé par le fabricant et par le contrat. En logement, le passage filtres est souvent annuel.",
    },
    {
      q: "Faut-il un contrat d’entretien après l’installation ?",
      a: "Un suivi tient les débits, les filtres et l’état des gaines. BR Tech propose ce contrat après l’installation. Le contenu et le rythme sont écrits dedans.",
    },
    {
      q: "Le nettoyage des conduits fait-il partie de la ventilation ?",
      a: "Le nettoyage des gaines porte sur le réseau d’air, pas sur les sols ou les vitres. Il est inclus au contrat ou chiffré à part, selon l’encrassement.",
    },
  ],
  related: [
    { label: "Installation", href: "/services/installation" },
    { label: "VMC double flux", href: "/services/double-flux" },
    { label: "Demander un devis", href: "/contact?type=maintenance" },
  ],
  band: {
    title: "Un contrat d’entretien",
    text: "Indiquez le nombre de monoblocs ou de logements, et l’accès au local technique.",
  },
};
