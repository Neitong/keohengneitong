import Experience from "@/components/Experience";
import LinkWithIcon from "@/components/LinkWithIcon";
import Projects from "@/components/Projects";
import Socials from "@/components/Socials";
import SwipeCards from "@/components/SwipeCards";
import T from "@/components/T";
import { Button } from "@/components/ui/Button";
import { ArrowRightIcon, FileDown } from "lucide-react";
import Link from "next/link";

import homeContent from "@/data/home.json";

const NEITONG_BIRTH_YEAR = "2005-04-14";
const LIMIT = 4; // projects shown on the home page

export default function Home() {
  const currentAge =
    new Date().getFullYear() - new Date(NEITONG_BIRTH_YEAR).getFullYear();

  return (
    <article className="mt-8 flex flex-col gap-16 pb-16">
      <section className="flex flex-col items-start gap-8 md:flex-row-reverse md:items-center md:justify-between">
        <SwipeCards className="md:mr-8" />

        <div className="flex max-w-[320px] flex-col sm:max-w-full">
          <h1 className="title text-balance text-4xl sm:text-5xl">
            <T
              en={homeContent.introduction.greeting}
              km={homeContent.introduction.greetingKm}
            />
          </h1>

          <p className="mt-2 whitespace-nowrap text-sm font-medium sm:text-base">
            <T
              en={`${currentAge}yo software engineer from Cambodia`}
              km={`វិស្វករកម្មវិធី អាយុ ${currentAge} ឆ្នាំ មកពីកម្ពុជា`}
            />
          </p>

          <p className="mt-4 max-w-sm text-balance text-sm sm:text-base">
            <T
              en={homeContent.introduction.description}
              km={homeContent.introduction.descriptionKm}
            />
          </p>
          <p className="mt-6 text-xs font-light">
            <T
              en={homeContent.introduction.escalation.text}
              km={homeContent.introduction.escalation.textKm}
            />
            &nbsp;
            <Link
              href={homeContent.escalationLink.href}
              target="_blank"
              className="link font-semibold underline"
              title={homeContent.escalationLink.title}
            >
              <T
                en={homeContent.introduction.escalation.linkText}
                km={homeContent.introduction.escalation.linkTextKm}
              />
            </Link>
            &nbsp;
            <T
              en={homeContent.introduction.escalation.suffix}
              km={homeContent.introduction.escalation.suffixKm}
            />
          </p>

          <section className="mt-6 flex flex-wrap items-center gap-4">
            <Link href="/resume.pdf" target="_blank" prefetch={false}>
              <Button variant="outline">
                <span className="font-semibold">
                  <T en="Resume" km="ប្រវត្តិរូប" />
                </span>
                <FileDown className="ml-2 size-5" />
              </Button>
            </Link>
            <Socials />
          </section>
        </div>
      </section>

      <Experience />

      <section className="flex flex-col gap-8">
        <div className="flex justify-between">
          <h2 className="title text-2xl sm:text-3xl">
            <T en="featured projects" km="គម្រោងលេចធ្លោ" />
          </h2>
          <LinkWithIcon
            href="/projects"
            position="right"
            icon={<ArrowRightIcon className="size-5" />}
            text={<T en="view more" km="មើលបន្ថែម" />}
          />
        </div>
        <Projects limit={LIMIT} />
      </section>
    </article>
  );
}
