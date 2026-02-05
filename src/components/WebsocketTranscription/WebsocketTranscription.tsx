import { useEffect, useRef, useState } from 'react';
import { BASE_URL } from '../../configs/constant';
import { useAudioContext } from "../../context/AudioContext";

const WebsocketTranscription = () => {
  const [isClosed, setIsClosed] = useState(false);
  const [messages, setMessages] = useState<string[]>([]);
  const isConnected = useRef(false);
  const { callData } = useAudioContext();

  useEffect(() => {
    let socket: WebSocket;
    if (!isConnected.current) {
      // Create WebSocket connection.
      socket = new WebSocket(BASE_URL.ws);

      // Connection opened
      socket.addEventListener('open', () => {
        console.log("socket open");
      });

      // Listen for messages
      socket.addEventListener('message', (event) => {
        //@ts-ignore
        setMessages((prev) => [...prev, event.data]);
        onOpen();
      });

      // Connection closed
      socket.addEventListener('close', () => {
        console.log('WebSocket is closed now.');
      });

      // Connection error
      socket.addEventListener('error', (event) => {
        console.error('WebSocket error:', event);
      });

      isConnected.current = true;
    }

    // Clean up
    return () => {
      // socket.close();
    };
  }, []);

  const onClose = () => {
    setIsClosed(true);
  }

  const onOpen = () => {
    setIsClosed(false);
  }

  if (!callData.isLoading) {
    return null;
  }

  const formatMessage = (message: string) => {
    // Split the message by <b> and </b> tags
    const parts = message.split(/(<b>|<\/b>)/).filter(Boolean);

    // Generate the formatted message
    //@ts-ignore
    return parts.map((part, index) => {
      if (part === '<b>') {
        return '<strong>';
      } else if (part === '</b>') {
        return '</strong>';
      } else {
        return part;
      }
    }).join('');
  };

  return (
    <div id="transcription" className={`shadow ${isClosed ? 'hidden' : 'block'}`}>
      <div className="flex items-center justify-between p-2 border-b rounded-t">
        <h3 className="text-xl font-semibold text-gray-900 truncate">
          Live Transcription
        </h3>
        <button type="button" onClick={onClose} className="text-gray-400 bg-transparent hover:bg-gray-200 hover:text-gray-900 rounded-lg text-sm w-8 h-8 ms-auto inline-flex justify-center items-center" data-modal-hide="static-modal">
          <svg className="w-3 h-3" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 14 14">
            <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="m1 1 6 6m0 0 6 6M7 7l6-6M7 7l-6 6"></path>
          </svg>
          <span className="sr-only">Close modal</span>
        </button>
      </div>
      <ul className='overflow-auto max-h-[90%] bg-[#FEFCE8] border m-2 rounded text-[#A16207] border-[#A16207]'>
        {messages.map((message, index) => (
          <li key={index} className='py-2 px-4 m-2'>
            <span dangerouslySetInnerHTML={{ __html: formatMessage(message) }} />
          </li>
        ))}
      </ul>
    </div>
  );
};

export default WebsocketTranscription;
