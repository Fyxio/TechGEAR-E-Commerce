import { Link as RouterLink } from "react-router-dom";
import { Box, Flex, Grid, Heading, Link, Stack, Text } from "@chakra-ui/react";

const navLinks = [
  { label: "Accueil", to: "/" },
  { label: "Mon panier", to: "/cart" },
  { label: "Mon profil", to: "/profile" },
];

const accountLinks = [
  { label: "Connexion", to: "/login" },
  { label: "Créer un compte", to: "/signup" },
];

const FooterLinks = ({ title, links }: { title: string; links: { label: string; to: string }[] }) => (
  <Stack gap="2">
    <Heading as="h3" size="sm" color="white">
      {title}
    </Heading>
    {links.map((link) => (
      <Link key={link.to} asChild color="gray.400" _hover={{ color: "white" }} fontSize="sm">
        <RouterLink to={link.to}>{link.label}</RouterLink>
      </Link>
    ))}
  </Stack>
);

const Footer = () => {
  const year = new Date().getFullYear();

  return (
    <Box as="footer" bg="#0B1220" color="gray.400" px="8" pt="10" pb="6" mt="12">
      <Grid templateColumns={{ base: "1fr", md: "2fr 1fr 1fr" }} gap="8" maxW="1200px" mx="auto">
        <Stack gap="3">
          <Text fontSize="xl" fontWeight="bold" color="white" letterSpacing="wide">
            TECH
            <Text as="span" color="#06B6D4">
              GEAR
            </Text>
          </Text>
          <Text fontSize="sm" maxW="320px">
            Laptops, claviers et tapis de souris : du matériel tech sélectionné pour upgrader ton setup.
          </Text>
        </Stack>
        <FooterLinks title="Navigation" links={navLinks} />
        <FooterLinks title="Mon compte" links={accountLinks} />
      </Grid>

      <Flex
        maxW="1200px"
        mx="auto"
        mt="8"
        pt="6"
        borderTopWidth="1px"
        borderColor="whiteAlpha.200"
        justify="space-between"
        direction={{ base: "column", md: "row" }}
        gap="2"
        fontSize="xs"
      >
        <Text>© {year} TechGEAR. Tous droits réservés.</Text>
        <Text>Projet réalisé dans le cadre du titre professionnel CDA.</Text>
      </Flex>
    </Box>
  );
};

export default Footer;
