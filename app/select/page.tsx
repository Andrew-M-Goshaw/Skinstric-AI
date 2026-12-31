import Link from "next/link";

type Category = {
  label: string;
  href?: string;
  active: boolean;
};

const categories: Category[] = [
  { label: "DEMOGRAPHICS", href: "/demographics", active: true },
  { label: "SKIN TYPE DETAILS", active: false },
  { label: "COSMETIC CONCERNS", active: false },
  { label: "WEATHER", active: false },
];

export default function SelectPage() {
  return (
    <main className="flex min-h-screen flex-col bg-white px-6 py-6 text-[#171717] sm:px-10 lg:px-14">
      <header className="flex items-center justify-between">
        <div className="flex items-center gap-7">
          <Link href="/" className="text-sm font-semibold">
            SKINSTRIC
          </Link>
          <span className="text-sm font-medium text-gray-500">[ INTRO ]</span>
        </div>

        <button
          type="button"
          className="bg-[#191919] px-5 py-4 text-xs font-semibold text-white shadow-sm"
        >
          ENTER CODE
        </button>
      </header>

      <section className="mt-8">
        <h1 className="text-2xl font-semibold">A.I. ANALYSIS</h1>
        <p className="mt-4 text-base sm:text-lg">
          A.I. HAS ESTIMATED THE FOLLOWING.
        </p>
        <p className="mt-2 text-base sm:text-lg">
          FIX ESTIMATED INFORMATION IF NEEDED.
        </p>
      </section>

      {/* Category menu */}
      <nav
        aria-label="Analysis categories"
        className="my-auto flex justify-center py-12"
      >
        <div className="grid grid-cols-2 gap-2 sm:gap-3">
          {categories.map((category) => {
            const diamondClasses =
              "flex aspect-square w-[min(34vw,190px)] rotate-45 items-center justify-center bg-[#f3f3f5] transition-colors hover:bg-[#d9dadd] sm:w-[min(25vw,270px)]";

            const labelClasses =
              "block -rotate-45 px-3 text-center text-xs font-semibold leading-5 sm:text-base lg:text-lg";

            if (category.href) {
              return (
                <Link
                  key={category.label}
                  href={category.href}
                  className={`${diamondClasses} focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-black`}
                  aria-label={`View ${category.label.toLowerCase()}`}
                >
                  <span className={labelClasses}>{category.label}</span>
                </Link>
              );
            }
            return (
              <button
                key={category.label}
                type="button"
                disabled
                className={`${diamondClasses} cursor-not-allowed text-gray-500`}
                aria-label={`${category.label}, coming soon`}
              >
                <span className={labelClasses}>{category.label}</span>
              </button>
            );
          })}
        </div>
      </nav>

      <footer className="flex items-center justify-between pb-2">
        <Link
          href="/result"
          className="flex items-center gap-4 text-sm font-semibold sm:gap-6 sm:text-base"
        >
          <span
            aria-hidden="true"
            className="flex size-14 rotate-45 items-center justify-center border border-black sm:size-16"
          >
            <span className="-rotate-45">◀</span>
          </span>
          <span>BACK</span>
        </Link>

        <button
          type="button"
          disabled
          className="flex cursor-not-allowed items-center gap-4 text-sm font-semibold text-gray-500 sm:gap-6 sm:text-base"
        >
          <span>GET SUMMARY</span>
          <span
            aria-hidden="true"
            className="flex size-14 rotate-45 items-center justify-center border border-gray-400 sm:size-16"
          >
            <span className="-rotate-45">▶</span>
          </span>
        </button>
      </footer>
    </main>
  );
}
