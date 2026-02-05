import "./App.css";
import AgentSentimentalAnalysis from "./components/AgentSentimentalAnalysis/AgentSentimentalAnalysis";
import { AudioFilesSelector } from "./components/AudioFilesSelector/AudioFilesSelector";
import { AvgAgentQualityScore } from "./components/AvgAgentQualityScore/AvgAgentQualityScore";
import StackBarChart from "./components/BarChart/StackBarChart";
import { CallSummary } from "./components/CallSummary/CallSummary";
import { CategoriesOfIssues } from "./components/CategoriesOfIssues/CategoriesOfIssues";
// import { ChatAgent } from "./components/ChatAgent/ChatAgent";
import { CustomerSentimentalAnalysis } from "./components/CustomerSentimentalAnalysis/CustomerSentimentalAnalysis";
import { FilterOptions } from "./components/FilterOptions/FilterOptions";
import { Header } from "./components/Header/Header";
import { Top5Issues } from "./components/Top5Issues/Top5Issues";
import { useAudioContext } from "./context/AudioContext";
// import WebsocketTranscription from "./components/WebsocketTranscription/WebsocketTranscription";
// import { useState } from "react";
import Recommendation from "./components/Recommendation/Recommendation";
import HomePage from "./components/HomePage/HomePage";
import { useState } from "react";
import ChatFullScreen from "./components/ChatAgent/ChatFullScreen";
import ChatAgent from "/img/chatAgent.png";

function App() {
  const { selectedAudioFiles } = useAudioContext();
  const [isLoaded, setLoaded] = useState(false);
  const [isClosed, setIsClosed] = useState(true);
  const onOpen = () => {
    setIsClosed(false);
  };
  return (
    <>
      <Header />
      {isLoaded ? (
        <main className=" m-4 box-border">
          <FilterOptions />

          <div className="flex gap-2 w-[100%] h-[90%]">
            <div className="w-1/4">
              <AudioFilesSelector />
            </div>

            <div className="flex flex-col min-w-[75%] max-w-[75%] gap-4">
              <div className="flex w-full gap-2">
                <CustomerSentimentalAnalysis />
                <AvgAgentQualityScore />
              </div>

              <div className="flex w-full gap-2">
                <AgentSentimentalAnalysis />
                <StackBarChart />
              </div>

              <div className="flex w-full gap-2">
                <div className="flex flex-col w-full">
                  <CategoriesOfIssues />
                  {selectedAudioFiles.count == 1 && <Recommendation />}
                </div>
                <div className="flex flex-col w-full">
                  {selectedAudioFiles.count > 1 && <Top5Issues />}
                  {selectedAudioFiles.count == 1 && <CallSummary />}
                </div>
              </div>
              {/* {selectedAudioFiles.count == 1 && (
                <div className="flex w-full gap-2">
                  <ChatAgent onOpen={onOpen}/>
                </div>
              )} */}
              {/* {selectedAudioFiles.count > 1 && (
                <div className="-mt-3">
                  <CallSummary />
                </div>
              )} */}
              {/* <WebsocketTranscription /> */}
              {<ChatFullScreen isClosed={isClosed} setIsClosed={setIsClosed} />}
          </div>
              {isLoaded && selectedAudioFiles.count==1 && (
                <div
                  className="fixed bottom-0 left-0 overflow-hidden p-2 cursor-pointer"
                  style={{ borderRadius: "50%" }} onClick={onOpen}
                >
                 <img src={ChatAgent} alt="" className="h-24" />
                </div>
              )}
            </div>
        </main>
      ) : (
        <HomePage setLoaded={setLoaded} />
      )}
      <div id="side-drawer-root"></div>
    </>
  );
}

export default App;
