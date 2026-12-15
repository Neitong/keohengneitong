import ContactForm from "@/components/ContactForm";
import T from "@/components/T";

export default function ContactPage() {
  return (
    <article className="mt-8 flex flex-col gap-8 pb-16">
      <h1 className="title">
        <T en="contact me." km="ទាក់ទងខ្ញុំ" />
      </h1>

      <ContactForm />
    </article>
  );
}
