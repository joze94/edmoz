import { ReactNode } from "react";
import Navbar from "./Navbar";
import Footer from "./Footer";
import ContactFab from "./ContactFab";

type Props = {
  children: ReactNode;
  transparentNav?: boolean;
};

export default function Layout({ children, transparentNav = false }: Props) {
  return (
    <div className="min-h-screen bg-cream text-forest-800">
      <Navbar transparent={transparentNav} />
      {children}
      <Footer />
      <ContactFab />
    </div>
  );
}
