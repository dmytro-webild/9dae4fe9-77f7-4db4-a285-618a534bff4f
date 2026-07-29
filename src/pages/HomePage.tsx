import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import { Link } from "react-router-dom";
import NavbarStyleCentered from '@/components/navbar/NavbarStyleCentered/NavbarStyleCentered';
import HeroLogoBillboard from '@/components/sections/hero/HeroLogoBillboard';
import TextSplitAbout from '@/components/sections/about/TextSplitAbout';
import FeatureCardTwentyFive from '@/components/sections/feature/FeatureCardTwentyFive';
import ProductCardThree from '@/components/sections/product/ProductCardThree';
import SocialProofOne from '@/components/sections/socialProof/SocialProofOne';
import MetricCardTwo from '@/components/sections/metrics/MetricCardTwo';
import TestimonialCardThirteen from '@/components/sections/testimonial/TestimonialCardThirteen';
import ContactText from '@/components/sections/contact/ContactText';
import FooterBase from '@/components/sections/footer/FooterBase';
import { Code, Cog, Laptop, Lock, Network, Sun, Zap } from "lucide-react";

export default function HomePage() {
  return (
    <ThemeProvider
        defaultButtonVariant="hover-magnetic"
        defaultTextAnimation="reveal-blur"
        borderRadius="rounded"
        contentWidth="mediumLarge"
        sizing="mediumLarge"
        background="circleGradient"
        cardStyle="glass-elevated"
        primaryButtonStyle="flat"
        secondaryButtonStyle="layered"
        headingFontWeight="bold"
    >
      <ReactLenis root>
        <div id="nav" data-section="nav">
          <NavbarStyleCentered
            navItems={[
              { name: "Home", href: "/" },
              { name: "Services", href: "/#services" },
              { name: "Projects", href: "/#projects" },
              { name: "About", href: "/#about" },
              { name: "Gallery", href: "/gallery" },
              { name: "Contact", href: "/#contact" },
            ]}
            button={{ text: "Get a Quote", href: "/#contact" }}
            brandName="YOUNG MOS-TECH"
          />
        </div>
        <div id="home" data-section="home">
          <HeroLogoBillboard
            logoText="YOUNG MOS-TECH SERVICES LTD"
            description="Powering Progress: Leading Engineering, Automation, and Tech Solutions for a Smarter Future in Nigeria."
            buttons={[
              { text: "Explore Services", href: "/#services" },
              { text: "View Gallery", href: "/gallery" },
            ]}
            imageSrc="http://img.b2bpic.net/free-photo/solar-panel-plant-manager-checking-progress-done-by-programmer-close-up_482257-117879.jpg"
          />
        </div>
        <div id="about" data-section="about"><TextSplitAbout title="Unrivaled Expertise" description={["Leading tech solutions."]} /></div>
        <div id="services" data-section="services"><FeatureCardTwentyFive features={[]} title="Services" /></div>
        <div id="projects" data-section="projects"><ProductCardThree products={[]} title="Projects" /></div>
        <div id="industries" data-section="industries"><SocialProofOne names={[]} title="Industries" /></div>
        <div id="metrics" data-section="metrics"><MetricCardTwo metrics={[]} title="Metrics" /></div>
        <div id="testimonials" data-section="testimonials"><TestimonialCardThirteen testimonials={[]} title="Testimonials" /></div>
        <div id="contact" data-section="contact"><ContactText text="Contact us" buttonText="Send" /></div>
        <div id="footer" data-section="footer"><FooterBase brand="YOUNG MOS-TECH" columns={[]} copyright="" links={[]} /></div>
      </ReactLenis>
    </ThemeProvider>
  );
}