
export type AudioFile = {
    id: string;
    name: string;
    file: File;
    url: string;
    audio: HTMLAudioElement; 
    checked: boolean;
  };
  
  export type CallData = {
    summary: string;
    recommendation:string;
    transcripts: {
      'en': {
        text: string;
        user: string;
        timestamp: string;
        sentiment: string;
      }[],
      'other': {
        text: string;
        user: string;
        timestamp: string;
        sentiment: string;
      }[]
    },
    isLoading: boolean;
    isFalied: boolean;
    sentiments: {
      happy: number | null;
      sad: number | null;
      frustrated: number | null;
      neutral: number | null;
      overallResult: Set<string>;
      score: number
    },
    agent_sentiments: {
      happy: number | null;
      sad: number | null;
      frustrated: number | null;
      neutral: number | null;
      overallResult: Set<string>;
      score: number;
    },
    agent_score_param: {
      'Communication': [] | {label: string, value: number, color: string}[],
      'Rapport Building': [] | {label: string, value: number, color: string}[],
      'Greeting': [] | {label: string, value: number, color: string}[],
      'Resolution':[] | {label: string, value: number, color: string}[],
    }
  };
  
  export type TableData = {
    isNested: boolean,
    headersName: string[],
    categories: {
        id: number,
        name: string,
        description: string,
        sentiment?: string
    }[]
  }

  export type AgentScore = {
    communication_percentage : number; 
    greeting_percentage: number;
    resolution_approach_percentage: number;
    rapport_building_percentage: number;
    avgAgentQualityScore: number;
  }


  
  // Define a context to manage audio files
  export type AudioContextType = {
    audioFiles: AudioFile[];
    addAudioFiles: (files: FileList | null) => void;
    setAudioFiles: (files: AudioFile[]) => void;
    callData: CallData;
    setCallData: (callData: CallData) => void;
    selectedAudioFiles: {count: number, fileNames: string[]};
    setSelectedAudioFiles: (val: {count: 0, fileNames: []}) => void;
    categoriesOfIssue: TableData;
    setCategoriesOfIssue: (tableData: TableData) => void;
    top5Issues: TableData;
    setTop5Issues: (tableData: TableData) => void;
    selectedSentiment: string | null;
    setSelectedSentiment: (sentiment: string | null) => void;
    agentScore: AgentScore;
    setAgentScore: (scores: AgentScore) => void;
  };