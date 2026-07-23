"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import NavbarStyleCentered from '@/components/navbar/NavbarStyleCentered/NavbarStyleCentered';
import ContactCenter from '@/components/sections/contact/ContactCenter';
import FooterBase from '@/components/sections/footer/FooterBase';

export default function UploadWorkPage() {
  return (
    <ThemeProvider>
      <NavbarStyleCentered
        navItems={[
            { name: "Home", href: "/" },
            { name: "Upload Work", href: "/upload" },
        ]}
        brandName="YOUNG MOS-TECH"
      />
      <main style={{ minHeight: "80vh", padding: "4rem 2rem" }}>
        <ContactCenter
            tag="Submission"
            title="Upload Project Work"
            description="Select your category and upload documentation or images for your recent project work."
            inputPlaceholder="Project Name / Description"
            buttonText="Submit Upload"
        />
      </main>
      <FooterBase
          brandName="YOUNG MOS-TECH SERVICES LTD"
          copyrightText="© 2024 YOUNG MOS-TECH SERVICES LTD. All rights reserved."
      />
    </ThemeProvider>
  );
}