import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import NavbarStyleCentered from '@/components/navbar/NavbarStyleCentered/NavbarStyleCentered';
import FooterBase from '@/components/sections/footer/FooterBase';

export default function GalleryPage() {
  return (
    <ThemeProvider>
      <NavbarStyleCentered 
        navItems={[
            { name: "Home", href: "/" },
            { name: "Gallery", href: "/gallery" }
        ]}
        brandName="YOUNG MOS-TECH"
      />
      <main className="py-24 px-6">
        <h1 className="text-4xl font-bold mb-12">Our Gallery</h1>
        <p>Image collection placeholder.</p>
      </main>
      <FooterBase brand="YOUNG MOS-TECH" columns={[]} copyright="" links={[]} />
    </ThemeProvider>
  );
}