import HeroArchPoster from "@/components/sections/hero/HeroArchPoster";
import ServicesNightList from "@/components/sections/features/ServicesNightList";
import StatementPlusConcept from "@/components/sections/statement/StatementPlusConcept";
import CrewImageBlock from "@/components/sections/team/CrewImageBlock";
import ShopPhotoGallery from "@/components/sections/gallery/ShopPhotoGallery";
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
          labelRight="Open daily until 8pm"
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
              imageSrc: "https://storage.googleapis.com/webild/users/user_3Mm2znDqcOnmWNNsayzwhIwcnAa/uploaded-1796972238484-enqpiqa2.jpg?_wi=1",
              imageAlt: "Downtown Hair Studio barber styling client's hair"
            },
            {
              title: "Modern Studio",
              description: "Spotless interior crafted for a relaxed, comfortable atmosphere.",
              imageSrc: "https://storage.googleapis.com/webild/users/user_3Mm2znDqcOnmWNNsayzwhIwcnAa/uploaded-1796972238486-ktzdyex2.jpg",
              imageAlt: "Downtown Hair Studio modern studio interior and styling stations"
            },
            {
              title: "Easy Tap Payments",
              description: "Debit, credit, and contact-free mobile tap payments accepted.",
              imageSrc: "https://storage.googleapis.com/webild/users/user_3Mm2znDqcOnmWNNsayzwhIwcnAa/uploaded-1796972238485-t22107ej.jpg",
              imageAlt: "Downtown Hair Studio counter and reception area"
            },
            {
              title: "Free Parking",
              description: "Hassle-free street parking available right outside our studio.",
              imageSrc: "https://storage.googleapis.com/webild/users/user_3Mm2znDqcOnmWNNsayzwhIwcnAa/uploaded-1796972238486-7oz065lm.jpg",
              imageAlt: "Downtown Hair Studio storefront at Mays Hill"
            },
            {
              title: "Open Until 8pm",
              description: "Walk-ins are welcome daily with flexible evening availability.",
              imageSrc: "https://storage.googleapis.com/webild/users/user_3Mm2znDqcOnmWNNsayzwhIwcnAa/uploaded-1796972238483-dq71xrvs.jpg?_wi=1",
              imageAlt: "Downtown Hair Studio interior"
            }
          ]}
          imageSrc="https://storage.googleapis.com/webild/users/user_3Mm2znDqcOnmWNNsayzwhIwcnAa/uploaded-1796972238483-dq71xrvs.jpg?_wi=2"
          imageAlt="Downtown Hair Studio interior with hexagonal lights and barber chairs"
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

      <div id="crew" data-webild-section="CrewImageBlock" data-webild-section-id="CrewImageBlock-1" data-section="crew">
        <CrewImageBlock
          label="MEET THE CREW"
          title="Four skilled barbers. One standard."
          subtitle="With years of experience and sharp attention to detail, our team delivers consistent quality haircuts, smooth fades, and precision beard trims daily."
          imageSrc="https://storage.googleapis.com/webild/users/user_3Mm2znDqcOnmWNNsayzwhIwcnAa/uploaded-1796983981153-aupt2z9h.jpg"
          imageAlt="Downtown Hair Studio crew of four barbers in maroon shirts"
        />
      </div>

      <div id="gallery" data-webild-section="ShopPhotoGallery" data-webild-section-id="ShopPhotoGallery-1" data-section="gallery">
        <ShopPhotoGallery
          label="STUDIO GALLERY"
          title="Inside Downtown Hair Studio"
          description="Explore our modern Mays Hill barbershop, custom hexagon lighting, and the crew dedicated to your style."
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
          imageSrc="https://storage.googleapis.com/webild/users/user_3Mm2znDqcOnmWNNsayzwhIwcnAa/uploaded-1796983981151-l6wr96ih.jpg"
          imageAlt="Downtown Hair Studio storefront lit up at night with hexagon ceiling lights visible"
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
