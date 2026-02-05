import { useRef, useState } from "react";
import SendIcon from "/svg/send-icon.svg";
import { useAudioContext } from "../../context/AudioContext";
import { BASE_URL } from "../../configs/constant";
import useChatScroll from "../../hooks/useChatScroll";


export function ChatAgent({onOpen}:{onOpen:()=>void}) {
  const inputRef = useRef(null);
  const [conversation, setConversation] = useState<
    { sender: string; content: string }[]
  >([]);
  const [isLoading, setIsLoading] = useState(false);
  const { callData, selectedAudioFiles } = useAudioContext();
  const ref = useChatScroll(conversation)

  const onUserSubmitQuery = () => {
    if (callData.isLoading || isLoading) return;
    //@ts-ignore
    if (inputRef && inputRef.current && inputRef.current?.value !== "") {
      const newQuery = [
        {
          sender: "User",
          content: inputRef.current["value"],
        },
      ];

      setConversation((oldConversation) => [...oldConversation, ...newQuery]);
      //@ts-ignore
      getResponseFromChatBot(inputRef.current.value);
      //@ts-ignore
      inputRef.current.value = "";
    }
  };

  const onEnterKeyPress = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (event.key === "Enter") {
      onUserSubmitQuery();
    }
  };

  const getResponseFromChatBot = (query: string) => {
    setIsLoading(true)
    fetch(`${BASE_URL.endpoint}/Chat_Agent/`, {
      method: "POST",
      headers: {
        accept: "application/json",
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        user_prompts: query,
        filename: selectedAudioFiles?.fileNames[0]
      }),
    }).then(res => res.json())
    .then(res => {
      const newQuery = [{
        "sender": "AI",
        "content": res?.user_query
      }]
      setConversation(oldConversation => [...oldConversation, ...newQuery]);
      setIsLoading(false)
    }).catch(() => setIsLoading(false))
   
  };
 

  return (
    <div className="w-1/2 min-h-64  bg-white bordertext-gray-900 border border-gray-200 rounded-lg overflow-hidden relative">
      <button className={`${
              selectedAudioFiles.count == 1 && !callData.isLoading && !isLoading
                ? "bg-blue-500 hover:bg-blue-700"
                : "bg-gray-500 hover:bg-gray-500 cursor-not-allowed"
            }  text-white p-1 m-2 rounded`} onClick={onOpen}>full screen</button>
      <div id="chat-container" className="flex flex-col flex-grow overflow-hidden">
        <div
          id="chat-messages"
          className="flex-grow overflow-y-auto p-4"
          //@ts-ignore
          ref={ref}
        >
          {conversation.length > 0 &&
            conversation.map((message, index) => {
              return (
                <div
                  key={message.sender + index}
                  className={`flex ${
                    message.sender == "User" ? "justify-end" : ""
                  } w-[100%] gap-4`}
                >
                  {/* <Avatar name={message.sender == 'User' ? "Ankit Sadhu": "A I"} /> */}
                  <div
                    className={`${
                      message.sender == "User"
                        ? "bg-[#373737] text-white"
                        : "bg-[#e9ebed]"
                    } flex rounded p-2 mb-4 min-w-[70%]`}
                  >
                    {message.content}
                  </div>
                </div>
              );
            })}

          { isLoading &&
            <div className="flex items-center space-x-1">
            <div className="w-3 h-3 bg-gray-400 rounded-full animate-bounce"></div>
            <div className="w-3 h-3 bg-gray-400 rounded-full animate-bounce"></div>
            <div className="w-3 h-3 bg-gray-400 rounded-full animate-bounce"></div>
          </div>
}
        </div>
        <div
          id="query"
          className="min-h-9 border-t p-1 flex items-center absolute bottom-0 w-full"
        >
          <input
            ref={inputRef}
            onKeyPress={onEnterKeyPress}
            className="border rounded w-11/12 py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
            id="query"
            type="text"
            placeholder="Enter Prompt"
          />
          <button
            onClick={onUserSubmitQuery}
            className={`${
              selectedAudioFiles.count == 1 && !callData.isLoading && !isLoading
                ? "bg-blue-500 hover:bg-blue-700"
                : "bg-gray-500 hover:bg-gray-500 cursor-not-allowed"
            }  text-white p-1 ml-2 rounded`}
          >
            <img src={SendIcon} />
          </button>
        </div>
      </div>
    </div>
  );
}
