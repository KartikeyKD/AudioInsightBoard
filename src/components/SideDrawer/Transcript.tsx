const Transcript = ({
  transcript,
  transcriptClick,
  currentTime
}: {
  transcript: {
    text: string;
    user: string;
    timestamp: string;
    sentiment: string;
  }[];
  transcriptClick: (str: string) => void;
  currentTime:string
}) => {

    return transcript?.map((value, index) => (
        <div
          className="cursor-pointer p-2 hover:bg-gray-400 bg-gray-200 even:bg-gray-300"
          onClick={() => transcriptClick(value.timestamp)}
          key={index}
        >
          <div className={`flex flex-row`}>
            <div className="font-semibold w-[20%]">{value.user}:&nbsp;</div>
            <div 
              className={`w-[80%] p-1 rounded-lg ${(currentTime <= value.timestamp && currentTime >= transcript[index - 1]?.timestamp) ? `scale-110 font-bold` : `scale-100`}`}
              dangerouslySetInnerHTML={{ __html: value.text }}
            ></div>
          </div>
          <div className="flex justify-end">
            <div className="font-semibold">{value.timestamp}</div>&nbsp;
            <div className="font-semibold">{value.sentiment}</div>
          </div>
        </div>
      ));
    };

export default Transcript;
