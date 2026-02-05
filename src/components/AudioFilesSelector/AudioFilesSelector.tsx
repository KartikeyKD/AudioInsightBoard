 //@ts-ignore
import PlayIcon from "/svg/play_icon.svg";
import PauseIcon from "/svg/pause_icon.svg";
import StopIcon from "/svg/stop_icon.svg";
import { useAudioContext } from "../../context/AudioContext";
import { useState } from "react";
import { BASE_URL } from "../../configs/constant";

export function AudioFilesSelector() {
  const {
    audioFiles,
    setAudioFiles,
    setSelectedAudioFiles,
    setCallData,
    setCategoriesOfIssue,
    setTop5Issues,
    setSelectedSentiment,
    setAgentScore
  } = useAudioContext();
  const [currentlyPlaying, setCurrentlyPlaying] = useState(null);
  const [allChecked, setAllChecked] = useState(false)

  const handleCheckboxChange = (id: string, isCheckedAll=false) => {


      const newAudioState = audioFiles.map((audio) => {
        if(isCheckedAll){
          const curStatus = !allChecked
          setAllChecked(curStatus)
          return  { ...audio, checked: curStatus }
        }

        if (audio.id == id) return { ...audio, checked: !audio.checked };
        return audio;
      });
    

    setAudioFiles(newAudioState);
  };

  const playAudio = (index: number) => {
    if (currentlyPlaying !== null && currentlyPlaying !== index) {
      audioFiles[currentlyPlaying].audio.pause();
      audioFiles[currentlyPlaying].audio.currentTime = 0;
    }

    //@ts-ignore
    setCurrentlyPlaying(index);
    audioFiles[index].audio.play();
  };

  const pauseAudio = (index: number) => {
    audioFiles[index].audio.pause();
    setCurrentlyPlaying(null);
  };

  const stopAudio = (index: number) => {
    audioFiles[index].audio.pause();
    audioFiles[index].audio.currentTime = 0;
    setCurrentlyPlaying(null);
  };

  const onSubmit = () => {
    
    const fileteredAudioFiles = audioFiles.filter((audio) => audio.checked);
    if (fileteredAudioFiles.length == 0) return;
    const selectedAudioFiles = fileteredAudioFiles.map(
      (audioFile) => audioFile.file
    );
    const selectedAudioFilesName = fileteredAudioFiles.map(
      (audioFile) => audioFile.name
    );

    //@ts-expect-error
    setSelectedAudioFiles({ count: selectedAudioFiles.length,fileNames: selectedAudioFilesName});
    //@ts-expect-error
    setCallData((callData) => {
      return { ...callData, isLoading: true };
    });
    fetchAudioFileData(selectedAudioFiles);
  };

  function generateRandomHexColor(value:number) {
    // Generate random hexadecimal color code
    if (value <= 2) return "#e12729" //red
    if(value == 3 || value == 4) return "#f8cc1b" //yellow
    if(value == 5) return "#007f4e" //green
    return "#194a7a"; //blue
}

  const fetchAudioFileData = (selectedAudioFiles: File[]) => {
    const bodyContent = new FormData();
    selectedAudioFiles.forEach((file) => {
      bodyContent.append("audio_files", file);
    });

    fetch(`${BASE_URL.endpoint}/upload_and_process_audio/`, {
      method: "POST",
      body: bodyContent,
    })
      .then((res) => res.json())
      .then((res) => {
      
        const subdivisionOutput = {
          'Communication': [],
          'Rapport Building': [],
          'Greeting': [],
          'Resolution': []
        }
        setSelectedSentiment(null);
        const subdivisionData = {
          'Communication': [],
          'Rapport Building': [],
          'Greeting': [],
          'Resolution': []
      };
        try {
          
          const keys  = Object.keys(res)
          const firstObj = res[keys[0]]
          
          if(keys.length > 0) {  
            let communication_percentage = 0
            let greeting_percentage = 0;
            let resolution_approach_percentage = 0;
            let rapport_building_percentage = 0;
            let avgAgentQualityScore = 0;

            const customerSentiments = {
              happy: 0,
              sad: 0,
              frustrated: 0,
              neutral: 0,
            }

            const agentSentiments = {
              happy: 0,
              sad: 0,
              frustrated: 0,
              neutral: 0,
            }
            keys.forEach(key => {
                customerSentiments.happy += parseFloat(res[key].average_positive_percentage);
                customerSentiments.sad += parseFloat(res[key].average_negative_percentage);
                customerSentiments.frustrated += parseFloat(res[key].average_frustrated_percentage);
                customerSentiments.neutral += parseFloat(res[key].average_mixed_percentage);
                
                agentSentiments.happy += parseFloat(res[key].agent_positive_percentage);
                agentSentiments.sad += parseFloat(res[key].agent_negative_percentage);
                agentSentiments.frustrated += parseFloat(res[key].agent_frustrated_percentage);
                agentSentiments.neutral += parseFloat(res[key].agent_mixed_percentage);
            
                if("communication_percentage_sub" in res[key].Quality && typeof(res[key].Quality?.communication_percentage_sub) == 'object'){
                  const comm_keys = Object.keys(res[key]?.Quality?.communication_percentage_sub)
                  comm_keys.forEach((comm_key: string)=> {
                    //@ts-ignore
                    if(!(comm_key in subdivisionData['Communication'])) subdivisionData['Communication'][comm_key] = 0
                    //@ts-ignore
                    let output = parseInt(res[key]?.Quality?.communication_percentage_sub[comm_key])
                    //@ts-ignore
                    subdivisionData['Communication'][comm_key] += isNaN(output) ? 0 : output 
                  })

                }

                if("greeting_percentage_sub" in res[key].Quality && typeof(res[key].Quality?.greeting_percentage_sub) == 'object'){
                  const greeting_keys = Object.keys(res[key].Quality.greeting_percentage_sub)
                  greeting_keys.forEach(greeting_key=> {
                    //@ts-ignore
                    if(!(greeting_key in subdivisionData['Greeting'])) subdivisionData['Greeting'][greeting_key] = 0
                    const output = parseInt(res[key]?.Quality?.greeting_percentage_sub[greeting_key])
                    //@ts-ignore
                    subdivisionData['Greeting'][greeting_key] += isNaN(output) ? 0 : output 
                  })
                }

                if("resolution_approach_percentage_sub" in res[key].Quality && typeof(res[key].Quality?.resolution_approach_percentage_sub) == 'object') {
                  const resolution_keys =  Object.keys(res[key].Quality.resolution_approach_percentage_sub)
                  resolution_keys.forEach(res_key=> {
                    //@ts-ignore
                    if(!(res_key in subdivisionData['Resolution'])) subdivisionData['Resolution'][res_key] = 0
                    const output = parseInt(res[key]?.Quality?.resolution_approach_percentage_sub[res_key])
                    //@ts-ignore
                    subdivisionData['Resolution'][res_key]  += isNaN(output) ? 0 : output 
                  })
                }

                if("rapport_building_percentage_sub" in res[key].Quality && typeof(res[key].Quality?.rapport_building_percentage_sub) == 'object') {
                  const rapport_keys = Object.keys(res[key].Quality.rapport_building_percentage_sub)
                  rapport_keys.forEach((rapport_key:string)=> {
                    
                    //@ts-ignore
                    if(!(rapport_key in subdivisionData['Rapport Building'])) subdivisionData['Rapport Building'][rapport_key] = 0
                    
                    const output = parseInt(res[key]?.Quality?.resolution_approach_percentage_sub[rapport_key])
                    //@ts-ignore
                    subdivisionData['Rapport Building'][rapport_key] += isNaN(output) ? 0 : output 
                  })

                }
                
                communication_percentage +=  res[key].Quality.communication_percentage;
                greeting_percentage += res[key].Quality.greeting_percentage
                resolution_approach_percentage += res[key].Quality.resolution_approach_percentage
                rapport_building_percentage += res[key].Quality.rapport_building_percentage
                avgAgentQualityScore += res[key].Quality.average_percentage


            })   



            try {
              
              Object.keys(subdivisionData).forEach(division=> {
                //@ts-ignore
                subdivisionOutput[division] = []
                 //@ts-ignore
                 Object.keys(subdivisionData[division]).forEach(type => {
                  //@ts-ignore
                  let fix= parseFloat((subdivisionData[division][type] / keys.length).toFixed(2))
                   //@ts-ignore
                  subdivisionOutput[division].push( { name: type, value: fix, color: generateRandomHexColor(Math.ceil(subdivisionData[division][type] / keys.length)) })
                })
              })
            }catch(e) {
              console.log(e)
            }
                        
              communication_percentage /= keys.length, 
              greeting_percentage /= keys.length,
              resolution_approach_percentage /= keys.length,
              rapport_building_percentage /= keys.length, 
              avgAgentQualityScore /= keys.length

              customerSentiments.happy  /= keys.length
              customerSentiments.sad /= keys.length
              customerSentiments.frustrated /= keys.length
              customerSentiments.neutral /= keys.length
            
              agentSentiments.happy  /= keys.length
              agentSentiments.sad /= keys.length
              agentSentiments.frustrated /= keys.length
              agentSentiments.neutral /= keys.length
            setAgentScore({
              communication_percentage, 
              greeting_percentage,
              resolution_approach_percentage,
              rapport_building_percentage,
              avgAgentQualityScore
            })

            const uniqCategroy = new Set()
            const categoriesOfIssue = keys.map((key, index) => {
              const issue = res[key].result_issues;
              uniqCategroy.add(issue.category + issue.subcategory)
              return {
                id: index,
                name: issue.category,
                description: issue.subcategory,
                sentiment: res[key].sentiment,
              };
            }).filter(d => {
              const uniqKey = d.name + d.description
              if(uniqCategroy.has(uniqKey)) {
                uniqCategroy.delete(uniqKey)
                return true
              }
              return false;
            })

            //@ts-expect-error
            let topCategories = [];
            //@ts-expect-error
            let topSubCategories = [];
            const uniqTop5Issues  = new Set();

            keys.forEach((key) => {
                         
              const curTopCategory = res[key].result_issues.top_category.map((categoryObj: {category: string}) => categoryObj?.category);
              const curTopSubCategories = res[key].result_issues.top_subcategory.map((subCategoryObj: {subcategory: string}) => subCategoryObj?.subcategory); 
              if(curTopCategory.length > 0)  {
                            //@ts-expect-error
                curTopCategory.forEach(cat => {
                  if(cat)  topCategories.push(cat)
                })
              }


              if(curTopSubCategories.length > 0)  {
                curTopSubCategories.forEach((cat: string) => {
                  if(cat)  topSubCategories.push(cat)
                })
              }
            })


                        //@ts-expect-error
            const top5Issues = topCategories.map((val, index) => {
                          //@ts-expect-error
              uniqTop5Issues.add(val + topSubCategories[index])
              return {
                id: index,
                name: val,
                            //@ts-expect-error
                description: topSubCategories[index]
              }
            }).filter(d => {
              const uniqKey = d.name + d.description
              if(uniqTop5Issues.has(uniqKey)) {
                uniqTop5Issues.delete(uniqKey)
                return true
              }
              return false;
            })

            
            //@ts-expect-error
            setTop5Issues((tableData) => {
              return {
                ...tableData,
                categories: top5Issues.slice(0, 5),
              };
            });



            //@ts-expect-error
            setCategoriesOfIssue((tableData) => {
              return {
                ...tableData,
                categories: categoriesOfIssue,
              };
            });
         
            
         
            setCallData({
              summary: firstObj.summary,
              recommendation:firstObj.Recommendation,
              transcripts: {
                en: firstObj.translated_text_hindi,
                other: firstObj.transcribe,
              },
              isLoading: false,
              isFalied: false,
              sentiments: {
                ...customerSentiments,
                overallResult: new Set(keys.map((key) => res[key]?.sentiment)),
                "score": firstObj?.combined_neg_frustrated?.Customer?.["Top rating"]
              },
              agent_sentiments: {
                ...agentSentiments,
                overallResult: new Set(keys.map((key) => res[key]?.sentiments_agent)),
                "score": firstObj?.combined_neg_frustrated?.Agent?.["Top rating"]
              },
              agent_score_param: subdivisionOutput
            });
          }

          } catch(e) {
            console.warn (e)
          }
        })
        .catch(() => {
          setSelectedSentiment(null)
          setCategoriesOfIssue({  
            isNested: false,
            headersName: ["Category", "SubCategory"],
            categories: []
          });
          setTop5Issues({  
            isNested: false,
            headersName: ["Category", "SubCategory"],
            categories: []
          })

          setAgentScore({
            communication_percentage:0, 
            greeting_percentage: 0,
            resolution_approach_percentage: 0,
            rapport_building_percentage: 0,
            avgAgentQualityScore:0,
          })

          setCallData({
            summary: "",
            recommendation:"",
            transcripts: {
              en: [],
              other: [],
            },
            isLoading: false,
            isFalied: true,
            sentiments: {
              happy: null,
              sad: null,
              frustrated: null,
              neutral: null,
              overallResult: new Set(),
              score: 0,
            },
            agent_sentiments: {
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
        });
  };

  return (
    <div className=" text-gray-900 bg-white border-t border-gray-200 rounded-lg max-h-[80%]">
      <div className="font-semibold flex justify-between text-gray-900 p-2">
        <h2>Audio Files</h2>
        <button onClick={()=> handleCheckboxChange("", true)}
          className={`border text-xs font-light p-1 rounded ${
            audioFiles.length == 0 ? "opacity-50 cursor-not-allowed" : ""
          }`}>{allChecked?"Unselect All":"Select All"}</button>
      </div>
      <ul
        className="w-full text-sm font-medium border-gray-200  overflow-x-hidden max-h-[270px] p-3
            overflow-y-scroll scrollbar-w-2 scrollbar-track-bg-gray-100 scrollbar-thumb-gray-500 scrollbar-thumb-hover-gray-700"
      >
        {audioFiles.length > 0 ? (
          audioFiles.map((audio, index) => (
            <li key={index}>
              <div className="flex items-center ps-3 gap-2 py-3">
                <div className="w-2/3 flex items-center">
                  <input
                    id={`checkbox-${index}`}
                    type="checkbox"
                    checked={audio.checked}
                    onChange={() => handleCheckboxChange(audio.id)}
                    className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500 dark:focus:ring-blue-600 dark:ring-offset-gray-700 cursor-pointer"
                  />
                  <label
                    htmlFor="vue-checkbox"
                    className="w-full  ms-2 text-sm font-medium text-gray-900 text-ellipsis overflow-hidden truncate"
                    title={audio.name}
                  >
                    {audio.name} {audio.checked}
                  </label>
                </div>
                <div className="flex justify-between w-1/3 items-center max-w-[100px]">
                  <button
                    onClick={() => playAudio(index)}
                    className="bg-grey-light hover:bg-grey text-grey-darkest font-bold  rounded inline-flex items-center"
                  >
                    <img src={PlayIcon} title="play" />
                  </button>
                  <button
                    onClick={() => pauseAudio(index)}
                    className="bg-grey-light hover:bg-grey text-grey-darkest font-bold  rounded inline-flex items-center"
                  >
                    <img src={PauseIcon} title="pause" />
                  </button>
                  <button
                    onClick={() => stopAudio(index)}
                    className="bg-grey-light hover:bg-grey text-grey-darkest font-bold  rounded inline-flex items-center"
                  >
                    <img src={StopIcon} title="stop" />
                  </button>
                </div>
              </div>
            </li>
          ))
        ) : (
          <div className="bg-blue-100 border rounded border-blue-500 text-blue-700 px-4 py-3">
            <p className="text-sm">No Audio Files Uploaded </p>
          </div>
        )}
      </ul>
      <div className="font-medium text-gray-900 border-t p-2 flex justify-end">
        <button
          onClick={onSubmit}
          className={`bg-blue-500 hover:bg-blue-700 text-white py-2 px-4 rounded ${
            audioFiles.length == 0 ? "opacity-50 cursor-not-allowed" : ""
          }`}
        >
          Submit
        </button>
      </div>
    </div>
  );
}

