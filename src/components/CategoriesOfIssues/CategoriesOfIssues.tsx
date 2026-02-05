import CategoryTable from "../Table/Table";
import { useAudioContext } from "../../context/AudioContext";
import Loader from "../Loader/Loader";

export function CategoriesOfIssues() {
  const {callData, categoriesOfIssue, selectedSentiment} = useAudioContext();
  const tableData = {
    isNested: false,
    headersName: ["Category", "SubCategory"],
    categories:categoriesOfIssue?.categories?.filter(category => {
      if(selectedSentiment == null || selectedSentiment == undefined) return true
      return category?.sentiment == selectedSentiment
    })
  }

  return (
    <div className="mb-4 min-h-64 max-h-64 bg-white bordertext-gray-900 border border-gray-200 rounded-lg overflow-hidden">
      <div className="font-semibold text-gray-900 border-b p-2">
        <h2>Categories Of Issues</h2>
      </div>
      <div
        id="categories-of-issue-container"
        style={{ height: "85%", width: "100%" }}
        className={`${(callData.isLoading || categoriesOfIssue.categories.length == 0) ? 'flex items-center justify-center': ''}`}
      >
        {callData.isLoading ? <Loader /> : categoriesOfIssue.categories.length == 0 ? <div className="text-[#969696] ">No Records</div> :
        <CategoryTable tableData={tableData} />
        }
      </div>
    </div>
  );
}
