import { useAudioContext } from "../../context/AudioContext";


export function FilterOptions() {
    const { addAudioFiles } = useAudioContext();

    const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
      if(event.target.files?.length == 0) return;
      let files = []
      try {
        for (const property  in event.target.files) {
          //@ts-ignore
          if(event.target.files[property].type === "audio/mpeg" || event.target.files[property].type === "audio/wav") {
          //@ts-ignore
            files.push(event.target.files[property])
          }
        }
        
        if (files.length > 0) {
          //@ts-ignore
          addAudioFiles(files);
        }
      }catch(e) {
        console.warn(e)
      }

    };
    
    return (
        <div className="flex justify-end mb-4 ">
           
      <label htmlFor="file-upload" className="bg-blue-500 hover:bg-blue-700 text-white py-2 px-4 rounded cursor-pointer">
        File Upload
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
    )
}