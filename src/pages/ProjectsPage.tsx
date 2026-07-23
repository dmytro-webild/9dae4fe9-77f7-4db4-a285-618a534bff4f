import { ThemeProvider } from '@/providers/themeProvider/ThemeProvider';
import ReactLenis from 'lenis/react';
import NavbarStyleCentered from '@/components/navbar/NavbarStyleCentered/NavbarStyleCentered';
import ProductCardThree from '@/components/sections/product/ProductCardThree';
import FooterBase from '@/components/sections/footer/FooterBase';

export default function ProjectsPage() {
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
              { name: "Projects", href: "/projects" },
              { name: "About", href: "/#about" },
              { name: "Testimonials", href: "/#testimonials" },
              { name: "Contact", href: "/#contact" },
            ]}
            button={{ text: "Get a Quote", href: "/#contact" }}
            brandName="YOUNG MOS-TECH"
          />
        </div>

        <div id="projects" data-section="projects">
          <ProductCardThree
            animationType="scale-rotate"
            textboxLayout="default"
            gridVariant="bento-grid"
            useInvertedBackground={false}
            products={[
              { id: "p1", name: "Automated Production Line for Agro-Processing", price: "View Case Study", imageSrc: "http://img.b2bpic.net/free-photo/close-up-manager-supervising-admin-integrating-ai-automation-data-center_482257-123359.jpg?_wi=2", imageAlt: "Automated factory production line" },
              { id: "p2", name: "Commercial Solar Power Integration", price: "View Case Study", imageSrc: "https://storage.googleapis.com/webild/users/user_3EoTUA8pvpnSM1lhAKDSAQpJ6dt/uploaded-1784835842970-y236oq77.jpg", imageAlt: "Commercial building with rooftop solar panels" },
              { id: "p3", name: "Smart Building Management System", price: "View Case Study", imageSrc: "http://img.b2bpic.net/free-photo/modern-equipped-computer-lab_23-2149241200.jpg", imageAlt: "Integrated smart technology in a corporate building" },
              { id: "p4", name: "Enterprise Data Center Infrastructure", price: "View Case Study", imageSrc: "http://img.b2bpic.net/free-photo/server-hub-expert-using-ai-programming-language-chroma-key-computer_482257-125831.jpg?_wi=2", imageAlt: "Server room in a data center" },
              { id: "p5", name: "Heavy Industrial Machinery Installation", price: "View Case Study", imageSrc: "http://img.b2bpic.net/free-photo/production-electronic-components-high-tech-factory_1385-3201.jpg", imageAlt: "Newly installed heavy industrial machinery" },
              { id: "p6", name: "Luxury Hotel Commercial Kitchen Setup", price: "View Case Study", imageSrc: "http://img.b2bpic.net/free-photo/chef-working-together-professional-kitchen_23-2149727986.jpg", imageAlt: "High-end commercial kitchen in a luxury hotel" },
            ]}
            title="Our Portfolio"
            description="Detailed case studies of our completed engineering and technology projects."
          />
        </div>

        <div id="footer" data-section="footer">
          <FooterBase
            columns={[]}
            logoText="YOUNG MOS-TECH SERVICES LTD"
            copyrightText="© 2024 YOUNG MOS-TECH SERVICES LTD. All rights reserved."
          />
        </div>
      </ReactLenis>
    </ThemeProvider>
  );
}