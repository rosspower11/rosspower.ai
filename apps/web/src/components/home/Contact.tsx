import { Container } from "@/components/layout/Container";
import { Section } from "@/components/layout/Section";
import { websiteEnquiryTypes } from "@/content/contact";
import { contact, keynotes } from "@/content/onepage";
import { ContactForm } from "@rosspower/ui/components/ContactForm";
import { SectionHead } from "./SectionHead";

/** Contact: the enquiry form at the foot of the page, where every "Book Ross" button lands. */
export function Contact() {
  return (
    <Section id="contact" aria-labelledby="contact-title">
      <Container className="grid gap-10 laptop:grid-cols-12 laptop:gap-x-10">
        <SectionHead
          id="contact-title"
          title={contact.label}
          body={contact.body}
          className="laptop:col-span-5"
        />
        <div className="laptop:col-span-7">
          <ContactForm source="website" thanks={contact.thanks} talks={keynotes} types={websiteEnquiryTypes} />
        </div>
      </Container>
    </Section>
  );
}
