import { site } from "@/config/site";

export const contactCopy = {
  title: "Contact",
  lead: `Devis, étude ou visite technique pour un logement, un immeuble, des bureaux ou un site industriel dans les ${site.serviceZone.display}.`,
  aeo: "Le devis est établi une fois le besoin compris. La visite a lieu quand il faut voir le bâtiment. Étude et plans sur demande.",
  success:
    "Votre demande est envoyée. Nous répondons du lundi au vendredi, de 7h00 à 17h00.",
  error: "Vérifiez les champs marqués, puis renvoyez.",
  consent:
    "J’accepte que BR Tech Sàrl utilise ces données pour traiter ma demande (nLPD).",
  placeholderMessage:
    "Bâtiment, usage, délai, et accès au local technique si vous le connaissez.",
  metaTitle: "Devis ventilation Suisse romande",
  metaDescription: `Devis ou visite technique, ventilation à Renens et dans les ${site.serviceZone.display}. BR Tech Sàrl.`,
} as const;
