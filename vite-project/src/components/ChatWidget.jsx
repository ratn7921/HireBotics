// import React, { useState } from 'react';
// import { Send } from 'lucide-react';

// const ChatWidget = () => {
//     const [isOpen, setIsOpen] = useState(false);
//     const [messages, setMessages] = useState([]);
//     const [input, setInput] = useState("");

//     const toggleChat = () => setIsOpen(!isOpen);

//     const sendMessage = async () => {
//         if (!input.trim()) return;

//         const newMessages = [...messages, { sender: "user", text: input }];
//         setMessages(newMessages);
//         setInput("");

//         try {
//             const res = await fetch("http://127.0.0.1:8000/ask", {
//                 method: "POST",
//                 headers: { "Content-Type": "application/json" },
//                 body: JSON.stringify({
//                     provider: "Groq", // or "OpenAI"
//                     model_id: "llama3-70b-8192", // or "gpt-4o-mini"
//                     query: input,
//                     allow_search: true,
//                     system_prompt: "You are a helpful job search assistant."
//                 }),
//             });
//             const data = await res.json();
//             setMessages([...newMessages, { sender: "bot", text: data.response }]);
//         } catch (err) {
//             setMessages([...newMessages, { sender: "bot", text: "Sorry, something went wrong." }]);
//         }
//     };

//     return (
//         <div className="fixed bottom-4 right-4 z-50">
//             {isOpen ? (
//                 <div className="bg-white rounded-lg shadow-lg w-80 h-96 flex flex-col">
//                     <div className="bg-[#0829ff] text-white p-3 font-bold rounded-t-lg flex justify-between">
//                         AI Job Assistant
//                         <button onClick={toggleChat}>&times;</button>
//                     </div>
//                     <div className="flex-1 overflow-y-auto p-3 space-y-2 text-sm">
//                         {messages.map((msg, idx) => (
//                             <div key={idx} className={`p-2 rounded ${msg.sender === "user" ? "bg-gray-200 self-end" : "bg-blue-100 self-start"}`}>
//                                 {msg.text}
//                             </div>
//                         ))}
//                     </div>
//                     <div className="p-2 flex items-center border-t">
//                         <input
//                             value={input}
//                             onChange={(e) => setInput(e.target.value)}
//                             onKeyDown={(e) => e.key === "Enter" && sendMessage()}
//                             className="flex-1 border rounded-l px-2 py-1 text-sm"
//                             placeholder="Type your message..."
//                         />
//                         <button
//                             onClick={sendMessage}
//                             className="bg-[#0829ff] text-white px-3 rounded-r"
//                         >
//                             <Send size={16} />
//                         </button>
//                     </div>
//                 </div>
//             ) : (
//                 <button
//                     onClick={toggleChat}
//                     className="bg-[#0829ff] text-white rounded-full p-3 shadow-lg hover:bg-[#0216b8] transition"
//                 >
//                     💬
//                 </button>
//             )}
//         </div>
//     );
// };

// export default ChatWidget;



// import React, { useState } from 'react';
// import { Send } from 'lucide-react';
// import chatBg from '../assets/video.mp4'; // Adjust the path based on your folder structure

// const ChatWidget = () => {
//     const [isOpen, setIsOpen] = useState(false);
//     const [messages, setMessages] = useState([]);
//     const [input, setInput] = useState("");

//     const toggleChat = () => setIsOpen(!isOpen);

//     const sendMessage = async () => {
//         if (!input.trim()) return;

//         const newMessages = [...messages, { sender: "user", text: input }];
//         setMessages(newMessages);
//         setInput("");

//         try {
//             const res = await fetch("http://127.0.0.1:8000/ask", {
//                 method: "POST",
//                 headers: { "Content-Type": "application/json" },
//                 body: JSON.stringify({
//                     provider: "Groq", // or "OpenAI"
//                     model_id: "llama3-70b-8192", // or "gpt-4o-mini"
//                     query: input,
//                     allow_search: true,
//                     system_prompt: "You are a helpful job search assistant."
//                 }),
//             });
//             const data = await res.json();
//             setMessages([...newMessages, { sender: "bot", text: data.response }]);
//         } catch (err) {
//             setMessages([...newMessages, { sender: "bot", text: "Sorry, something went wrong." }]);
//         }
//     };

//     return (
//         <div className="fixed bottom-4 right-4 z-50">
//             {isOpen ? (
//                 <div className="relative w-80 h-96 rounded-lg overflow-hidden shadow-lg">
//                     {/* Video Background */}
//                     <video
//                         autoPlay
//                         loop
//                         muted
//                         playsInline
//                         className="absolute inset-0 w-full h-full object-cover z-0"
//                     >
//                         <source src={chatBg} type="video/mp4" />
//                         {/* <source src="video.mp4" type="video/mp4" /> */}
//                         Your browser does not support the video tag.
//                     </video>

//                     {/* Overlay for readability */}
//                     <div className="absolute inset-0 bg-black/50 backdrop-blur-sm z-10" />

