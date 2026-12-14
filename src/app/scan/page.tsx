"use client";

import React from "react";
import { useZxing } from "react-zxing";
import { Button } from "@/components/ui/button";
import { Camera } from "lucide-react";

const Page = () => {
  return (
    <div className="min-h-screen flex items-center justify-center flex-col px-4 py-8">
      <div className="flex flex-col w-full max-w-md">
        <div className="text-xs font-semibold tracking-widest uppercase text-neutral-500">CINEMA ENTRANCE</div>
        <div className="text-2xl font-bold mt-1">Scan. Check. Enjoy.</div>
        <div className="text-sm text-neutral-600 mt-1 mb-4">Scan a guest's ticket to view their booking. Staff PIN is required to check.</div>
        <div className="w-full aspect-square border border-[#525252] rounded-xl p-6">
          <video className="h-72 w-105 rounded-xl bg-black dark:bg-white"></video>
          <Button className="w-full h-12 mt-2">
            {" "}
            <Camera /> Enable camera{" "}
          </Button>
          <div className="text-xs text-[#A1A1A1] mt-4">Camera access requires HTTPS or localhost. Scan only Box Office tickets. The camera stops after a successful scan.</div>
        </div>
      </div>
    </div>
  );
};

export default Page;
