import { useAudioContext } from "../../context/AudioContext";
import Alert from "../Alert/Alert";
import Loader from "../Loader/Loader";
import AngryFace from  "/svg/faces/Frustrated.svg";
import HappyFace from  "/svg/faces/Happy.svg";
import NeutralFace from  "/svg/faces/Neutral.svg";
import SadFace from  "/svg/faces/Sad.svg";

export function CustomerSentimentalAnalysis() {
    const { callData, setSelectedSentiment, selectedAudioFiles } = useAudioContext();
    const onSelectingSentiment = (sentiment: string) => {
        if(!callData.sentiments.overallResult.has(sentiment)) {
            setSelectedSentiment(null)
            return
        }
        setSelectedSentiment(sentiment)
    }

    if(selectedAudioFiles.count == 1) {
        const sentimentScore = callData?.sentiments?.score?.toString() as "1" | "2" | "3" | "4" | "5";
        const obj: {happy: number | null;
            sad: number | null;
            frustrated: number | null;
            neutral: number | null;
            overallResult?: Set<string>
        } = structuredClone(callData.sentiments);
        delete obj.overallResult
        const faceImg = {
            happy: HappyFace,
            sad: SadFace,
            neutral: NeutralFace,
            frustrated: AngryFace
        }

        const numToImgMap = {
            1: SadFace,
            2: AngryFace,
            3: NeutralFace,
            4: NeutralFace,
            5: HappyFace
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
                <h2>Customer Sentimental Analysis</h2>
            </div>
            <div className={`flex flex-col h-[85%] justify-center ${(callData.isLoading || callData.isFalied )? 'items-center' : ''}`}>
                {callData.isLoading ?  <Loader /> : callData.isFalied ? <Alert /> :
                    <>
                        <div className="flex border-b h-full">
                            <div  className={`flex gap-6 justify-center items-center happy-customers  w-full p-4  hover:bg-gray-50`}>
                                <div>
                                    <img src={numToImgMap[sentimentScore]} alt={numToText[sentimentScore]} height="100" width="100"/>
                                </div>
                                <div className="flex flex-col items-start justify-center gap-1">
                                    <div className=" capitalize text-4xl">{numToText[sentimentScore]}</div>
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
                    <h2>Customer Sentimental Analysis</h2>
                </div>
                <div className={`flex flex-col h-[85%] justify-center ${(callData.isLoading || callData.isFalied )? 'items-center' : ''}`}>
                {callData.isLoading ?  <Loader /> : callData.isFalied ? <Alert /> :
                    <>
                        <div className="flex border-b h-1/2">
                            <div  onClick={() =>  onSelectingSentiment('positive')} className={`flex gap-4 items-center happy-customers border-r w-1/2 p-4  ${callData.sentiments.overallResult.has('positive') ? 'hover:bg-gray-50': 'bg-gray-100 cursor-not-allowed'}`}>
                                <div>
                                    <img src={HappyFace} alt="happy customers" height="48" width="48" className={`${!callData.sentiments.overallResult.has('positive') ? 'grayscale opacity-50' : ''}`}/>
                                </div>
                                <div className="flex flex-col items-start justify-center">
                                    <div className="font-semibold">Happy</div>
                                    <div>{callData.sentiments.happy == null ? "--" : `${callData.sentiments.happy?.toFixed(2)}%` }</div>
                                </div>
                            </div>
                            <div onClick={() =>  onSelectingSentiment('negative')} className={`flex items-center gap-4 sad-customers w-1/2 p-4 ${callData.sentiments.overallResult.has('negative') ? 'hover:bg-gray-50' :'bg-gray-100 cursor-not-allowed'}`}>
                                <div>
                                    <img src={SadFace} alt="Sad customers" height="48" width="48" className={`${!callData.sentiments.overallResult.has('negative') ? 'grayscale opacity-50' : ''}`} />
                                </div>
                                <div className="flex flex-col items-start justify-center">
                                    <div className="font-semibold">Sad</div>
                                    <div>{callData.sentiments.sad == null ? "--" : `${callData.sentiments.sad?.toFixed(2)}%`}</div>
                                </div>
                            </div>  
                        </div>
                        <div className="flex h-1/2">    
                            <div onClick={() =>  onSelectingSentiment('mixed')} className={`flex items-center gap-4 neutral-customers border-r  w-1/2 p-4 ${(callData.sentiments.overallResult.has('mixed') || callData.sentiments.overallResult.has('neutral')) ? 'hover:bg-gray-50' :'bg-gray-100 cursor-not-allowed' }`}>
                                    <div>
                                        <img src={NeutralFace} alt="neutral customers" height="48" width="48" className={`${!(callData.sentiments.overallResult.has('mixed') || callData.sentiments.overallResult.has('neutral')) ? 'grayscale opacity-50' : ''}`}/>
                                    </div>
                                    <div className="flex flex-col items-start justify-center">
                                        <div className="font-semibold">Neutral</div>
                                        <div>{callData.sentiments.neutral == null ? "--" : `${callData.sentiments.neutral?.toFixed(2)}%` }</div>
                                    </div>
                            </div>
                            <div onClick={() => onSelectingSentiment('frustrated')} className={`flex items-center gap-4 frustrated-customers w-1/2 p-4 ${callData.sentiments.overallResult.has('frustrated') ? 'hover:bg-gray-50' : 'bg-gray-100 cursor-not-allowed' }`}>
                                    <div>
                                        <img src={AngryFace} alt="Frustrated customers" height="48" width="48" className={`${!callData.sentiments.overallResult.has('frustrated') ? 'grayscale opacity-50' : ''}`}/>
                                    </div>
                                    <div className="flex flex-col items-start justify-start">
                                        <div className="font-semibold">Frustrated</div>
                                        <div>{callData.sentiments.frustrated == null ? "--" : `${callData.sentiments.frustrated?.toFixed(2)}%` }</div>
                                    </div>
                            </div>  
                        </div>
                    </>
                }
                </div>
       
        </div>
    )
}