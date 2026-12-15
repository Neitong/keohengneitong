import { ArrowLeftIcon } from "@radix-ui/react-icons";
import LinkWithIcon from "../components/LinkWithIcon";
import T from "../components/T";

export default function NotFound() {
  return (
    <article className="mt-8 flex flex-col gap-8 pb-16">
      <div className="min-h-full px-4 sm:px-6 sm:py-24 md:grid md:place-items-center lg:px-8">
        <div className="mx-auto max-w-max">
          <section className="sm:flex">
            <p className="title text-muted-foreground">404</p>
            <div className="sm:ml-6">
              <div className="sm:border-l sm:border-gray-200 sm:pl-6">
                <h1 className="title sm:text-5xl">
                  <T
                    en={
                      <>
                        cannot find <i>leh</i>...
                      </>
                    }
                    km="រកមិនឃើញទេ..."
                  />
                </h1>
                <p className="mt-1 text-base text-muted-foreground">
                  <T
                    en={
                      <>
                        Maybe I renamed or deleted the page <i>liao</i>. Try
                        again <i>lor</i>.
                      </>
                    }
                    km="ប្រហែលខ្ញុំបានប្តូរឈ្មោះ ឬលុបទំព័រនេះហើយ។ សូមសាកម្តងទៀត។"
                  />
                </p>
              </div>
              <div className="mt-10 flex space-x-3 sm:border-l sm:border-transparent sm:pl-6">
                <LinkWithIcon
                  href="/"
                  text={<T en="back to home" km="ត្រឡប់ទៅទំព័រដើម" />}
                  icon={<ArrowLeftIcon className="size-5" />}
                  position="left"
                />
              </div>
            </div>
          </section>
        </div>
      </div>
    </article>
  );
}
