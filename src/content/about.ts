import { site } from "@/config/site";

export const about = {
  path: "/a-propos",
  title: "À propos",
  description: `BR Tech Sàrl, entreprise de ventilation à Renens. Pose, réglage et entretien dans les ${site.serviceZone.display}.`,
  paragraphs: [
    `BR Tech Sàrl est une entreprise de ventilation. Le siège est à Renens. Les chantiers sont dans les ${site.serviceZone.display}, pour des particuliers, des architectes, des régies, des entreprises générales, des promoteurs et l’industrie.`,
    "Les travaux : installation et réglage de ventilation double flux (monoblocs), pose de gaines, extraction, mise en service et entretien, en neuf comme en rénovation. Étude et plans sur demande. Réponse aux appels d’offres pour la ventilation.",
    "À la mise en service, les documents remis sont les mesures de débit, le schéma et le PV.",
  ],
  band: {
    title: "Demander une visite",
    text: "Décrivez le bâtiment et le délai. La visite sert à chiffrer les travaux.",
  },
} as const;
