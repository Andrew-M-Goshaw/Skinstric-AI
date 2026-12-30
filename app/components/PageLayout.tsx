import Link from "next/link";

// app/components/Header.tsx
type HeaderProps = {
  section: string;
};

export default function Header({ section }: HeaderProps) {
  return (
    <header className="relative z-[2] flex h-16 items-center px-7 text-xs">
      <Link
        className="text-inherit font-bold no-underline"
        href="/"
        aria-label="Skinstric home"
      >
        SKINSTRIC
      </Link>
      <span className="ml-[14px] text-[#777]">[ {section} ]</span>
      <button
        className="ml-auto px-4 py-[10px] border-0 bg-[#1a1b1c] text-white text-[10px]"
        type="button"
      >
        ENTER CODE
      </button>
    </header>
  );
}
