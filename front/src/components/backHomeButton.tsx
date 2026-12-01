import { Link as RouterLink } from "react-router-dom";
import { Button } from "@chakra-ui/react";

// Bouton de retour à l'accueil, affiché sur les pages sans barre de navigation (connexion, inscription)
const BackHomeButton = () => (
  <Button asChild variant="ghost" size="sm" color="gray.600" px="2" mb="2">
    <RouterLink to="/">← Retour à l'accueil</RouterLink>
  </Button>
);

export default BackHomeButton;
