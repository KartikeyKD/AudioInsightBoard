import { useRef, useState } from "react";
import SendIcon from "/svg/send-icon.svg";
import { useAudioContext } from "../../context/AudioContext";
import { BASE_URL } from "../../configs/constant";
import useChatScroll from "../../hooks/useChatScroll";

const ChatFullScreen = ({ setIsClosed, isClosed }:{setIsClosed:(isClosed:boolean)=>void,isClosed:boolean}) => {
  // const [messages, setMessages] = useState<string[]>([]);
  const inputRef = useRef(null);
  const [conversation, setConversation] = useState<
    { sender: string; content: string }[]
  >([]);
  const [isLoading, setIsLoading] = useState(false);
  const { callData, selectedAudioFiles } = useAudioContext();
  const ref = useChatScroll(conversation);
  const onClose = () => {
    setIsClosed(true);
  };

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
    setIsLoading(true);
    fetch(`${BASE_URL.endpoint}/Chat_Agent/`, {
      method: "POST",
      headers: {
        accept: "application/json",
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        user_prompts: query,
        filename: selectedAudioFiles?.fileNames[0],
      }),
    })
      .then((res) => res.json())
      .then((res) => {
        const newQuery = [
          {
            sender: "AI",
            content: res?.user_query,
          },
        ];
        setConversation((oldConversation) => [...oldConversation, ...newQuery]);
        setIsLoading(false);
      })
      .catch(() => setIsLoading(false));
  };

  return (
    <div
      id="ChatAgent"
      className={`shadow bottom-28 left-28 z-10 ${isClosed ? "hidden" : "block"}`}
    >
      <div className="w-full h-full bg-white border text-gray-900 border-gray-200 rounded-lg overflow-hidden flex flex-col">
      <div className="flex items-center justify-between p-2 border-b">
        <h3 className="text-xl font-semibold text-gray-900 truncate">
          Chat Agent
        </h3>
        <button
          type="button"
          onClick={onClose}
          className="text-gray-400 bg-transparent hover:bg-gray-200 hover:text-gray-900 rounded-lg text-sm w-8 h-8 ms-auto inline-flex justify-center items-center"
          data-modal-hide="static-modal"
        >
          <svg
            className="w-3 h-3"
            aria-hidden="true"
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 14 14"
          >
            <path
              stroke="currentColor"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="m1 1 6 6m0 0 6 6M7 7l6-6M7 7l-6 6"
            ></path>
          </svg>
          <span className="sr-only">Close modal</span>
        </button>
      </div>

        <div id="chat-container" className="flex flex-col flex-grow overflow-hidden">
          <div
            id="chat-messages"
            className="flex-grow overflow-y-auto p-4 mb-6"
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

            {isLoading && (
              <div className="flex items-center space-x-1">
                <div className="w-3 h-3 bg-gray-400 rounded-full animate-bounce"></div>
                <div className="w-3 h-3 bg-gray-400 rounded-full animate-bounce"></div>
                <div className="w-3 h-3 bg-gray-400 rounded-full animate-bounce"></div>
              </div>
            )}
          </div>
          <div
            id="query"
            className="min-h-9 border-t p-1 flex items-center absolute bottom-0 w-full bg-white"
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
                selectedAudioFiles.count == 1 &&
                !callData.isLoading &&
                !isLoading
                  ? "bg-blue-500 hover:bg-blue-700"
                  : "bg-gray-500 hover:bg-gray-500 cursor-not-allowed"
              }  text-white p-1 ml-2 rounded`}
            >
              <img src={SendIcon} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ChatFullScreen;
