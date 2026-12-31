"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

type Scores = Record<string, number>;

type DemographicResults = {
  race: Scores;
  age: Scores;
  gender: Scores;
};

type Attribute = keyof DemographicResults;

const attributes: Attribute[] = ["race", "age", "gender"];

// Replace with the exact URL from your API instructions.
const LEVEL_2_ENDPOINT =
  "https://us-central1-api-skinstric-ai.cloudfunctions.net/skinstricPhaseTwo";

const response = await fetch(LEVEL_2_ENDPOINT, {
  method: "POST",
  headers: {
    "Content-Type": "application/json",
  },
  body: JSON.stringify({
    message:
      "SUCCESS: You hit the Level 2 API. Image is a valid Base64 String.",
    data: {
      race: {
        black: 0.11956584717786628,
        white: 0.1280179046276461,
        "southeast asian": 0.06297961651829671,
        "south asian": 0.1425984353728242,
        "latino hispanic": 0.0619650872094126,
        "east asian": 0.2525825951799374,
        "middle eastern": 0.23229411391401664,
      },
      age: {
        "20-29": 0.031678993030692736,
        "30-39": 0.14951751927400894,
        "40-49": 0.21423285073736906,
        "10-19": 0.060884420054723574,
        "50-59": 0.14185781411091578,
        "3-9": 0.11754071465957916,
        "60-69": 0.0640062076182385,
        "70+": 0.10014548458462194,
        "0-2": 0.12013599592985022,
      },
      gender: {
        male: 0.520499217733165,
        female: 0.47950078226683496,
      },
    },
  }),
});

if (!response.ok) {
  throw new Error(`Level 2 request failed: ${response.status}`);
}

const data = await response.json();
// Use `data` to update your results/state.

function formatPercent(value: number): string {
  return `${(value * 100).toFixed(2)}%`;
}

function getSortedPredictions(scores: Scores) {
  return Object.entries(scores).sort(
    ([, scoreA], [, scoreB]) => scoreB - scoreA,
  );
}

function getTopPrediction(scores: Scores): [string, number] | undefined {
  return getSortedPredictions(scores)[0];
}

function SummaryCard({
  value,
  label,
  active = false,
  onClick,
}: {
  value: string;
  label: string;
  active?: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={`flex min-h-32 flex-col justify-between border border-black p-5 ${
        active ? "bg-[#1b1b1b] text-white" : "bg-[#f2f2f4] text-[#1b1b1b]"
      }`}
    >
      <span className="text-lg font-semibold capitalize">{value}</span>
      <span className="text-sm font-semibold">{label}</span>
    </button>
  );
}

export default function DemographicsPage() {
  const [results, setResults] = useState<DemographicResults | null>(null);
  const [selected, setSelected] = useState<Partial<Record<Attribute, string>>>(
    {},
  );
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const [activeAttribute, setActiveAttribute] = useState<Attribute>("race");

  useEffect(() => {
    async function loadDemographics() {
      try {
        const saved = sessionStorage.getItem("demographicsResults");

        if (!saved) {
          throw new Error("No results found. Please upload an image again.");
        }

        const data = JSON.parse(saved);

        if (!data.race || !data.age || !data.gender) {
          throw new Error(
            "The API response must include race, age, and gender score maps.",
          );
        }

        const nextResults: DemographicResults = {
          race: data.race,
          age: data.age,
          gender: data.gender,
        };

        setResults(nextResults);

        // Initially select the highest-scoring prediction in each category.
        setSelected({
          race: getTopPrediction(nextResults.race)?.[0],
          age: getTopPrediction(nextResults.age)?.[0],
          gender: getTopPrediction(nextResults.gender)?.[0],
        });
      } catch (err) {
        setError(
          err instanceof Error ? err.message : "Unable to load demographics.",
        );
      } finally {
        setIsLoading(false);
      }
    }

    loadDemographics();
  }, []);

  if (isLoading) {
    return (
      <main className="grid min-h-screen place-items-center bg-white p-6 text-[#1b1b1b]">
        <p role="status">Analyzing demographics…</p>
      </main>
    );
  }

  if (error || !results) {
    return (
      <main className="grid min-h-screen place-items-center bg-white p-6 text-[#1b1b1b]">
        <div className="max-w-lg text-center">
          <h1 className="text-2xl font-semibold">Unable to show results</h1>
          <p className="mt-3 text-sm">{error || "No results were returned."}</p>
          <Link className="mt-6 inline-block underline" href="/select">
            Back to image selection
          </Link>
        </div>
      </main>
    );
  }

  const scores = results[activeAttribute];
  const selectedLabel = selected[activeAttribute];
  const confidence = selectedLabel ? (scores[selectedLabel] ?? 0) : 0;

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
          {attributes.map((attribute) => (
            <SummaryCard
              key={attribute}
              label={attribute.toUpperCase()}
              value={selected[attribute] ?? "—"}
              active={activeAttribute === attribute}
              onClick={() => setActiveAttribute(attribute)}
            />
          ))}
        </div>

        {/* Confidence graphic */}
        <div className="relative flex min-h-[360px] items-center justify-center border-t border-black bg-[#f2f2f4] p-6 sm:min-h-[500px]">
          <h2 className="absolute left-6 top-6 text-3xl font-light capitalize sm:text-5xl">
            {selected.race ?? "No prediction"}
          </h2>

          <div
            role="img"
            aria-label={`${formatPercent(confidence)} confidence for ${
              selected.race ?? "the top race prediction"
            }`}
            className="grid size-64 place-items-center rounded-full p-[10px] sm:size-80 lg:size-[min(55vw,42rem)]"
            style={{
              background: `conic-gradient(#1b1b1b ${
                confidence * 360
              }deg, #d7d7d7 ${confidence * 360}deg)`,
            }}
          >
            <div className="grid size-full place-items-center rounded-full bg-[#f2f2f4]">
              <span className="text-5xl font-light sm:text-6xl">
                {formatPercent(confidence)}
              </span>
            </div>
          </div>
        </div>

        {/* Clickable prediction list */}
        <div className="border-t border-black bg-[#f2f2f4]">
          <div className="flex justify-between px-5 py-5 text-sm sm:text-base">
            <h2>RACE</h2>
            <span>A.I. CONFIDENCE</span>
          </div>

          <ul>
            {getSortedPredictions(results.race).map(([label, score]) => {
              const isSelected = selected.race === label;

              return (
                <li key={label}>
                  <button
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() =>
                      setSelected((current) => ({
                        ...current,
                        race: label,
                      }))
                    }
                    className={`flex w-full items-center justify-between gap-4 px-5 py-4 text-left sm:py-5 ${
                      isSelected
                        ? "bg-[#1b1b1b] text-white"
                        : "text-[#1b1b1b] hover:bg-black/5"
                    }`}
                  >
                    <span className="flex items-center gap-4">
                      <span aria-hidden="true" className="text-lg">
                        {isSelected ? "◆" : "◇"}
                      </span>
                      {label}
                    </span>
                    <span>{formatPercent(score)}</span>
                  </button>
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
          <span
            aria-hidden="true"
            className="grid size-12 rotate-45 place-items-center border border-black"
          >
            <span className="-rotate-45">◀</span>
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
          <span
            aria-hidden="true"
            className="grid size-12 rotate-45 place-items-center border border-black"
          >
            <span className="-rotate-45">▶</span>
          </span>
        </Link>
      </footer>
    </main>
  );
}
