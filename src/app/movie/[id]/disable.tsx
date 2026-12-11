import { Armchair } from "lucide-react";
import React from "react";

export const disable = () => {
  return (
    <div className="w-130 min-h-76 border border-[#E5E5E5] rounded-xl p-6 flex flex-col items-center justify-center gap-2 text-center">
      <Armchair className="text-neutral-400" size={28} />
      <div className="text-sm font-medium">First choose your showtime</div>
      <div className="text-xs text-[#737373]">Then make yourself comfortable</div>
    </div>
  );
};
