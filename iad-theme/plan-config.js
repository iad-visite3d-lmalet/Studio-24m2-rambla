// Mini-plan de la visite.
// Pour chaque scène : étage, position (x, y en pixels dans l'image du plan),
// et "offset" = angle (degrés) à ajouter au yaw Marzipano pour obtenir le cap
// sur le plan (0 = haut du plan, 90 = droite, sens horaire).
window.PLAN_CONFIG = {
  floors: {
    "2e": { label: "Plan · 2ème étage", image: "iad-theme/plan.png", width: 310, height: 430 }
  },
  scenes: {
    "0-entree":        { floor: "2e", x: 228, y: 414, offset: -85.5 },
    "1-salle-de-bain": { floor: "2e", x: 80,  y: 237, offset: 22 },
    "2-chambre":       { floor: "2e", x: 210, y: 182, offset: 133 },
    "3-salon":         { floor: "2e", x: 115, y: 97,  offset: 79 }
  }
};
