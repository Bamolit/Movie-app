"use client";

import { useState } from "react";
import { hallIds, type HallId } from "@/constants/halls";
import { List } from "lucide-react";
import { Button } from "../ui/button";

export type HallFilter = "ALL" | HallId;

type HallbuttonProps = {
  selectedHall: HallFilter;
  onSelectHall: (hall: HallFilter) => void;
};

export const Hallbutton = ({ selectedHall: controlledHall, onSelectHall }: HallbuttonProps) => {
  const [internalHall, setInternalHall] = useState<HallFilter>("ALL");
  const activeHall = controlledHall ?? internalHall;

  const handleSelect = (hall: HallFilter) => {
    setInternalHall(hall);
    onSelectHall?.(hall);
  };

  return (
    <div className="flex items-center gap-2.5 overflow-x-auto py-1 no-scrollbar">
      <List className="w-4 h-4 text-neutral-600 dark:text-neutral-400 shrink-0 mr-1" />

      <Button
        type="button"
        onClick={() => handleSelect("ALL")}
        className={`h-9 px-4 rounded-full text-sm font-medium whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
          activeHall === "ALL"
            ? "bg-neutral-950 text-white dark:bg-white dark:text-neutral-950"
            : "bg-white text-neutral-900 border border-neutral-200 hover:bg-neutral-100 dark:bg-transparent dark:text-neutral-200 dark:border-neutral-800 dark:hover:bg-neutral-800"
        }`}
      >
        All halls
      </Button>

      {hallIds.map((id) => {
        const isSelected = activeHall === id;

        return (
          <Button
            key={id}
            type="button"
            onClick={() => handleSelect(id)}  
            className={`h-9 px-4 rounded-full text-sm font-medium whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
              isSelected
                ? "bg-neutral-950 text-white dark:bg-white dark:text-neutral-950"
                : "bg-white text-neutral-900 border border-neutral-200 hover:bg-neutral-100 dark:bg-transparent dark:text-neutral-200 dark:border-neutral-800 dark:hover:bg-neutral-800"
            }`}
          >
            Hall {id}
          </Button>
        );
      })}
    </div>
  );
};
