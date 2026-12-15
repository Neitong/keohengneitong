import T from "@/components/T";
import { promises as fs } from "fs";
import path from "path";
import ReactMarkdown from "react-markdown";

async function getPrivacyContent(file: string) {
  const filePath = path.join(process.cwd(), 'src/data', file);
  const content = await fs.readFile(filePath, 'utf-8');
  return content;
}

export default async function PrivacyPage() {
  const [english, khmer] = await Promise.all([
    getPrivacyContent("privacy.md"),
    getPrivacyContent("privacy.km.md"),
  ]);
  
  return (
    <article className="mt-8 flex flex-col gap-8 pb-16">
      <h1 className="title"><T en="privacy policy." km="គោលការណ៍ឯកជនភាព" /></h1>
      
      <div className="prose dark:prose-invert">
        <T
          en={<ReactMarkdown>{english}</ReactMarkdown>}
          km={<ReactMarkdown>{khmer}</ReactMarkdown>}
        />
      </div>
    </article>
  );
}