import Link from "next/link";

type DemographicResults = {
  race: Record<string, number>;
  age: Record<string, number>;
  gender: Record<string, number>;
};

// Screenshot-matching placeholder values.
// Replace these with the API response when it's connected.
const results: DemographicResults = {
  race: {
    "South asian": 0.36,
    Black: 0.31,
    White: 0.18,
    "Southeast asian": 0.06,
    "East asian": 0.05,
    "Middle eastern": 0.01,
    "Latino hispanic": 0,
  },
  age: { "20-29": 1 },
  gender: { Female: 1 },
};

function formatPercent(value: number) {
  return `${Math.round(value * 100)}%`;
}

function getTopPrediction(predictions: Record<string, number>) {
  return Object.entries(predictions).sort(
    ([, scoreA], [, scoreB]) => scoreB - scoreA,
  )[0];
}

export default function DemographicsPage() {
  const topRace = getTopPrediction(results.race);
  const topAge = getTopPrediction(results.age);
  const topGender = getTopPrediction(results.gender);

  // The screenshot's confidence circle shows the top race confidence.
  const confidence = topRace?.[1] ?? 0;

  return (
    <main className="flex min-h-screen flex-col bg-white px-6 py-6 text-[#1b1b1b] sm:px-10 lg:px-16">
      {/* Header */}
      <header className="flex items-center justify-between">
        <div className="flex items-center gap-8">
          <Link href="/" className="text-sm font-semibold">
            SKINSTRIC
          </Link>
          <span className="text-sm font-semibold text-black/50">[ INTRO ]</span>
        </div>

        <button
          type="button"
          className="bg-[#1b1b1b] px-6 py-4 text-xs font-semibold text-white"
        >
          ENTER CODE
        </button>
      </header>

      {/* Page heading */}
      <section className="mb-10 mt-16">
        <p className="text-sm font-semibold">A.I. ANALYSIS</p>
        <h1 className="mt-1 text-6xl font-light uppercase leading-none tracking-[-0.06em] sm:text-7xl lg:text-[7.5rem]">
          Demographics
        </h1>
        <p className="mt-4 text-sm sm:text-base">PREDICTED RACE &amp; AGE</p>
      </section>

      {/* Results */}
      <section
        aria-label="Demographic analysis results"
        className="grid flex-1 grid-cols-1 gap-5 lg:grid-cols-[minmax(180px,0.55fr)_minmax(360px,3fr)_minmax(280px,1.2fr)]"
      >
        {/* Summary cards */}
        <div className="flex flex-col gap-4">
          <SummaryCard
            value={topRace?.[0] ?? "—"}
            label="RACE"
            active
          />
          <SummaryCard value={topAge?.[0] ?? "—"} label="AGE" />
          <SummaryCard value={topGender?.[0] ?? "—"} label="SEX" />
        </div>

        {/* Confidence graphic */}
        <div className="relative flex min-h-[360px] items-center justify-center border-t border-black bg-[#f2f2f4] p-6 sm:min-h-[500px]">
          <h2 className="absolute left-6 top-6 text-3xl font-light capitalize sm:text-5xl">
            {topRace?.[0] ?? "No prediction"}
          </h2>

          <div
            role="img"
            aria-label={`${formatPercent(confidence)} confidence for ${topRace?.[0] ?? "the top race prediction"}`}
            className="grid size-64 place-items-center rounded-full p-[10px] sm:size-80 lg:size-[min(55vw,42rem)]"
            style={{
              background: `conic-gradient(#1b1b1b ${confidence * 360}deg, #d7d7d7 ${confidence * 360}deg)`,
            }}
          >
            <div className="grid size-full place-items-center rounded-full bg-[#f2f2f4]">
              <span className="text-5xl font-light sm:text-6xl">
                {formatPercent(confidence)}
              </span>
            </div>
          </div>
        </div>

        {/* Prediction list */}
        <div className="border-t border-black bg-[#f2f2f4]">
          <div className="flex justify-between px-5 py-5 text-sm sm:text-base">
            <h2>RACE</h2>
            <span>A.I. CONFIDENCE</span>
          </div>

          <ul>
            {Object.entries(results.race)
              .sort(([, scoreA], [, scoreB]) => scoreB - scoreA)
              .map(([label, score]) => {
                const isTopPrediction = label === topRace?.[0];

                return (
                  <li
                    key={label}
                    className={`flex items-center justify-between gap-4 px-5 py-4 sm:py-5 ${
                      isTopPrediction
                        ? "bg-[#1b1b1b] text-white"
                        : "text-[#1b1b1b]"
                    }`}
                  >
                    <span className="flex items-center gap-4">
                      <span aria-hidden="true" className="text-lg">
                        ◇
                      </span>
                      {label}
                    </span>
                    <span>{formatPercent(score)}</span>
                  </li>
                );
              })}
          </ul>
        </div>
      </section>

      {/* Bottom navigation */}
      <footer className="mt-8 flex items-center justify-between gap-4">
        <Link
          href="/result"
          className="flex items-center gap-4 text-sm font-semibold"
        >
          <span className="grid size-12 rotate-45 place-items-center border border-black">
            <span className="-rotate-45" aria-hidden="true">◀</span>
          </span>
          BACK
        </Link>

        <p className="hidden text-center text-sm text-[#9b9b9b] sm:block sm:text-base">
          If A.I. estimate is wrong, select the correct one.
        </p>

        <Link
          href="/"
          className="flex items-center gap-4 text-sm font-semibold"
        >
          HOME
          <span className="grid size-12 rotate-45 place-items-center border border-black">
            <span className="-rotate-45" aria-hidden="true">▶</span>
          </span>
        </Link>
      </footer>
    </main>
  );
}

function SummaryCard({
  value,
  label,
  active = false,
}: {
  value: string;
  label: string;
  active?: boolean;
}) {
  return (
    <div
      className={`flex min-h-32 flex-col justify-between border-t border-black p-5 ${
        active ? "bg-[#1b1b1b] text-white" : "bg-[#f2f2f4] text-[#1b1b1b]"
      }`}
    >
      <p className="text-lg font-semibold capitalize">{value}</p>
      <p className="text-sm font-semibold">{label}</p>
    </div>
  );
}
