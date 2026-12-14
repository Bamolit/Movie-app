"use client";

import { Camera } from "lucide-react";

import { useZxing } from "react-zxing";
import { useState } from "react";
import { useRouter } from "next/navigation";

const Scan = () => {
  const router = useRouter();
  const [result, setResult] = useState("");
  const [cameraEnabled, setCameraEnabled] = useState(false);
  const { ref } = useZxing({
    paused: !cameraEnabled,
    onDecodeResult(result) {
      setResult(result.rawValue);
      setCameraEnabled(false);
      router.push(`${result.rawValue}`);
    },
  });
  return (
    <div className="min-h-screen flex items-center justify-center w-88 px-4 md:px-8 lg:px-20 p-5. mx-auto md:w-118 lg:w-118 flex-col">
      <div>
        <div className="text-[10px]">CINEMA ENTRANCE</div>
        <div className="text-[34px] font-bold">Scan. Check. Enjoy.</div>
        <div className="text-[#A1A1A1] text-[14px]">Scan a guest's ticket to view their booking. Staff PIN is required to check</div>
        <div className="w-full rounded-[18px] p-6 border border-[#525252]   ">
          <div className="relative w-full h-70 overflow-hidden rounded-[10px] border bg-black">{cameraEnabled && <video ref={ref} muted playsInline className="h-full w-full object-cover" />}</div>
          <button
            type="button"
            onClick={() => setCameraEnabled((enabled) => !enabled)}
            className="flex h-12 w-full mt-5 mb-4 bg-black dark:bg-white text-white dark:text-black rounded-[10px] items-center justify-center text-[14px] gap-2"
          >
            <Camera className="w-4" />
            {cameraEnabled ? "Stop camera" : "Enable camera"}
          </button>
          <div className="text-[12px] text-[#A1A1A1]">Camera access requires HTTPS or localhost. Scan only Box Office tickets. The camera stops after a successful scan.</div>
        </div>
      </div>
    </div>
  );
};

export default Scan;
