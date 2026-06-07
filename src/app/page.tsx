"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactText from '@/components/sections/contact/ContactText';
import FeatureCardTwentyFive from '@/components/sections/feature/FeatureCardTwentyFive';
import FooterBase from '@/components/sections/footer/FooterBase';
import HeroLogoBillboard from '@/components/sections/hero/HeroLogoBillboard';
import MetricCardTwo from '@/components/sections/metrics/MetricCardTwo';
import NavbarStyleCentered from '@/components/navbar/NavbarStyleCentered/NavbarStyleCentered';
import ProductCardThree from '@/components/sections/product/ProductCardThree';
import SocialProofOne from '@/components/sections/socialProof/SocialProofOne';
import TestimonialCardThirteen from '@/components/sections/testimonial/TestimonialCardThirteen';
import TextSplitAbout from '@/components/sections/about/TextSplitAbout';
import { Code, Cog, Laptop, Lock, Network, Sun, Zap } from "lucide-react";

export default function LandingPage() {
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
        {
          name: "Home",
          id: "#home",
        },
        {
          name: "Services",
          id: "#services",
        },
        {
          name: "Projects",
          id: "#projects",
        },
        {
          name: "About",
          id: "#about",
        },
        {
          name: "Testimonials",
          id: "#testimonials",
        },
        {
          name: "Contact",
          id: "#contact",
        },
      ]}
      button={{
        text: "Get a Quote",
        href: "#contact",
      }}
      brandName="YOUNG MOS-TECH"
    />
  </div>

  <div id="home" data-section="home">
      <HeroLogoBillboard
      background={{
        variant: "plain",
      }}
      logoText="YOUNG MOS-TECH SERVICES LTD"
      description="Powering Progress: Leading Engineering, Automation, and Tech Solutions for a Smarter Future in Nigeria."
      buttons={[
        {
          text: "Explore Services",
          href: "#services",
        },
        {
          text: "Get a Consultation",
          href: "#contact",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/solar-panel-plant-manager-checking-progress-done-by-programmer-close-up_482257-117879.jpg?_wi=1"
      imageAlt="Industrial machinery, solar installations, and engineers working on automation systems"
      mediaAnimation="slide-up"
    />
  </div>

  <div id="about" data-section="about">
      <TextSplitAbout
      useInvertedBackground={false}
      title="Unrivaled Expertise, Unwavering Reliability"
      description={[
        "At YOUNG MOS-TECH, we don't just provide solutions; we engineer success. Our commitment to cutting-edge technology, precision, and client satisfaction sets us apart as Nigeria's premier engineering and technical services provider.",
        "From industrial automation to sustainable solar energy, our integrated approach ensures seamless operations, optimal performance, and long-term value for your business. We combine global best practices with local insights to deliver solutions that truly empower your operations.",
      ]}
    />
  </div>

  <div id="services" data-section="services">
      <FeatureCardTwentyFive
      animationType="depth-3d"
      textboxLayout="default"
      useInvertedBackground={true}
      features={[
        {
          title: "Bakery & Kitchen Equipment",
          description: "Supply, installation, maintenance, and repair of advanced bakery and commercial kitchen equipment, ensuring seamless operations and peak performance.",
          icon: Cog,
          mediaItems: [
            {
              imageSrc: "http://img.b2bpic.net/free-photo/woman-making-ice-cream-commercial-kitchen_1157-47497.jpg",
              imageAlt: "Automated bakery equipment",
            },
            {
              imageSrc: "http://img.b2bpic.net/free-photo/african-american-chef-holds-laptop-researching-recipes-restaurant-kitchen_482257-121138.jpg",
              imageAlt: "Modern commercial kitchen",
            },
          ],
          imageSrc: "http://img.b2bpic.net/free-vector/modern-gradient-design-template-business-card_23-2149076837.jpg",
          imageAlt: "automated bakery equipment stainless steel",
        },
        {
          title: "Industrial Laundry Solutions",
          description: "Complete services for industrial laundry equipment, from installation to ongoing maintenance, optimizing efficiency and extending equipment lifespan.",
          icon: Laptop,
          mediaItems: [
            {
              imageSrc: "http://img.b2bpic.net/free-photo/female-plumber-working-fix-problems-client-s-house_23-2150990724.jpg",
              imageAlt: "Industrial laundry machines",
            },
            {
              imageSrc: "http://img.b2bpic.net/free-photo/young-male-electrician-doing-some-repairs-laundry-room-looking-washing-machine_662251-2755.jpg",
              imageAlt: "Industrial laundry machines",
            },
          ],
          imageSrc: "http://img.b2bpic.net/free-photo/solar-panel-plant-manager-checking-progress-done-by-programmer-close-up_482257-117879.jpg?_wi=2",
          imageAlt: "automated bakery equipment stainless steel",
        },
        {
          title: "Electrical & Power Systems",
          description: "Expert electric motor and transformer rewinding, general electrical installations, house wiring, and comprehensive power solutions for reliability and safety.",
          icon: Zap,
          mediaItems: [
            {
              imageSrc: "http://img.b2bpic.net/free-photo/female-electrician-repairing-electrical-panel-blue-light-woman-industrial-electrician_169016-71546.jpg",
              imageAlt: "Engineer rewinding electric motor",
            },
            {
              imageSrc: "http://img.b2bpic.net/free-photo/shareholders-discussing-future-investment-opportunities-solar-energy_482257-126128.jpg",
              imageAlt: "Solar panel installation",
            },
          ],
          imageSrc: "http://img.b2bpic.net/free-photo/diverse-employees-giving-gps-coordinates-couriers-via-satellite-navigation_482257-89093.jpg",
          imageAlt: "automated bakery equipment stainless steel",
        },
        {
          title: "Security & Access Control",
          description: "Advanced CCTV and access control systems design, installation, and maintenance for robust security infrastructure, protecting your assets and personnel.",
          icon: Lock,
          mediaItems: [
            {
              imageSrc: "http://img.b2bpic.net/free-photo/solar-panels-plant-engineer-using-vr-optimize-manufacturing-workflow_482257-119250.jpg",
              imageAlt: "CCTV camera system",
            },
            {
              imageSrc: "http://img.b2bpic.net/free-photo/close-up-smartphone-atm_23-2148264023.jpg",
              imageAlt: "Access control system",
            },
          ],
          imageSrc: "http://img.b2bpic.net/free-photo/colleagues-reviewing-financial-graphs_482257-124226.jpg",
          imageAlt: "automated bakery equipment stainless steel",
        },
        {
          title: "Automation & Smart Tech",
          description: "Pioneering embedded systems, industrial automation, IoT, and smart technology solutions to enhance efficiency, intelligence, and control across your operations.",
          icon: Code,
          mediaItems: [
            {
              imageSrc: "http://img.b2bpic.net/free-photo/close-up-manager-supervising-admin-integrating-ai-automation-data-center_482257-123359.jpg?_wi=1",
              imageAlt: "IoT devices and automation",
            },
            {
              imageSrc: "http://img.b2bpic.net/free-photo/technology-background-texture_23-2148105530.jpg",
              imageAlt: "Smart technology network",
            },
          ],
          imageSrc: "http://img.b2bpic.net/free-photo/aerial-view-salt-salt-farm-ready-harvest-thailand_335224-1051.jpg?_wi=1",
          imageAlt: "automated bakery equipment stainless steel",
        },
        {
          title: "Solar Energy Solutions",
          description: "Custom solar system design, installation, and integration, providing sustainable and reliable power generation for homes, businesses, and industrial facilities.",
          icon: Sun,
          mediaItems: [
            {
              imageSrc: "http://img.b2bpic.net/free-photo/photovoltaics-factory-team-teleconference-meeting-improving-efficiency_482257-125991.jpg",
              imageAlt: "Solar panel array",
            },
            {
              imageSrc: "http://img.b2bpic.net/free-photo/male-electrician-working-switchboard-with-fuses_169016-55742.jpg",
              imageAlt: "Electrical components",
            },
          ],
          imageSrc: "http://img.b2bpic.net/free-photo/modern-equipped-computer-lab_23-2149241200.jpg?_wi=1",
          imageAlt: "automated bakery equipment stainless steel",
        },
        {
          title: "ICT & Innovation Services",
          description: "Cutting-edge ICT solutions, network infrastructure, digital transformation, and innovation consulting to keep your business competitive and future-ready.",
          icon: Network,
          mediaItems: [
            {
              imageSrc: "http://img.b2bpic.net/free-photo/server-hub-expert-using-ai-programming-language-chroma-key-computer_482257-125831.jpg?_wi=1",
              imageAlt: "ICT innovation network",
            },
            {
              imageSrc: "http://img.b2bpic.net/free-photo/angry-manager-office-berating-worker-hitting-performance-targets_482257-126645.jpg",
              imageAlt: "Digital innovation abstract",
            },
          ],
          imageSrc: "http://img.b2bpic.net/free-photo/production-electronic-components-high-tech-factory_1385-3201.jpg?_wi=1",
          imageAlt: "automated bakery equipment stainless steel",
        },
      ]}
      title="Our Comprehensive Engineering & Tech Solutions"
      description="Driving innovation across industries with a diverse portfolio of services designed for efficiency, sustainability, and growth. We are your trusted partner for complex challenges."
    />
  </div>

  <div id="projects" data-section="projects">
      <ProductCardThree
      animationType="scale-rotate"
      textboxLayout="default"
      gridVariant="bento-grid"
      useInvertedBackground={false}
      products={[
        {
          id: "p1",
          name: "Automated Production Line for Agro-Processing",
          price: "View Case Study",
          imageSrc: "http://img.b2bpic.net/free-photo/close-up-manager-supervising-admin-integrating-ai-automation-data-center_482257-123359.jpg?_wi=2",
          imageAlt: "Automated factory production line",
        },
        {
          id: "p2",
          name: "Commercial Solar Power Integration",
          price: "View Case Study",
          imageSrc: "http://img.b2bpic.net/free-photo/aerial-view-salt-salt-farm-ready-harvest-thailand_335224-1051.jpg?_wi=2",
          imageAlt: "Commercial building with rooftop solar panels",
        },
        {
          id: "p3",
          name: "Smart Building Management System",
          price: "View Case Study",
          imageSrc: "http://img.b2bpic.net/free-photo/modern-equipped-computer-lab_23-2149241200.jpg?_wi=2",
          imageAlt: "Integrated smart technology in a corporate building",
        },
        {
          id: "p4",
          name: "Enterprise Data Center Infrastructure",
          price: "View Case Study",
          imageSrc: "http://img.b2bpic.net/free-photo/server-hub-expert-using-ai-programming-language-chroma-key-computer_482257-125831.jpg?_wi=2",
          imageAlt: "Server room in a data center",
        },
        {
          id: "p5",
          name: "Heavy Industrial Machinery Installation",
          price: "View Case Study",
          imageSrc: "http://img.b2bpic.net/free-photo/production-electronic-components-high-tech-factory_1385-3201.jpg?_wi=2",
          imageAlt: "Newly installed heavy industrial machinery",
        },
        {
          id: "p6",
          name: "Luxury Hotel Commercial Kitchen Setup",
          price: "View Case Study",
          imageSrc: "http://img.b2bpic.net/free-photo/chef-working-together-professional-kitchen_23-2149727986.jpg",
          imageAlt: "High-end commercial kitchen in a luxury hotel",
        },
      ]}
      title="Impactful Projects, Proven Results"
      description="Showcasing our success in delivering complex engineering and technology projects across various sectors, demonstrating our commitment to excellence."
    />
  </div>

  <div id="industries" data-section="industries">
      <SocialProofOne
      textboxLayout="default"
      useInvertedBackground={true}
      names={[
        "Manufacturing",
        "Hospitality",
        "Renewable Energy",
        "Real Estate",
        "Agro-Processing",
        "Banking & Finance",
        "Logistics",
        "Healthcare",
      ]}
      title="Trusted by Industry Leaders"
      description="Serving diverse sectors across Nigeria with unwavering commitment to quality and innovation. Our clients span manufacturing, hospitality, energy, commercial real estate, and more."
      speed={50}
    />
  </div>

  <div id="metrics" data-section="metrics">
      <MetricCardTwo
      textboxLayout="default"
      gridVariant="uniform-all-items-equal"
      useInvertedBackground={false}
      metrics={[
        {
          id: "m1",
          value: "15+",
          description: "Years of Industry Leadership",
        },
        {
          id: "m2",
          value: "250+",
          description: "Successful Projects Completed",
        },
        {
          id: "m3",
          value: "99%",
          description: "Client Satisfaction Rate",
        },
        {
          id: "m4",
          value: "500MW+",
          description: "Solar Capacity Installed",
        },
      ]}
      title="Our Impact in Numbers"
      description="Decades of expertise, hundreds of successful projects, and a growing footprint in Nigeria's industrial and tech landscape, delivering measurable value."
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardThirteen
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={true}
      testimonials={[
        {
          id: "t1",
          name: "Dr. Aminu Bello",
          handle: "@BellotechGroup",
          testimonial: "Young Mos-Tech's automation solutions transformed our manufacturing plant. Their expertise and support are unparalleled in Nigeria.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/confident-african-american-businessman-black-classic-jacket-isolated-dark-background_613910-17869.jpg",
          imageAlt: "Dr. Aminu Bello",
        },
        {
          id: "t2",
          name: "Chief Funke Adebayo",
          handle: "@AdebayoHotels",
          testimonial: "The commercial kitchen installation was flawless. Their team delivered on time and within budget, exceeding our expectations.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/businesswoman-glasses-portrait_1262-1461.jpg",
          imageAlt: "Chief Funke Adebayo",
        },
        {
          id: "t3",
          name: "Mr. Olumide Eze",
          handle: "@EzeLogistics",
          testimonial: "Their solar energy solutions have drastically cut our operational costs. A truly professional and reliable partner.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/portrait-mechanic-workshop_329181-11863.jpg",
          imageAlt: "Mr. Olumide Eze",
        },
        {
          id: "t4",
          name: "Hajia Fatima Ibrahim",
          handle: "@IbrahimHoldings",
          testimonial: "From CCTV to electrical works, Young Mos-Tech consistently delivers high-quality, dependable services. Highly recommended.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/medium-shot-smiley-woman-work_23-2149097959.jpg",
          imageAlt: "Hajia Fatima Ibrahim",
        },
        {
          id: "t5",
          name: "Engr. Nnamdi Okoro",
          handle: "@OkoroVentures",
          testimonial: "The embedded systems they developed are robust and efficient. Their innovation has given us a significant competitive edge.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/smiling-senior-engineer-solar-panels-plant-reading-documentation_482257-120499.jpg",
          imageAlt: "Engr. Nnamdi Okoro",
        },
      ]}
      showRating={true}
      title="What Our Clients Say"
      description="Hear directly from businesses and partners who have experienced the Young Mos-Tech difference – a commitment to excellence, innovation, and unwavering support."
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactText
      useInvertedBackground={false}
      background={{
        variant: "sparkles-gradient",
      }}
      text="Ready to elevate your operations with cutting-edge engineering and technology solutions? Contact YOUNG MOS-TECH SERVICES LTD today for a consultation or emergency support. We're here to power your progress."
      buttons={[
        {
          text: "Book a Consultation",
          href: "mailto:info@youngmostech.com",
        },
        {
          text: "WhatsApp Us",
          href: "https://wa.me/234XXXXXXXXXX",
        },
        {
          text: "Emergency Service",
          href: "tel:+234XXXXXXXXXX",
        },
      ]}
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterBase
      columns={[
        {
          title: "Company",
          items: [
            {
              label: "About Us",
              href: "#about",
            },
            {
              label: "Projects",
              href: "#projects",
            },
            {
              label: "Clients",
              href: "#industries",
            },
          ],
        },
        {
          title: "Services",
          items: [
            {
              label: "Industrial Equipment",
              href: "#services",
            },
            {
              label: "Electrical & Solar",
              href: "#services",
            },
            {
              label: "Automation & Tech",
              href: "#services",
            },
          ],
        },
        {
          title: "Support",
          items: [
            {
              label: "Contact Us",
              href: "#contact",
            },
            {
              label: "FAQs",
              href: "#",
            },
            {
              label: "Privacy Policy",
              href: "#",
            },
          ],
        },
        {
          title: "Connect",
          items: [
            {
              label: "WhatsApp",
              href: "https://wa.me/234XXXXXXXXXX",
            },
            {
              label: "Email",
              href: "mailto:info@youngmostech.com",
            },
            {
              label: "Call Us",
              href: "tel:+234XXXXXXXXXX",
            },
          ],
        },
      ]}
      logoText="YOUNG MOS-TECH SERVICES LTD"
      copyrightText="© 2024 YOUNG MOS-TECH SERVICES LTD. All rights reserved."
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
