import { type ReactNode } from "react";
import Navbar from "./navbar";
import Footer from "./footer";
import { Flex, Box } from "@chakra-ui/react";

const Layout = ({ children }: { children: ReactNode }) => {
  return (
    <Flex direction="column" minH="100vh">
      <Navbar />
      <Box flex="1">{children}</Box>
      <Footer />
    </Flex>
  );
};

export default Layout;
