import { useEffect, useRef, useState } from "react";

import Mic from "./icons/Mic";
import Send from "./icons/Send";
import Tooltip from "./icons/Tooltip";

export default function Chat() {
  const [text, setText] = useState("");
  const [response, setResponse] = useState("");
  const [loading, setLoading] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const recognitionRef = useRef(null);

  useEffect(() => {
    // Инициализация Web Speech API
    const SpeechRecognition =
      window.SpeechRecognition || window.webkitSpeechRecognition;

    if (!SpeechRecognition) return;

    const recognition = new SpeechRecognition();
    recognition.lang = "ru-RU";
    recognition.onresult = (event) => {
      const transcript = event.results[0][0].transcript;
      setText(transcript);
      setIsListening(false);
    };
    recognition.onerror = () => setIsListening(false);

    recognitionRef.current = recognition;

    return () => {
      recognition.stop();
    };
  }, []);

  const handleVoiceInput = () => {
    if (!recognitionRef.current)
      return alert("Ваш браузер не поддерживает голосовой ввод");

    setIsListening(true);
    recognitionRef.current.start();
  };

  const handleSubmit = async () => {
    if (!text) return;

    setLoading(true);

    try {
      const res = await fetch("http://localhost:5000/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: text }),
      });

      const data = await res.json();
      setResponse(data.reply || data.error);
    } catch (err) {
      setResponse("Ошибка соединения с сервером");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-900 to-blue-800 flex items-center justify-center text-white font-sans px-4">
      <div className="max-w-xl w-full">
        <div className="w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center mb-10 text-2xl">
          <Tooltip width={24} height={24} color="#FFFFFF" />
        </div>

        <h1 className="text-4xl mb-5 font-semibold">Hi there!</h1>

        <h2 className="text-4xl font-bold mb-6">
          What would you like to know?
        </h2>

        <p className="text-blue-300 mb-14 leading-relaxed">
          Use one of the most common prompts below
          <br />
          or ask your own question
        </p>

        <div className="flex items-center bg-transparent rounded-[15px] border-2 border-white/20">
          <span className="m-4 text-xl" onClick={handleVoiceInput}>
            <Mic
              width={24}
              height={24}
              color={isListening ? "#e91010" : "#FFFFFF"}
            />
          </span>
          <input
            type="text"
            placeholder="Ask whatever you want"
            className="bg-transparent flex-grow outline-none text-white placeholder-blue-200 text-lg"
            value={text}
            onChange={(e) => setText(e.target.value)}
          />
          <button
            className="bg-blue-700 rounded-xl px-4 py-4 ml-4 hover:bg-blue-600 transition"
            onClick={handleSubmit}
            disabled={loading}
          >
            <Send width={24} height={24} color="#FFFFFF" />
          </button>
        </div>

        {/* Поле вывода ответа */}
        {(response !== "" || loading) && (
          <div
            className="mt-4 mb-4 p-4 bg-gray-50 text-gray-700 bg-transparent border-white/20 text-white rounded-[15px] border-2 whitespace-pre-wrap"
            disabled={response === ""}
          >
            {loading ? (
              <span className="animate-pulse text-blue-300">Печатает...</span>
            ) : (
              response
            )}
          </div>
        )}
      </div>
    </div>
  );
}
