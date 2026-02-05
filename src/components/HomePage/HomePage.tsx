import { useAudioContext } from "../../context/AudioContext";
import bgImage from "/img/bg.webp";
import image from "/img/img.png";
import divbg from "/img/divbg.webp";
// import { AudioFilesSelector } from "../AudioFilesSelector/AudioFilesSelector";

const HomePage = ({setLoaded}: {setLoaded:(isLoaded:boolean)=>void}) => {
  const { addAudioFiles } = useAudioContext();
  // const [shrink, setShrink] = useState(false);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    if (event.target.files?.length == 0) {
      setLoaded(false);
      return;
    }

    setLoaded(true);
    let files = [];
    try {
      for (const property in event.target.files) {
        if (
          //@ts-ignore
          event.target.files[property].type === "audio/mpeg" || event.target.files[property].type === "audio/wav"
        ) {
          //@ts-ignore
          files.push(event.target.files[property]);
          
        }
      }

      if (files.length > 0) {
        //@ts-ignore
        addAudioFiles(files);
       
      }
    } catch (e) {
      console.warn(e);
    }
  };
  return (
    <>
      <div
        className="w-[100%] viewHeight flex flex-col items-center justify-start bg-cover bg-center bg-no-repeat box-border relative "
        style={{ backgroundImage: `url(${bgImage})` }}
      >
        <img
          src={image}
          alt=""
          className={`iplPlayers text-center w-full h-[100%] bottom-0 absolute`}
        />
    
         
            <div className="m-auto flex justify-center items-center absolute bottom-0 bg-cover bg-center bg-no-repeat"
            style={{ backgroundImage: `url(${divbg})`, height:'88px', width:"790px" }} >
              <label
                htmlFor="file-upload"
                className="uploadBtn text-white text-2xl font-semibold mt-2 h-14 py-5 px-10 leading-[15px] rounded-lg cursor-pointer"
              >
                Upload Files
              </label>
              <input
                id="file-upload"
                type="file"
                accept=".mp3,.wav"
                multiple
                className="hidden"
                onChange={handleFileChange}
              />
            </div>
          
        </div>
      
     
       
    
    </>
  );
};

export default HomePage;
