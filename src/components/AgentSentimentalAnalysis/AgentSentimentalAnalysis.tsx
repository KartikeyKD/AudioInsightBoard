import { useAudioContext } from "../../context/AudioContext";
import Alert from "../Alert/Alert";
import Loader from "../Loader/Loader";
import AngryFace from  "/svg/faces/Frustrated.svg";
import HappyFace from  "/svg/faces/Happy.svg";
import NeutralFace from  "/svg/faces/Neutral.svg";
import SadFace from  "/svg/faces/Sad.svg";

export function AgentSentimentalAnalysis() {
    const { callData, selectedAudioFiles } = useAudioContext();
    // const onSelectingSentiment = (sentiment: string) => {
    //     if(!callData.agent_sentiments.overallResult.has(sentiment)) {
    //         setSelectedSentiment(null)
    //         return
    //     }
    //     setSelectedSentiment(sentiment)
    // }
    if(selectedAudioFiles.count == 1) {
        const sentimentScore = callData?.agent_sentiments?.score?.toString() as "1" | "2" | "3" | "4" | "5";
        const obj: {happy: number | null;
            sad: number | null;
            frustrated: number | null;
            neutral: number | null;
            overallResult?: Set<string>
            score:number;
        } = structuredClone(callData.agent_sentiments);
        delete obj.overallResult

        const faceImg = {
            happy: HappyFace,
            sad: SadFace,
            neutral: NeutralFace,
            frustrated: AngryFace
        }

        const numToImgMap = {
            "1": SadFace,
            "2": AngryFace,
            "3": NeutralFace,
            "4": NeutralFace,
            "5": HappyFace
        }
        const numToText = {
            1: "Sad",
            2: "Frustrated",
            3: "Neutral",
            4: "Neutral",
            5: "Happy"
        }

        type KeyUnion = keyof typeof faceImg;
        //@ts-ignore
        const maxKey: KeyUnion = Object.keys(obj).reduce((a, b) => obj[a] > obj[b] ? a : b);

        return (
            <div className='w-1/2 max-w-1/2 min-h-64 max-h-64 bg-white bordertext-gray-900 border border-gray-200 rounded-lg overflow-hidden'>
            
            <div className="font-semibold text-gray-900 border-b p-2">
                <h2>Agent Sentimental Analysis</h2>
            </div>
            <div className={`flex flex-col h-[85%] justify-center ${(callData.isLoading || callData.isFalied )? 'items-center' : ''}`}>
                {callData.isLoading ?  <Loader /> : callData.isFalied ? <Alert /> :
                    <>
                        <div className="flex border-b h-full">
                        <div  className={`flex gap-6 justify-center items-center   w-full p-4  hover:bg-gray-50`}>
                                <div>
                                <img src={numToImgMap[sentimentScore]} alt={numToText[sentimentScore]} height="100" width="100"/>
                                </div>
                                <div className="flex flex-col items-start justify-center gap-1">
                                    <div className=" capitalize text-3xl">{numToText[sentimentScore]}</div>
                                    <div className="capitalize text-2xl font-extrabold">({sentimentScore} / 5)</div>
                                </div>
                            </div>
                        </div>
                    </>
                }
            </div>
            </div>
        )
    }
    return (
       
        <div className='w-1/2 max-w-1/2 min-h-64 max-h-64 bg-white bordertext-gray-900 border border-gray-200 rounded-lg overflow-hidden'>
            
                <div className="font-semibold text-gray-900 border-b p-2">
                    <h2>Agent Sentimental Analysis</h2>
                </div>
                <div className={`flex flex-col h-[85%] justify-center ${(callData.isLoading || callData.isFalied )? 'items-center' : ''}`}>
                {callData.isLoading ?  <Loader /> : callData.isFalied ? <Alert /> :
                    <>
                        <div className="flex border-b h-1/2">
                            <div className={`flex gap-4 items-center happy-customers border-r w-1/2 p-4  ${callData.agent_sentiments.overallResult.has('positive') ? 'hover:bg-gray-50': 'bg-gray-100 cursor-not-allowed'}`}>
                                <div>
                                    <img src={HappyFace} alt="happy customers" height="48" width="48" className={`${!callData.agent_sentiments.overallResult.has('positive') ? 'grayscale opacity-50' : ''}`}/>
                                </div>
                                <div className="flex flex-col items-start justify-center">
                                    <div className="font-semibold">Happy</div>
                                    <div>{callData.agent_sentiments.happy == null ? "--" : `${callData.agent_sentiments.happy?.toFixed(2)}%` }</div>
                                </div>
                            </div>
                            <div className={`flex items-center gap-4 sad-customers w-1/2 p-4 ${callData.sentiments.overallResult.has('negative') ? 'hover:bg-gray-50' :'bg-gray-100 cursor-not-allowed'}`}>
                                <div>
                                    <img src={SadFace} alt="Sad customers" height="48" width="48" className={`${!callData.agent_sentiments.overallResult.has('negative') ? 'grayscale opacity-50' : ''}`} />
                                </div>
                                <div className="flex flex-col items-start justify-center">
                                    <div className="font-semibold">Sad</div>
                                    <div>{callData.agent_sentiments.sad == null ? "--" : `${callData.agent_sentiments.sad?.toFixed(2)}%`}</div>
                                </div>
                            </div>  
                        </div>
                        <div className="flex h-1/2">    
                            <div className={`flex items-center gap-4 neutral-customers border-r  w-1/2 p-4 ${(callData.agent_sentiments.overallResult.has('mixed') || callData.agent_sentiments.overallResult.has('neutral')) ? 'hover:bg-gray-50' :'bg-gray-100 cursor-not-allowed' }`}>
                                    <div>
                                        <img src={NeutralFace} alt="neutral customers" height="48" width="48" className={`${!(callData.agent_sentiments.overallResult.has('mixed') || callData.agent_sentiments.overallResult.has('neutral')) ? 'grayscale opacity-50' : ''}`}/>
                                    </div>
                                    <div className="flex flex-col items-start justify-center">
                                        <div className="font-semibold">Neutral</div>
                                        <div>{callData.agent_sentiments.neutral == null ? "--" : `${callData.agent_sentiments.neutral?.toFixed(2)}%` }</div>
                                    </div>
                            </div>
                            <div  className={`flex items-center gap-4 frustrated-customers w-1/2 p-4 ${callData.agent_sentiments.overallResult.has('frustrated') ? 'hover:bg-gray-50' : 'bg-gray-100 cursor-not-allowed' }`}>
                                    <div>
                                        <img src={AngryFace} alt="Frustrated customers" height="48" width="48" className={`${!callData.agent_sentiments.overallResult.has('frustrated') ? 'grayscale opacity-50' : ''}`}/>
                                    </div>
                                    <div className="flex flex-col items-start justify-start">
                                        <div className="font-semibold">Frustrated</div>
                                        <div>{callData.agent_sentiments.frustrated == null ? "--" : `${callData.agent_sentiments.frustrated?.toFixed(2)}%` }</div>
                                    </div>
                            </div>  
                        </div>
                    </>
                }
                </div>
       
        </div>
    )
}

export default AgentSentimentalAnalysis;