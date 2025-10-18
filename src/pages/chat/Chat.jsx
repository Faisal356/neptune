import styles from "./chat.module.css";
import userImg from "../../assets/images/Mask group.png";
import chatBot from "../../assets/images/Group 87.png";
import { useContext, useEffect, useRef, useState } from "react";
import ChatService from "../../services/ChatService";
import UserContext from "../../context/UserContext";
import ChatContext from "../../context/Chat/ChatContext";
import Rating from "../../components/rating/Rating";
import { v4 as uuidv4 } from "uuid";
import Player from "../../assets/images/player.png";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { GoPaperclip } from "react-icons/go";
import AgentService from "../../services/AgentService";
import { baseUrl } from "../../services/apiClient";
import useDisableDefaultSelectOption from "../../hooks/useDisableDefaultSelectOption";
import { HiArrowDown, HiOutlineMicrophone } from "react-icons/hi2";
import Wave from "../../assets/images/wave.png";
import BtnLoader from "../../components/Loader/BtnLoader";
import Vector from "../../assets/images/Message.png";
import Microphone from "../../assets/images/microphone.png";
import { CiBoxList } from "react-icons/ci";

function Chat() {
  const {
    state: { chatHistory, chatLoader, chatSessionId, userSessions, messagePlatformOpen, voicePlatformOpen, chatAreaOpen, chatSidebar },
    dispatch,
  } = useContext(ChatContext);

  const inputRef = useRef(null);
  const streamingOutputRef = useRef(null);
  const agentDropdown = useRef(null);
  const chatListArea = useRef(null);
  const chat = useRef(null);

  const [agentToggle, setAgentToggle] = useState(false);

  const [loading, setLoading] = useState(false);

  const [query, setQuery] = useState({
    session_id: chatSessionId || "",
    query: "",
    agent_id: "",
  });

  const [responseQuestion, setResponseQuestion] = useState("");
  const [agents, setAgents] = useState([]);
  const [agentName,setAgentName] = useState("");
  const { user } = useContext(UserContext);

  const socket = useRef(null);
  const audioContextRef = useRef(null);
  const mediaStreamRef = useRef(null);
  const processorRef = useRef(null);
  const silenceTimeout = useRef(null);
  const [isRecording, setIsRecording] = useState(false);
  const audioQueue = useRef([]);
  const isPlaying = useRef(false);

  useDisableDefaultSelectOption();
  useEffect(() => {
    const getUserAgents = () => {
      AgentService.getUserAgents().then((response) => {
        setAgents(response.data.data);
      });
    };
    getUserAgents();
  }, []);

  const handleQuery = (e) => {
    const { name, checked, value } = e.target;
    setQuery((prev) => ({
      ...prev,
      [name]: name !== "mode" ? value : checked ? "openai_rag" : "Azure_rag",
    }));
  };

  const handleAgent = (agentId,agentName) => {
    setQuery((prev) => ({ ...prev, agent_id:agentId }))
    setAgentToggle(false);
    setAgentName(agentName);
  }

  const sendQueryEnter = (e) => {
    if (e?.key === "Enter") {
      setResponseQuestion(query?.query);
      setQuery({ ...query, query: "" });
      sendQuery(e);
    }
  };

  const sendQuery = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const response = await fetch(`${baseUrl}agent/agent-service/stream`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
        body: JSON.stringify(query),
      });

      if (!response.ok) {
        throw new Error(`HTTP error! Status: ${response.status}`);
      }

      // Handle streaming output
      const reader = response.body.getReader();
      const decoder = new TextDecoder("utf-8");
      let responseAnswer = "";

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        responseAnswer += decoder.decode(value);
        if (streamingOutputRef.current) {
          streamingOutputRef.current.innerHTML = responseAnswer;
          streamingOutputRef.current.scrollIntoView({
            behavior: "smooth",
          });
        }
      }

      await ChatService.loadSession(query?.session_id).then((response) => {
        if (response.data.status === 200) {
          const combinedChatHistory = response.data.data;

          setResponseQuestion("");
          dispatch({ type: "chatHistory", payload: combinedChatHistory });

          ChatService.getUserSessions(user.user_id)
            .then((response) => {
              dispatch({
                type: "userSessions",
                payload: response.data.data.sort(
                  (a, b) => new Date(b.created) - new Date(a.created)
                ),
              });
              if (userSessions.length !== response.data.data.length) {
                dispatch({
                  type: "chatSessionId",
                  payload: response.data.data[0]?.session_id,
                });
              }
            })
        }

        ChatService.getRating(chatSessionId).then((response) => {
          if (response.data.status === 200) {
            dispatch({ type: "ratings", payload: response.data.data });
          }
        });

      });
      setLoading(false);
    } catch (error) {
      console.error("Error sending query:", error);
    }
  };

  const webSocketImplementation = () => {
    if (!socket.current) {
      socket.current = new WebSocket("ws://54.76.58.12:5001/api/v2/sts");

      let lastAssistantItem = null;
      let responseDone = false; // Tracks if the response is completed
      let initialSpeechDetected = false; // Tracks if it's the first speech detection
      let currentItemId = null; // Tracks the event_id from response.audio.delta

      socket.current.onopen = () => console.log("WebSocket connection opened");

      socket.current.onmessage = (event) => {
        try {
          const response = JSON.parse(event.data);
          console.log(response);

          // Handle speech detection
          if (response.type === "input_audio_buffer.speech_started") {
            audioQueue.current = [];
            // console.log("Speech started detected");

            // If this is not the first speech detection and response isn't done, send response.cancel
            if (initialSpeechDetected && !responseDone) {
              console.log("Interrupting current response: Sending response.cancel");
              const truncateEvent = {
                event_id: currentItemId, // Use the stored event_id
                type: "response.cancel",
              };
              socket.current.send(JSON.stringify(truncateEvent));
            }

            // Mark as initial speech detected and reset responseDone flag
            initialSpeechDetected = true;
            responseDone = false;
            lastAssistantItem = response.item_id;
          }

          // Handle audio streaming response
          else if (response.type === "response.audio.delta") {
            currentItemId = response.item_id; // Store the event_id
            const base64Data = response.delta;
            const audioData = base64ToUint8Array(base64Data);
            enqueueAudioChunk(audioData);
          }

          // Handle when the response is complete
          else if (response.type === "response.done") {
            console.log("Response done received");
            responseDone = true; // Mark response as completed
            lastAssistantItem = null;
          }
        } catch (error) {
          console.error("Error processing WebSocket message:", error);
        }
      };

      socket.current.onerror = (error) => {
        console.error("WebSocket error:", error);
      };

      socket.current.onclose = () => console.log("WebSocket connection closed");
    }

  }

  useEffect(() => {
    if (!window.AudioContext && !window.webkitAudioContext) {
      console.error("Web Audio API is not supported in this browser.");
      return;
    }

    return () => {
      if (socket.current) socket.current.close();
    };
  }, []);

  // Audio processing functions
  const base64ToUint8Array = (base64) => {
    const binaryString = atob(base64);
    const length = binaryString.length;
    const uint8Array = new Uint8Array(length);

    for (let i = 0; i < length; i++) {
      uint8Array[i] = binaryString.charCodeAt(i);
    }

    return uint8Array;
  };

  const createAudioBufferFromPCM = (pcmData, audioContext) => {
    const sampleRate = 24000; // Match server's sample rate
    const frameCount = pcmData.length / 2;

    const audioBuffer = audioContext.createBuffer(1, frameCount, sampleRate);
    const channelData = audioBuffer.getChannelData(0);

    for (let i = 0; i < frameCount; i++) {
      const pcmValue = new DataView(pcmData.buffer).getInt16(i * 2, true);
      channelData[i] = pcmValue / 0x8000; // Normalize to -1 to 1
    }

    return audioBuffer;
  };

  const enqueueAudioChunk = (audioData) => {
    audioQueue.current.push(audioData);
    if (!isPlaying.current) {
      playFromQueue();
    }
  };

  const playFromQueue = async () => {
    if (audioQueue.current.length === 0) {
      isPlaying.current = false;
      return;
    }

    isPlaying.current = true;

    while (audioQueue.current.length > 0) {
      const audioData = audioQueue.current.shift();
      try {
        const audioBuffer = createAudioBufferFromPCM(
          audioData,
          audioContextRef.current
        );
        await playAudio(audioBuffer);
      } catch (error) {
        console.error("Error playing audio:", error);
      }
    }

    isPlaying.current = false;
  };

  const playAudio = (audioBuffer) => {
    return new Promise((resolve) => {
      const source = audioContextRef.current.createBufferSource();
      source.buffer = audioBuffer;
      source.connect(audioContextRef.current.destination);

      source.onended = resolve;
      source.start();
    });
  };
  const startRecording = async () => {
    webSocketImplementation();
    try {

      const stream = await navigator.mediaDevices?.getUserMedia({ audio: true });
      console.log(stream);
      mediaStreamRef.current = stream;


      if (!audioContextRef.current) {
        audioContextRef.current = new (window.AudioContext ||
          window.webkitAudioContext)({ sampleRate: 24000 });

        const processorCode = `
          class PCMProcessor extends AudioWorkletProcessor {
            process(inputs, outputs, parameters) {
              const input = inputs[0];
              if (input) {
                const channelData = input[0]; // Get the first channel
                if (channelData) {
                  // Process audio data here (e.g., convert to PCM16 or detect silence)
                  this.port.postMessage(channelData);
                }
              }
              return true; // Return true to keep the processor alive
            }
          }
    
          registerProcessor('pcm-processor', PCMProcessor);
        `;

        const blob = new Blob([processorCode], { type: 'application/javascript' });

        const blobUrl = URL.createObjectURL(blob);

        const splitURL = blobUrl.split('.12');
        const url = `${splitURL[0]}.12:3000${splitURL[1]}`;
        console.log(url)

        // Load the audio worklet script
        await audioContextRef.current.audioWorklet.addModule(blobUrl);

        const source = audioContextRef.current.createMediaStreamSource(stream);
        processorRef.current = new AudioWorkletNode(audioContextRef.current, 'pcm-processor');

        // Listen to messages from the processor
        processorRef.current.port.onmessage = (event) => {
          const inputData = event.data;
          const pcmData = convertToPCM16(inputData);

          if (socket.current && socket.current.readyState === WebSocket.OPEN) {
            socket.current.send(pcmData);
          }

          detectSilence(inputData);
        };

        source.connect(processorRef.current);
        processorRef.current.connect(audioContextRef.current.destination);

        setIsRecording(true);
        console.log("Recording started");
      }
    } catch (error) {
      console.error("Error accessing microphone:", error.name, error.message);
    }
  };

  const stopRecording = () => {
    if (processorRef.current) processorRef.current.disconnect();
    if (audioContextRef.current) {
      audioContextRef.current.close();
      audioContextRef.current = null;
    }
    setIsRecording(false);
    console.log("Recording stopped");
  };

  const detectSilence = (inputData) => {
    const SILENCE_THRESHOLD = 0.02;
    const isSilent = inputData.every(
      (sample) => Math.abs(sample) < SILENCE_THRESHOLD
    );
    clearTimeout(silenceTimeout.current);
    if (isSilent) {
      silenceTimeout.current = setTimeout(stopRecording, 3000);
    }
  };

  const convertToPCM16 = (inputData) => {
    const pcm16Array = new Int16Array(inputData.length);
    for (let i = 0; i < inputData.length; i++) {
      const s = Math.max(-1, Math.min(1, inputData[i]));
      pcm16Array[i] = s < 0 ? s * 0x8000 : s * 0x7fff;
    }
    return pcm16Array.buffer;
  };


  const MessageArea = () => {
    dispatch({ type: "voicePlatformOpen", payload: false });
    dispatch({ type: "chatAreaOpen", payload: false });
    dispatch({ type: "messagePlatformOpen", payload: true });
    dispatch({ type: "chatSessionId", payload: uuidv4()?.replace(/-/g, "") });
    if (agentDropdown.current || chat.current || chatListArea.current) {
      agentDropdown.current.style.display = "flex";
      chat.current.style.justifyContent = "space-between";
      chatListArea.current.style.padding = "20px 20px 120px 20px";
    }
  };

  const VoiceArea = () => {
    dispatch({ type: "voicePlatformOpen", payload: true });
    dispatch({ type: "chatAreaOpen", payload: false });
    dispatch({ type: "messagePlatformOpen", payload: false });
    if (agentDropdown?.current || chat?.current || chatListArea?.current) {
      agentDropdown.current.style.display = "none";
      chat.current.style.justifyContent = "flex-start";
      chatListArea.current.style.padding = "0";
    }
  };

  useEffect(() => {
    inputRef.current && inputRef.current.scrollIntoView({ behavior: "smooth" });
  }, [chatHistory, responseQuestion]);

  useEffect(() => {
    if (!chatSessionId) {
      dispatch({ type: "chatSessionId", payload: uuidv4()?.replace(/-/g, "") });
    } else {
      setQuery((prev) => ({ ...prev, session_id: chatSessionId }));
    }
  }, [chatSessionId]);

  useEffect(() => {
    if (voicePlatformOpen && chat.current) {
      chat.current.style.justifyContent = "center"
    } else {
      chat.current.style.justifyContent = "space-between"
    }
  }, [voicePlatformOpen])

  useEffect(() => {
    if(chatAreaOpen){
    chat.current.style.top = "90px";
    chat.current.style.height = "680px"
    }else if(messagePlatformOpen || voicePlatformOpen  || !chatAreaOpen){
      chat.current.style.top = "150px";
      chat.current.style.height = "550px"
    }
  }, [chatAreaOpen])

  const containerClass = !chatSidebar ? styles.containerOpen : styles.containerClosed;
  const promptClass = {
    width: !chatSidebar ? "calc(98.8% - 85px)" : "calc(98.8% - 325px)",
    left: !chatSidebar ? "90px" : "330px"
  }
  const chatStyle = {
    width: !chatSidebar ? "calc(99% - 90px)" : "calc(99% - 330px)",
    left: !chatSidebar ? "90px" : "330px"
  }

  const toggleAgent = () => {
    setAgentToggle(!agentToggle);
  }

  return (
    <>
      {messagePlatformOpen && !chatAreaOpen && <div className={`${styles.container} ${containerClass}`} onClick={toggleAgent}>
        <span><CiBoxList /></span>
        <span>{query?.agent_id.length === 0 ? "Please Select Agent":agentName}</span>
        <HiArrowDown />
      </div>}
      {agentToggle && agents?.length > 0 && (
        <ul className={styles.agentList}>
          {agents.map((item) => (
            <li key={item?.agent_id} onClick={() => handleAgent(item?.agent_id,item?.agent_name)}>
              {item?.agent_name}
            </li>
          ))}
        </ul>
      )}

      <div className={styles.chat} id="chat" style={chatStyle} ref={chat}>
        {/* <div className={styles.chatSeperator}></div> */}
        <div className={styles["chat-list"]} ref={chatListArea}>
          {chatAreaOpen && !messagePlatformOpen && !voicePlatformOpen && !chatLoader && (
              <div className={styles.chatOption}>
                <h2>Neptune's</h2>
                <p>Explore and craft personalized Chat-Bot versions tailored with instructions, additional knowledge, and a blend of unique skills.</p>
                <div className={styles.chatSelect}>
                  <div className={styles.chatSelectArea} onClick={MessageArea} >
                    <div className={styles.chatCircle}>
                      <img src={Vector} alt="Microphone" />
                    </div>
                    <div className={styles.chatSelectDes}>
                      <h2>Ai ChatBot</h2>
                      <p>Write quality content with precise word count and grammar</p>
                    </div>
                  </div>
                  <div className={styles.chatSelectArea} onClick={VoiceArea} >
                    <div className={styles.chatCircle}>
                      <img src={Microphone} alt="Microphone" />
                    </div>
                    <div className={styles.chatSelectDes}>
                      <h2>Ai Voice Bot</h2>
                      <p>Interact with Ai voice assistant in your language</p>
                    </div>
                  </div>
                </div>
              </div>
            )}
          {!chatLoader && messagePlatformOpen &&
            chatHistory?.length > 0 &&
            chatHistory.map((item, index) => (
              <div key={index + 1}>
                <div className={styles.prompt}>
                  <img src={userImg} />
                  <p>{item.query}</p>
                </div>
                <div className={styles.chats}>
                  <div>
                    <img src={chatBot} />
                    <p>{item.response}</p>
                  </div>
                  <div>
                    <Rating
                      session_id={item?.session_id}
                      ratingItem={item?.rating}
                      conversation_id={item?.conversation_id}
                    />
                  </div>
                </div>
              </div>
            ))}
          {chatLoader &&
            new Array(4).fill(null).map((_, index) => (
              <div key={index + 1}>
                <div className={styles.promptPlaceholder}>
                  <div></div>
                  <div></div>
                </div>
                <div className={styles.chatsPlaceholder}></div>
              </div>
            ))}
          {loading && responseQuestion && (
            <div>
              <div className={styles.prompt}>
                <img src={userImg} />
                <p>{responseQuestion}</p>
              </div>
              <div className={styles.chats}>
                <div>
                  <img src={chatBot} />
                  <p ref={streamingOutputRef}>
                    {<BtnLoader color="#549ef7" />}
                  </p>
                </div>
                <div></div>
              </div>
            </div>
          )}
          <div ref={inputRef}></div>

          {voicePlatformOpen && (<div className={styles.voiceRecord}><HiOutlineMicrophone onClick={startRecording} /><div className={styles["wave-container"]}>

            {audioContextRef.current?.destination ? <><div className={styles.wave}></div>
              <div className={styles.wave}></div>
              <div className={styles.wave}></div>
              <div className={styles.wave}></div>
              <div className={styles.wave}></div>
              <div className={styles.wave}></div>
              <div className={styles.wave}></div>
              <div className={styles.wave}></div>
              <div className={styles.wave}></div>
              <div className={styles.wave}></div>
              <div className={styles.wave}></div>
              <div className={styles.wave}></div>
              <div className={styles.wave}></div>
              <div className={styles.wave}></div>
              <div className={styles.wave}></div>
              <div className={styles.wave}></div>
              <div className={styles.wave}></div>
              <div className={styles.wave}></div></> : <img src={Wave} alt="Wave" />}
          </div>
            <button onClick={stopRecording}>End Conversation</button>
          </div>)}
          {messagePlatformOpen && !chatAreaOpen && (
            <div className={`${styles.promptArea}`} style={promptClass}>
              <div
                className={`${styles["prompt-bg"]}`}>
                <HiOutlineMicrophone onClick={VoiceArea} />
                <input
                  type="text"
                  onChange={handleQuery}
                  value={query.query}
                  name="query"
                  placeholder="What's on your mind ...."
                  autoComplete="off"
                  disabled={!query.agent_id}
                  onKeyPress={sendQueryEnter}
                />
                {/* <GoPaperclip /> */}
                <button
                  type="button"
                  onClick={sendQuery}
                  disabled={!query.agent_id || !query.query}
                >
                  <img className={styles.whiteimage} src={Player} />
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
      <ToastContainer />
    </>
  );
}
export default Chat;
