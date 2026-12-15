import Projects from "@/components/Projects";
import T from "@/components/T";

export default async function ProjectPage() {
  return (
    <article className="mt-8 flex flex-col gap-8 pb-16">
      <h1 className="title">
        <T en="my projects." km="គម្រោងរបស់ខ្ញុំ" />
      </h1>

      <Projects aboveFold />
    </article>
  );
}
