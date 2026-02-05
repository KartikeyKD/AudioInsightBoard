import { useAudioContext } from "../../context/AudioContext";
import Loader from "../Loader/Loader";
import Alert from "../Alert/Alert";

const parseCallRecommendation = (summary: string) => {
  // Regex to split the summary into key-value pairs
  const sections = summary.split(/\n\n/).map((section) => {
    const [key, ...value] = section.split(":\n");
    return { key, value: value.join("") };
  });
  return sections;
};
const Recommendation = () => {
  const { callData } = useAudioContext();
  const parsedRecommendation = parseCallRecommendation(callData.recommendation);

  return (
    <div className="min-h-64 max-h-full h-full bg-white bordertext-gray-900 border border-gray-200 rounded-lg overflow-hidden">
      <div className="flex  text-gray-900 border-b p-2 justify-between items-center">
        <h2 className="font-semibold">Improvement Areas</h2>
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
          <div className="rounded font-light overflow-auto">
            {parsedRecommendation.map(({ key, value }, index) => (
              <div
                key={index}
                className={`border text-xs  ${index > 0 && "border-t-0"} flex`}
              >
                {/* Left side with w-1/3 for the key */}
                <div className="w-1/3 p-2 border-r font-bold">{key}:</div>
                {/* Right side with w-2/3 for the corresponding paragraph */}
                <div className="w-2/3 p-2">{value}</div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Recommendation;
