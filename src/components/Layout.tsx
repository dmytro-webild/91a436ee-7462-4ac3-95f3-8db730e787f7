import { Outlet } from "react-router-dom";
import NavbarSealCorner from "@/components/navbars/NavbarSealCorner";
import FooterPlumPhone from "@/components/sections/footer/FooterPlumPhone";

export default function Layout() {
  return (
    <div className="relative isolate min-h-svh flex flex-col bg-background text-foreground" data-button="solid" data-card="frame" data-pattern="hairlines">
      <header data-webild-section="Header">
        <NavbarSealCorner
          brand="Downtown Hair Studio"
          cta={{
            text: "Contact Us",
            href: "#contact-plum-form"
          }}
        />
      </header>
      <main className="flex-grow" data-button="solid" data-card="frame" data-pattern="hairlines">
        <Outlet />
      </main>
      <footer data-webild-section="Footer" data-section="footer">
        <FooterPlumPhone
          brand="Downtown Hair Studio"
          phone="0451 313 127"
          email="info@downtownhairstudio.com.au"
          address={[
            "157-159 Great Western Hwy",
            "Mays Hill NSW 2145"
          ]}
          columns={[
            {
              title: "Explore",
              links: [
                {
                  text: "Services & Menu",
                  href: "#statement"
                },
                {
                  text: "Meet the Crew",
                  href: "#crew"
                },
                {
                  text: "Studio Gallery",
                  href: "#gallery"
                },
                {
                  text: "Studio Convenience",
                  href: "#services"
                }
              ]
            },
            {
              title: "Information",
              links: [
                {
                  text: "Client Reviews",
                  href: "#testimonial"
                },
                {
                  text: "Studio FAQs",
                  href: "#faq-plus-accordion"
                },
                {
                  text: "Find & Contact Us",
                  href: "#contact-plum-form"
                }
              ]
            },
            {
              title: "Connect",
              links: [
                {
                  text: "Instagram",
                  href: "https://instagram.com/downtownhairstudio05"
                },
                {
                  text: "Call Barber",
                  href: "tel:0451313127"
                }
              ]
            }
          ]}
          legal="© 2026 Downtown Hair Studio. All rights reserved."
          toTopText="To top"
        />
      </footer>
    </div>
  );
}
