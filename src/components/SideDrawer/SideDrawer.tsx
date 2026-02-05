import React, { ReactNode, useEffect, useRef, useState } from "react";
import ReactDOM from "react-dom";
// import PlayIcon from "/svg/play_icon.svg";
// import PauseIcon from "/svg/pause_icon.svg";
import StopIcon from "/svg/stop_icon.svg";
import translationIcon from "../../../public/svg/translation-icon.svg";
import { useAudioContext } from "../../context/AudioContext";
import Transcript from "./Transcript";

interface SideDrawerProps {
  isOpen: boolean;
  transcript: {
    text: string;
    user: string;
    timestamp: string;
    sentiment: string;
  }[];
  onClose: () => void;
  onLangChange: () => void;
  lang: string;
  fileName: string[];
  children?: ReactNode;
}

const SideDrawer: React.FC<SideDrawerProps> = ({
  isOpen,
  fileName,
  onClose,
  onLangChange,
  transcript,
}) => {
  const [currentTime, setCurrentTime] = useState("0");
  const { audioFiles } = useAudioContext();
  const selectedFile = audioFiles.filter(
    (file) => file.name == fileName?.[0]
  )[0];
  const audioRef = useRef(null);
  const handleTimeUpdate = () => {
    //@ts-ignore
    setCurrentTime(audioRef.current.currentTime.toString());
  };
  const transcriptClick = (time: string) => {
    //@ts-ignore
    audioRef.current.currentTime = parseFloat(time);
    // Play the audio
    //@ts-ignore
    audioRef.current.play();
    handleTimeUpdate();
  };

  useEffect(() => {
    // const audio = audioRef.current;
    const handleTimeUpdate = () => {
      //@ts-ignore
      setCurrentTime(audioRef.current.currentTime.toString());
    };
//@ts-ignore
    audioRef.current.addEventListener("timeupdate", handleTimeUpdate);

    // return () => {
    //   //@ts-ignore
    //   audioRef.current.removeEventListener("timeupdate", handleTimeUpdate);
    // };
  }, []);
  // console.log("object-trans",children?.props.dangerouslySetInnerHTML.__html)
  // console.log("trans",transcriptStr)
  return ReactDOM.createPortal(
    <div
      className={`fixed inset-0 bg-black bg-opacity-50 z-50 transition-opacity ${
        isOpen ? "opacity-100" : "opacity-0"
      }`}
    >
      <div
        className="fixed inset-y-0 left-0 max-w-lg w-full bg-white shadow z-50 transform transition-transform ease-in-out duration-300"
        style={{ transform: isOpen ? "translateX(0)" : "translateX(-100%)" }}
      >
        <div className="flex items-center justify-between p-2 border-b rounded-t">
          <h3 className="text-xl font-semibold text-gray-900 truncate">
            Audio Transcript: {fileName.length == 0 ? "File" : fileName[0]}
          </h3>
          <button
            type="button"
            onClick={onClose}
            className="text-gray-400 bg-transparent hover:bg-gray-200 hover:text-gray-900 rounded-lg text-sm w-8 h-8 ms-auto inline-flex justify-center items-center "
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
        <div className="p-2">
          <div className="mb-2 flex justify-between">
            <div className="flex justify-start w-full items-center">
              {/* <button
                onClick={() => selectedFile.audio.play()}
                className="bg-grey-light hover:bg-grey text-grey-darkest font-bold  rounded inline-flex items-center"
              >
                <img src={PlayIcon} title="play" />
              </button>
              <button
                onClick={() => selectedFile.audio.pause()}
                className="bg-grey-light hover:bg-grey text-grey-darkest font-bold  rounded inline-flex items-center"
              >
                <img src={PauseIcon} title="pause" />
              </button> */}
              <button
                onClick={() => {
                  //@ts-ignore
                  audioRef.current.pause();
                  //@ts-ignore
                  audioRef.current.currentTime = 0;
                }}
                className="bg-grey-light hover:bg-grey text-grey-darkest font-bold p-2 rounded inline-flex items-center"
              >
                <img src={StopIcon} title="stop" />
              </button>
              <audio ref={audioRef} controls className="p-2">
                <source src={selectedFile.url} type="audio/mpeg" />
              </audio>
            </div>
            <button
              onClick={onLangChange}
              className="text-gray-900 rounded-lg bg-gray-200 p-2"
            >
              <img
                src={translationIcon}
                alt="translation icon"
                height={24}
                width={24}
              />
            </button>
          </div>
          <div className="h-[74svh] overflow-auto bg-gray-300 rounded-lg">
            <Transcript
              transcript={transcript}
              transcriptClick={transcriptClick}
              currentTime={currentTime}
            />
          </div>
        </div>
      </div>
    </div>,
    document.body
  );
};

export default SideDrawer;
