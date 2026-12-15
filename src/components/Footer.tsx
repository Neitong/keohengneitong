import Link from "next/link";
import Socials from "./Socials";
import T from "./T";

export default function Footer() {
  return (
    <footer className="w-full pt-8">
      <div className="mx-auto flex max-w-3xl flex-col items-center justify-center px-5 pb-8 sm:flex-row-reverse sm:justify-between sm:px-8">
        <Socials />
        <section className="mt-8 text-center sm:mt-0 sm:text-left">
          <p className="text-xs text-muted-foreground">
            &copy; {new Date().getFullYear()}{" "}
            <Link className="link" href="/">
              keohengneitong.vercel.app
            </Link>{" "}
            |{" "}
            <Link className="link font-bold" href="/privacy">
              <T en="privacy?" km="ឯកជនភាព?" />
            </Link>
          </p>
        </section>
      </div>
    </footer>
  );
}
