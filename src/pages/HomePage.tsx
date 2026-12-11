import HeroArchPoster from "@/components/sections/hero/HeroArchPoster";
import ServicesNightList from "@/components/sections/features/ServicesNightList";
import StatementPlusConcept from "@/components/sections/statement/StatementPlusConcept";
import TeamFramedPortraits from "@/components/sections/team/TeamFramedPortraits";
import TestimonialPhotoQuote from "@/components/sections/testimonial/TestimonialPhotoQuote";
import FaqPlusAccordion from "@/components/sections/faq/FaqPlusAccordion";
import ContactPlumForm from "@/components/sections/contact/ContactPlumForm";

export default function HomePage() {
  return (
    <>
      <div id="hero" data-webild-section="HeroArchPoster" data-webild-section-id="HeroArchPoster-1" data-section="hero" className="contents" data-scene>
        <HeroArchPoster
          title="Downtown Hair"
          script="Barber"
          labelLeft="Mays Hill, NSW"
          labelRight="Open Daily 8pm"
          marquee={[
            "Precision Fades",
            "Beard Grooming",
            "Walk-Ins Welcome",
            "Custom Cuts"
          ]}
          imageSrc="https://storage.googleapis.com/webild/users/user_3Mm2znDqcOnmWNNsayzwhIwcnAa/uploaded-1796972123290-z6hllp83.jpg"
          imageAlt="razor and grooming products"
          cta={{
            text: "Visit Us",
            href: "#contact-plum-form"
          }}
        />
      </div>

      <div id="services" data-webild-section="ServicesNightList" data-webild-section-id="ServicesNightList-1" data-section="services" data-scene>
        <ServicesNightList
          items={[
            {
              title: "Top Rated Barber",
              description: "Backed by 172 glowing Google reviews with a 4.9 star rating.",
              imageSrc: "https://img.b2bpic.net/free-photo/male-barber-with-hairdryer-working-with-senior-client_23-2148181898.jpg",
              imageAlt: "barber cutting a client's hair"
            },
            {
              title: "Modern Studio",
              description: "Spotless interior crafted for a relaxed, comfortable atmosphere.",
              imageSrc: "https://img.b2bpic.net/free-photo/close-up-hairdresser-shop-instruments_23-2149319806.jpg",
              imageAlt: "barber tools on counter"
            },
            {
              title: "Easy Tap Payments",
              description: "Debit, credit, and contact-free mobile tap payments accepted.",
              imageSrc: "https://img.b2bpic.net/free-photo/top-view-male-self-care-items_23-2150347088.jpg?_wi=2",
              imageAlt: "razor and grooming products"
            },
            {
              title: "Free Parking",
              description: "Hassle-free street parking available right outside our studio.",
              imageSrc: "https://img.b2bpic.net/free-photo/top-view-male-self-care-items_23-2150347094.jpg",
              imageAlt: "men's grooming kit"
            },
            {
              title: "Open Until 8pm",
              description: "Walk-ins are welcome daily with flexible evening availability.",
              imageSrc: "https://storage.googleapis.com/webild/users/user_3Mm2znDqcOnmWNNsayzwhIwcnAa/uploaded-1796972143865-7wwqyrmu.jpg",
              imageAlt: "barber styling client hair"
            }
          ]}
          imageSrc="https://img.b2bpic.net/free-photo/professional-barber-working-with-client-hairdressing-salon-styling-beard-with-trimmer_613910-18295.jpg"
          imageAlt="Professional barber working with a client in a hairdressing salon. Styling beard with a trimmer."
          cta={{
            text: "View Menu",
            href: "#statement"
          }}
        />
      </div>

      <div id="statement" data-webild-section="StatementPlusConcept" data-webild-section-id="StatementPlusConcept-1" data-section="statement">
        <StatementPlusConcept
          label="Barbering menu"
          title="Tailored haircuts, smooth fades, hot towels, and precise beard trims for your daily style."
          description="Every visit includes a detailed consultation to refine your shape and length, with walk-ins welcome until 8pm."
        />
      </div>

      <div id="team-framed-portraits" data-webild-section="TeamFramedPortraits" data-webild-section-id="TeamFramedPortraits-1" data-section="team-framed-portraits">
        <TeamFramedPortraits
          title="Four Barbers on Deck"
          script="Our Team"
          items={[
            {
              name: "Gurjinder",
              role: "Founder & Master Barber",
              imageSrc: "https://img.b2bpic.net/free-photo/portrait-serious-middle-age-bearded-male-dressed-plaid-flannel-shirt-grey-background_613910-3721.jpg",
              imageAlt: "Portrait of serious middle age bearded male dressed in plaid flannel shirt over grey background."
            },
            {
              name: "Grace Price",
              role: "Senior Stylist & Fades",
              imageSrc: "https://img.b2bpic.net/free-photo/pleased-looking-down-young-beautiful-female-barber-uniform-wearing-glasses-combing-hair-isolated-blue-wall_141793-106074.jpg",
              imageAlt: "Pleased looking down young beautiful female barber in uniform wearing glasses combing hair isolated on blue wall"
            },
            {
              name: "Callum Hughes",
              role: "Beard Specialist & Barber",
              imageSrc: "https://img.b2bpic.net/free-photo/professional-bearded-barber-man-apron-showing-scissors-hairbrush-looking-confused-standing-orange-wall_141793-48506.jpg",
              imageAlt: "Professional bearded barber man in apron showing scissors and hairbrush looking confused standing over orange wall"
            },
            {
              name: "Olivia Graham",
              role: "Kids & Texture Barber",
              imageSrc: "https://img.b2bpic.net/free-photo/smiling-portrait-candid-laughing-woman-beach_285396-6718.jpg",
              imageAlt: "smiling woman portrait"
            },
            {
              name: "Andre Fletcher",
              role: "Precision Barber",
              imageSrc: "https://img.b2bpic.net/free-photo/stylish-bearded-male-with-tattooed-arms-dressed-shirt-posing-grey-background_613910-15701.jpg",
              imageAlt: "Stylish bearded male with tattooed arms, dressed in a shirt posing over grey background."
            },
            {
              name: "Leah Brooks",
              role: "Stylist & Colour Expert",
              imageSrc: "https://img.b2bpic.net/free-photo/young-beautiful-female-hairdresser-apron-holding-hair-cutting-machine-going-cut-her-hair-light_141793-58824.jpg",
              imageAlt: "Young beautiful female hairdresser in apron holding hair cutting machine going to cut her hair  over light"
            }
          ]}
        />
      </div>

      <div id="testimonial" data-webild-section="TestimonialPhotoQuote" data-webild-section-id="TestimonialPhotoQuote-1" data-section="testimonial" data-scene>
        <TestimonialPhotoQuote
          items={[
            {
              quote: "Been getting haircuts from Gurjinder for three years. Always detailed, neat, and takes his time.",
              name: "Prasun Sapkota",
              role: "Mays Hill Client"
            },
            {
              quote: "Been coming for over four years. Quality is always on point, great barber and a top bloke.",
              name: "Hamza Malik",
              role: "Regular Client"
            },
            {
              quote: "Really good service and nice staff. Best barber shop in Harris Park and Parramatta.",
              name: "Sushil Redhu",
              role: "Harris Park Client"
            }
          ]}
          imageSrc="https://img.b2bpic.net/free-photo/male-hairdresser-combing-hair-senior-client_23-2148181882.jpg"
          imageAlt="Male hairdresser combing hair of senior client"
        />
      </div>

      <div id="faq-plus-accordion" data-webild-section="FaqPlusAccordion" data-webild-section-id="FaqPlusAccordion-1" data-section="faq-plus-accordion">
        <FaqPlusAccordion
          title="Before you drop in"
          script="VISIT DETAILS"
          ariaLabel="Frequently asked questions"
          items={[
            {
              title: "DO YOU ACCEPT WALK-INS?",
              description: "Yes, we welcome walk-in visits daily until 8pm at our Mays Hill studio."
            },
            {
              title: "WHERE CAN I PARK?",
              description: "Free street parking is available right near the shop on Great Western Hwy."
            },
            {
              title: "IS YOUR SPACE INCLUSIVE?",
              description: "Downtown Hair Studio is an LGBTQ+ friendly and transgender safe space for all clients."
            },
            {
              title: "DO YOU CUT CHILDREN'S HAIR?",
              description: "Yes, our team is patient, friendly, and experienced with kid-friendly haircuts."
            },
            {
              title: "WHAT PAYMENT METHODS DO YOU ACCEPT?",
              description: "We accept debit cards, credit cards, and tap or mobile payments on-site."
            }
          ]}
          cta={{
            text: "CONTACT US",
            href: "#contact-plum-form"
          }}
        />
      </div>

      <div id="contact-plum-form" data-webild-section="ContactPlumForm" data-webild-section-id="ContactPlumForm-1" data-section="contact-plum-form">
        <ContactPlumForm
          title="Visit Our Studio"
          script="contact"
          options={[
            "Walk-in details",
            "Service questions",
            "General inquiry"
          ]}
          submitText="Send Message"
          labels={{
            name: "Name",
            email: "Email",
            enquiry: "Enquiry type",
            message: "Message",
            sending: "Sending...",
            sent: "Sent!",
            error: "Failed to send, try again",
            thanks: "Thanks! We will reply shortly."
          }}
        />
      </div>
    </>
  );
}
