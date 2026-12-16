import LinkList from "@/components/links/LinkList";
import LinksTopBar from "@/components/links/LinksTopBar";
import styles from "@/components/links/links.module.css";
import T from "@/components/T";
import data from "@/data/links.json";
import socialsData from "@/data/socials.json";
import { linksSchema, socialSchema } from "@/lib/schemas";
import type { Metadata, Viewport } from "next";
import { Bowlby_One } from "next/font/google";
import Image from "next/image";

const bowlby = Bowlby_One({ subsets: ["latin"], weight: ["400"] });

const DESCRIPTION =
  "All my links in one place: socials, portfolio and projects.";

export const metadata: Metadata = {
  metadataBase: new URL("https://keohengneitong.vercel.app"),
  title: "Neitong | Links",
  description: DESCRIPTION,
  alternates: { canonical: "/links" },
  openGraph: {
    title: "Keo Hengneitong",
    description: DESCRIPTION,
    url: "/links",
    images: [{ url: "/img/links/share.jpg", width: 600, height: 600 }],
  },
  twitter: { card: "summary" },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  // Lets the photo reach the edges of phones with a notch
  viewportFit: "cover",
  themeColor: "#0f4c81",
};

// One page for social media bios. The site's menu and footer are hidden here
// (see data-links-page in globals.css).
export default function LinksPage() {
  const { links } = linksSchema.parse(data);
  const { socials } = socialSchema.parse(socialsData);

  return (
    <article data-links-page className={styles.page}>
      <LinksTopBar />
      <div className={styles.hero}>
        {/* Already sized and compressed */}
        <Image
          src="/img/links/hero.webp"
          alt="Neitong outdoors under a blue sky"
          width={720}
          height={1280}
          priority
          unoptimized
        />
      </div>
      <div className={styles.content}>
        <h1 className={bowlby.className}>Keo Hengneitong</h1>
        <p>
          <T
            en="Software engineer from Cambodia"
            km="វិស្វករកម្មវិធីមកពីកម្ពុជា"
          />
        </p>
        <LinkList links={[...links, ...socials]} />
      </div>
    </article>
  );
}
