import { site } from "@/config/site";
import type { ServicePageContent } from "@/content/types";

export const depannagePage: ServicePageContent = {
  path: "/services/depannage",
  title: "Dépannage ventilation Renens",
  description:
    "Dépannage de ventilation à Renens : diagnostic et remise en service du réseau d’air. BR Tech Sàrl.",
  h1: "Dépannage de ventilation à Renens",
  lead: `Diagnostic et remise en service depuis le siège de Renens (${site.address.street}). Réparation de gaines et de bouches, ou devis de remplacement si le monobloc est en cause. Le délai est fixé après le diagnostic. Zone : ${site.serviceZone.display}.`,
  serviceName: "Dépannage de ventilation",
  contactType: "depannage",
  includeLausanne: true,
  audience: {
    professionals:
      "Relevé du caisson, des gaines et des bouches, puis réparation ou devis de remplacement. Constat écrit.",
    individuals:
      "Visite, recherche de la panne, réparation ou devis si l’appareil est à remplacer. Le délai est fixé après le diagnostic.",
  },
  sections: [
    {
      title: "Quand appeler",
      answer:
        "Air vicié, bruit nouveau, débit en baisse ou humidité qui monte : le réseau doit être vu.",
      body: "Ouvrir les fenêtres un moment ne remet pas les débits d’une VMC encrassée. Nous relevons le caisson, les filtres, les gaines et les bouches avant de proposer une réparation ou un remplacement.",
    },
    {
      title: "Diagnostic et réparation",
      answer:
        "Relevé sur place, cause, réparation des gaines ou des bouches, ou préconisation de remplacement, puis remise en service.",
      body: "Si le monobloc est hors service, l’offre dit s’il s’agit d’une réparation ou d’un remplacement. Écrit remis : constat, travaux faits, suite utile (entretien ou reprise).",
    },
    {
      title: "Depuis Renens",
      answer: `Siège à Renens (VD), ${site.address.street}, ${site.address.postalCode}. Interventions dans les ${site.serviceZone.display}.`,
      body: "Du lundi au vendredi, de 7h00 à 17h00. Téléphone ou formulaire.",
    },
    {
      title: "Ce que le diagnostic compare",
      answer:
        "Débits mesurés, état des filtres, bruit, traces d’humidité. S’il existe un dossier, comparaison avec les débits prévus.",
      body: "La SIA 382/1, la SIA 382/5 en habitation et la SIA 180 servent à lire ces mesures quand le projet s’y réfère.",
    },
    {
      title: "Entretien après réparation",
      answer:
        "Un contrat reprend ensuite les filtres et les débits, à l’intervalle fixé avec le fabricant.",
      body: "La page Maintenance décrit le contenu d’un passage et le compte-rendu.",
    },
  ],
  faq: [
    {
      q: "Air vicié : que faire avec une VMC ?",
      a: "CO₂, odeurs ou humidité persistante : contrôler le renouvellement mécanique, les filtres et les bouches. Aérer un moment ne rétablit pas un débit de VMC.",
    },
    {
      q: "Qui intervient à Renens ?",
      a: `BR Tech Sàrl a son siège à Renens (VD), ${site.address.street}, ${site.address.postalCode}, et intervient dans les ${site.serviceZone.display}.`,
    },
    {
      q: "L’humidité dans un appartement vient-elle d’un défaut de ventilation ?",
      a: "Un renouvellement d’air insuffisant favorise l’humidité. Une VMC dimensionnée et entretenue évacue la vapeur d’eau. Cela ne remplace pas un diagnostic de l’enveloppe. La SIA 180 traite la protection thermique, l’humidité et le climat intérieur.",
    },
  ],
  related: [
    { label: "Appeler", href: `tel:${site.phoneTel}` },
    { label: "Maintenance", href: "/maintenance" },
    { label: "Demander un devis", href: "/contact?type=depannage" },
  ],
  band: {
    title: "Une panne de ventilation ?",
    text: "Appelez. Le délai d’intervention est fixé après le diagnostic.",
  },
};
