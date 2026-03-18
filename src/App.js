import React, { useEffect } from "react";
import { siteConfig } from "./siteData";
import { GlobalStyle } from "./App.styled";
import Navbar from "./components/Navbar";
import Layout from "./components/Layout";
import Hero from "./components/Hero";
import About from "./components/About";
import Services from "./components/Services";
import Gallery from "./components/Gallery";
import Team from "./components/Team";
import Pricing from "./components/Pricing";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

function App() {
  useEffect(() => {
    document.title = siteConfig.title;
    const meta = document.querySelector('meta[name="description"]');
    if (meta) meta.setAttribute("content", siteConfig.description);
  }, []);

  return (
    <>
      <GlobalStyle />
      <Navbar />
      <Layout>
        <Hero />
        <About />
        <Services />
        <Gallery />
        <Pricing />
        <Team />
        <Contact />
        <Footer />
      </Layout>
    </>
  );
}

export default App;
