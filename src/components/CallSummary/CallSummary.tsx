import { useState } from "react";
import SideDrawer from "../SideDrawer/SideDrawer";
import { useAudioContext } from "../../context/AudioContext";
import Loader from "../Loader/Loader";
import Alert from "../Alert/Alert";
const parseCallSummary = (summary: string) => {
  // Regex to split the summary into key-value pairs
  const sections = summary.split(/\n\n/).map((section) => {
    const [key, ...value] = section.split(":\n");
    return { key, value: value.join("") };
  });
  return sections;
};
export function CallSummary() {
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const { callData, selectedAudioFiles } = useAudioContext();
  const [lang, setLang] = useState<"en" | "other">("en");
  const parsedSummary = parseCallSummary(callData.summary);

  const onLangChange = () => {
    setLang((lan) => (lan == "en" ? "other" : "en"));
  };

  const toggleDrawer = () => {
    if (callData.isLoading || callData.isFalied) return;
    setIsDrawerOpen((isOpen) => !isOpen);
  };

  // const formatSummary = (summary: string) => {
  //   if (!summary) return "Call Summary will be displayed here";

  //   // Split summary by line breaks and format each line
  //   const lines = summary.split("\n");
  //   const formattedLines = lines.map((line, index) => {
  //     // Check if the line contains a key followed by a colon
  //     const colonIndex = line.indexOf(":");
  //     if (colonIndex !== -1) {
  //       const key = line.substring(0, colonIndex + 1);
  //       const value = line.substring(colonIndex + 1);
  //       return (
  //         <div
  //           className={`border ${index > 0 && "border-t-0"} flex`}
  //           key={index}
  //         >
  //           <div className="font-bold p-2 break-normal border-r min-w-[100px] w-[20%]">
  //             {key}
  //           </div>
  //           <div className="w-[80%] p-2 break-normal">{value}</div>
  //         </div>
  //       );
  //     } else {
  //       return <div key={index}>{line}</div>;
  //     }
  //   });

  //   return <div>{formattedLines}</div>;
  // };
  return (
    <div className="min-h-64 max-h-full h-full bg-white bordertext-gray-900 border border-gray-200 rounded-lg overflow-hidden">
      <div className="flex  text-gray-900 border-b p-2 justify-between items-center">
        <h2 className="font-semibold">Call Summary</h2>
        <button
          onClick={toggleDrawer}
          className={`${
            callData.isLoading || callData.isFalied
              ? "bg-gray-500 hover:bg-gray-700 cursor-not-allowed"
              : "bg-blue-500 hover:bg-blue-700"
          } text-white  text-sm px-2 py-1 rounded`}
        >
          Transcript
        </button>
      </div>
      <div
        id="call-summary-data"
        className={`p-2 ${
          callData.isLoading || callData.isFalied
            ? "flex items-center justify-center min-h-48"
            : ""
        }`}
      >
        {callData.isLoading ? (
          <Loader />
        ) : callData.isFalied ? (
          <Alert />
        ) : (
          <div className="rounded max-h-full h-full font-light overflow-auto">
            {parsedSummary.map(({ key, value }, index) => (
              <div key={index} className={`border text-xs ${index>0&&'border-t-0'} flex`}>
                {/* Left side with w-1/3 for the key */}
                <div className="w-1/5 p-2 border-r font-bold">{key}:</div>
                {/* Right side with w-2/3 for the corresponding paragraph */}
                <div className="w-4/5 p-2">{value}</div>
              </div>
            ))}
          </div>
        )}
      </div>

      {isDrawerOpen && (
        <SideDrawer
          isOpen={isDrawerOpen}
          onClose={toggleDrawer}
          lang={lang}
          onLangChange={onLangChange}
          fileName={selectedAudioFiles.fileNames}
          transcript={callData.transcripts[lang]}
        />
      )}
    </div>
  );
}
