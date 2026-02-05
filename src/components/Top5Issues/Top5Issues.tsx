import { useAudioContext } from "../../context/AudioContext";
import Loader from "../Loader/Loader";
import CategoryTable from "../Table/Table";

export function Top5Issues() {
  const {callData, top5Issues} = useAudioContext();
  return (
    <div  className='mb-4 min-h-64 max-h-64 bg-white bordertext-gray-900 border border-gray-200 rounded-lg overflow-hidden'>
      <div className="font-semibold text-gray-900 border-b p-2">
        <h2>Top 5 Issues</h2>
      </div>
      <div 
        id="top-5-issue-container"
        style={{height: "85%", width: "100%"}}
        className={`${(callData.isLoading || top5Issues.categories.length == 0) ? 'flex items-center justify-center': ''}`}>
          {callData.isLoading ? <Loader /> : top5Issues.categories.length == 0 ? <div className="text-[#969696] ">No Records</div> :
            <CategoryTable tableData={top5Issues} />
          }
      </div>
    </div>
  );
}
