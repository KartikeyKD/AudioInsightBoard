import { createContext, useContext, useState, useEffect } from "react";
import { AgentScore, AudioContextType, AudioFile, CallData, TableData } from "./types";


const AudioContext = createContext<AudioContextType | undefined>(undefined);

// Custom hook to access audio context
export const useAudioContext = () => {
  const context = useContext(AudioContext);
  if (!context) {
    throw new Error("useAudioContext must be used within an AudioProvider");
  }
  return context;
};

//@ts-expect-error
export const AudioProvider = ({ children }) => {
  const [audioFiles, setAudioFiles] = useState<AudioFile[]>([]);
  const [selectedAudioFiles, setSelectedAudioFiles] = useState({count: 0, fileNames: []});
  const [selectedSentiment, setSelectedSentiment] = useState<string | null>(null);
  const [agentScore, setAgentScore] = useState<AgentScore>({
    communication_percentage : 0, 
    greeting_percentage: 0,
    resolution_approach_percentage: 0,
    rapport_building_percentage: 0,
    avgAgentQualityScore: 0
  })
  const [categoriesOfIssue, setCategoriesOfIssue] = useState<TableData>({  
    isNested: false,
    headersName: ["Category", "SubCategory"],
    categories: []
  });
  const [top5Issues, setTop5Issues] = useState<TableData>({  
    isNested: false,
    headersName: ["Category", "SubCategory"],
    categories: []
  });
  const [callData, setCallData] = useState<CallData>({
    summary: "",
    recommendation:"",
    transcripts: {
      'en': [],
      'other': []
    },
    isLoading: false,
    isFalied: false,
    sentiments: {
      happy: null,
      sad: null,
      frustrated: null,
      neutral: null,
      overallResult: new Set(),
      score: 0
    },agent_sentiments: {
      happy:  null,
      sad: null,
      frustrated:  null,
      neutral: null,
      overallResult: new Set(),
      score: 0
    }, 
    agent_score_param: {
      'Communication': [],
      'Rapport Building': [],
      'Greeting': [],
      'Resolution': []
    }
  });



  useEffect(() => {
    // Cleanup function to remove object URLs and audio elements when component unmounts
    return () => {
      audioFiles.forEach((file) => {
        URL.revokeObjectURL(file.url);
        file.audio.pause();
        file.audio.src = "";
      });
    };
  }, []);

  const addAudioFiles = (files: FileList | null) => {
    if (!files) return;

    const newAudioFiles: AudioFile[] = Array.from(files).map((file) => {
      const audio = new Audio(URL.createObjectURL(file));
      return {
        id: Math.random().toString(36).substr(2, 9), // Unique ID generation
        name: file.name,
        url: URL.createObjectURL(file),
        file: file,
        audio,
        checked: false,
      };
    });

    setAudioFiles((prevFiles) => [...prevFiles, ...newAudioFiles]);
  };

  return (
    <AudioContext.Provider
      value={{
        audioFiles,
        callData,
        selectedAudioFiles,
        categoriesOfIssue,
        top5Issues,
        setTop5Issues,
        setCategoriesOfIssue,
        addAudioFiles,
        setAudioFiles,
        setCallData,
        setSelectedAudioFiles,
        selectedSentiment, 
        setSelectedSentiment,
        agentScore, 
        setAgentScore
      }}
    >
      {children}
    </AudioContext.Provider>
  );
};
