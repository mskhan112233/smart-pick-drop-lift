import Header from "../components/Header";
import Hero from "../components/Hero";
import Quote from "../components/Quote";
import Routes from "../components/Routes";
import Plans from "../components/Plans";
import HowItWorks from "../components/HowItWorks";
import Fleet from "../components/Fleet";
import Rates from "../components/Rates";
import Services from "../components/Services";
import Areas from "../components/Areas";
import TrustReviews from "../components/TrustReviews";
import Faq from "../components/Faq";
import Guides from "../components/Guides";
import Contact from "../components/Contact";
import Footer from "../components/Footer";
import SiteInteractions from "../components/SiteInteractions";

export default function Home() {
  return (
    <>
      <Header />
      <main id="top">
        <Hero />
        <Quote />
        <Routes />
        <Plans />
        <HowItWorks />
        <Fleet />
        <Rates />
        <Services />
        <Areas />
        <TrustReviews />
        <Faq />
        <Guides />
        <Contact />
      </main>
      <Footer />
      <SiteInteractions />
    </>
  );
}
