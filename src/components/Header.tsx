import { ThemeChanger } from "./Theme";
import { Clapperboard, ScanLine } from "lucide-react";
import Link from "next/link";

export const Headerlay = () => {
  return (
    <header className="flex flex-col mt-3 w-full">
      <div className="flex items-center justify-between px-4 md:px-10 lg:mx-28 lg:px-0">
        <Link href="/" className="flex items-center gap-2 shrink-0">
          <div className="flex items-center justify-center p-2 rounded-lg bg-black dark:bg-white">
            <Clapperboard size={20} className="text-white dark:text-black" />
          </div>
          <div className="text-2xl font-bold whitespace-nowrap">Box Office</div>
        </Link>

        <div className="flex items-center gap-2 sm:gap-4 shrink-0">
          <Link href="/" className="hidden sm:block text-sm whitespace-nowrap">
            Now showing
          </Link>
          <Link href="/scan " className="cursor-pointer rounded-md p-2 transition-all duration-200 hover:bg-gray-100 dark:hover:bg-gray-800">
            <ScanLine size={18} />
          </Link>

          <ThemeChanger />
        </div>
      </div>

      <div className="border mt-4.5 w-full" />
    </header>
  );
};