//                     {/* Chat Content */}
//                     <div className="relative z-20 flex flex-col h-full">
//                         <div className="text-white p-3 font-bold flex justify-between items-center">
//                             AI Job Assistant
//                             <button onClick={toggleChat} className="text-white font-bold text-xl">&times;</button>
//                         </div>
//                         <div className="flex-1 overflow-y-auto p-3 space-y-2 text-sm text-white">
//                             {messages.map((msg, idx) => (
//                                 <div
//                                     key={idx}
//                                     className={`p-2 rounded max-w-[80%] ${
//                                         msg.sender === "user"
//                                             ? "bg-white text-black self-end"
//                                             : "bg-blue-500 text-white self-start"
//                                     }`}
//                                 >
//                                     {msg.text}
//                                 </div>
//                             ))}
//                         </div>
//                         <div className="p-2 flex items-center bg-black/40">
//                             <input
//                                 value={input}
//                                 onChange={(e) => setInput(e.target.value)}
//                                 onKeyDown={(e) => e.key === "Enter" && sendMessage()}
//                                 className="flex-1 px-2 py-1 rounded-l text-black text-sm"
//                                 placeholder="Type your message..."
//                             />
//                             <button
//                                 onClick={sendMessage}
//                                 className="bg-blue-700 text-white px-3 py-1 rounded-r"
//                             >
//                                 <Send size={16} />
//                             </button>
//                         </div>
//                     </div>
//                 </div>
//             ) : (
//                 <button
//                     onClick={toggleChat}
//                     className="bg-[#0829ff] text-white rounded-full p-3 shadow-lg hover:bg-[#0216b8] transition"
//                 >
//                     💬
//                 </button>
//             )}
//         </div>
//     );
// };

// export default ChatWidget;





import React, { useState } from 'react';
import { Send } from 'lucide-react';
import chatBg from '../assets/video.mp4'; // Adjust the path if needed

const ChatWidget = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [messages, setMessages] = useState([]);
    const [input, setInput] = useState("");
    const [isLoading, setIsLoading] = useState(false);

    const toggleChat = () => setIsOpen(!isOpen);

    const sendMessage = async () => {
        if (!input.trim()) return;

        const userMessage = { sender: "user", text: input };
        const loadingMessage = { sender: "bot", text: "...loading" };
        const updatedMessages = [...messages, userMessage, loadingMessage];

        setMessages(updatedMessages);
        setInput("");
        setIsLoading(true);

        try {
            const res = await fetch("http://127.0.0.1:8000/ask", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    provider: "Groq",
                    model_id: "llama3-70b-8192",
                    query: input,
                    allow_search: true,
                    system_prompt: "You are a helpful job search assistant."
                }),
            });

            const data = await res.json();
            // Replace loading with actual response
            const updated = [...messages, userMessage, { sender: "bot", text: data.response }];
            setMessages(updated);
        } catch (err) {
            const updated = [...messages, userMessage, { sender: "bot", text: "Sorry, something went wrong." }];
            setMessages(updated);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="fixed bottom-4 right-4 z-50">
            {isOpen ? (
                <div className="relative w-80 h-96 rounded-lg overflow-hidden shadow-lg">
                    {/* Video Background */}
                    <video
                        autoPlay
                        loop
                        muted
                        playsInline
                        className="absolute inset-0 w-full h-full object-cover z-0"
                    >
                        <source src={chatBg} type="video/mp4" />
                        Your browser does not support the video tag.
                    </video>

                    {/* Overlay */}
                    <div className="absolute inset-0 bg-black/50 backdrop-blur-sm z-10" />

                    {/* Chat Content */}
                    <div className="relative z-20 flex flex-col h-full">
                        <div className="text-white p-3 font-bold flex justify-between items-center">
                            AI Job Assistant
                            <button onClick={toggleChat} className="text-white font-bold text-xl">&times;</button>
                        </div>

                        <div className="flex-1 overflow-y-auto p-3 space-y-2 text-sm text-white flex flex-col">
                            {messages.map((msg, idx) => (
                                <div
                                    key={idx}
                                    className={`p-2 rounded max-w-[80%] ${
                                        msg.sender === "user"
                                            ? "bg-white text-black self-end"
                                            : msg.text === "...loading"
                                                ? "bg-gray-300 text-gray-600 italic self-start"
                                                : "bg-blue-600 text-white self-start"
                                    }`}
                                >
                                    {msg.text}
                                </div>
                            ))}
                        </div>

                        <div className="p-2 flex items-center bg-black/40">
                            <input
                                value={input}
                                onChange={(e) => setInput(e.target.value)}
                                onKeyDown={(e) => e.key === "Enter" && sendMessage()}
                                className="flex-1 px-2 py-1 rounded-l text-black text-sm"
                                placeholder="Type your message..."
                            />
                            <button
                                onClick={sendMessage}
                                disabled={isLoading}
                                className={`bg-blue-700 text-white px-3 py-1 rounded-r ${isLoading && "opacity-50 cursor-not-allowed"}`}
                            >
                                <Send size={16} />
                            </button>
                        </div>
                    </div>
                </div>
            ) : (
                <button
                    onClick={toggleChat}
                    className="bg-[#0829ff] text-white rounded-full p-3 shadow-lg hover:bg-[#0216b8] transition"
                >
                    💬
                </button>
            )}
        </div>
    );
};

export default ChatWidget;
