"use client";

import { hallIds, type HallId } from "@/constants/halls";
import { List } from "lucide-react";
import { Button } from "../ui/button";

export type HallFilter = "ALL" | HallId;

type HallbuttonProps = {
  selectedHall: HallFilter;
  onSelectHall: (hall: HallFilter) => void;
};

const getHallButtonClass = (isSelected: boolean) =>
  `h-8 px-3 sm:h-9 sm:px-4 rounded-full text-xs sm:text-sm font-medium whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
    isSelected
      ? "bg-neutral-950 text-white dark:bg-white dark:text-neutral-950"
      : "bg-white text-neutral-900 border border-neutral-200 hover:bg-neutral-100 dark:bg-transparent dark:text-neutral-200 dark:border-neutral-800 dark:hover:bg-neutral-800"
  }`;

export const Hallbutton = ({ selectedHall, onSelectHall }: HallbuttonProps) => {
  const activeHall: HallFilter = selectedHall ?? "ALL";

  return (
    <div role="group" aria-label="Filter by cinema hall" className="flex flex-wrap items-center gap-2 sm:gap-2.5 w-full py-1">
      <List className="w-4 h-4 text-neutral-600 dark:text-neutral-400 shrink-0 mr-0.5 sm:mr-1" />

      <Button type="button" aria-pressed={activeHall === "ALL"} onClick={() => onSelectHall("ALL")} className={getHallButtonClass(activeHall === "ALL")}>
        All halls
      </Button>

      {hallIds.map((id) => {
        const isSelected = activeHall === id;

        return (
          <Button key={id} type="button" aria-pressed={isSelected} onClick={() => onSelectHall(id)} className={getHallButtonClass(isSelected)}>
            Hall {id}
          </Button>
        );
      })}
    </div>
  );
};
