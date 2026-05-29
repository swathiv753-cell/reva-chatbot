import React, {
  useState,
  useRef,
  useEffect
} from "react";

import axios from "axios";

import "./App.css";

function App() {

  const [message, setMessage] = useState("");

  const [chat, setChat] = useState([]);

  const chatEndRef = useRef(null);

  // =====================================================
  // AUTO SCROLL
  // =====================================================

  useEffect(() => {

    chatEndRef.current?.scrollIntoView({

      behavior: "smooth"

    });

  }, [chat]);

  // =====================================================
  // SEND MESSAGE
  // =====================================================

  const sendMessage = async () => {

    if (!message.trim()) return;

    // USER MESSAGE
    const userMsg = {

      role: "user",

      text: message

    };

    setChat((prev) => [

      ...prev,

      userMsg

    ]);

    try {

      const res = await axios.post(

        "http://13.60.44.186:5000/chat",

        {

          message: message

        }

      );

      // BOT MESSAGE
      const botMsg = {

        role: "bot",

        text: res.data.reply,

        source: res.data.source,

        image: res.data.image,

        link: res.data.link

      };

      setChat((prev) => [

        ...prev,

        botMsg

      ]);

    } catch (error) {

      const errorMsg = {

        role: "bot",

        text:
          "⚠️ Backend connection error"

      };

      setChat((prev) => [

        ...prev,

        errorMsg

      ]);

    }

    setMessage("");

  };

  return (

    <div className="container">

      {/* ================================================= */}
      {/* BACKGROUND */}
      {/* ================================================= */}

      <div className="background-overlay"></div>

      {/* ================================================= */}
      {/* FLOATING REVA BUBBLES */}
      {/* ================================================= */}

      <div className="bubble bubble1"></div>

      <div className="bubble bubble2"></div>

      <div className="bubble bubble3"></div>

      <div className="bubble bubble4"></div>

      {/* ================================================= */}
      {/* HEADER */}
      {/* ================================================= */}

      <div className="header">

        <img

          src="https://media.glassdoor.com/sqll/1269428/reva-university-squarelogo-1630661451039.png"

          alt="REVA"

          className="logo"

        />

        <h2>

          REVA UNIVERSITY AI ASSISTANT

        </h2>

      </div>

      {/* ================================================= */}
      {/* CHAT AREA */}
      {/* ================================================= */}

      <div className="chat-box">

        {chat.map((msg, i) => (

          <div

            key={i}

            className={`message-row ${msg.role}`}

          >

            {/* ========================================= */}
            {/* BOT AVATAR */}
            {/* ========================================= */}

            {msg.role === "bot" && (

              <img

                src="https://media.glassdoor.com/sqll/1269428/reva-university-squarelogo-1630661451039.png"

                alt="REVA"

                className="avatar"

              />

            )}

            {/* ========================================= */}
            {/* USER AVATAR */}
            {/* ========================================= */}

            {msg.role === "user" && (

              <img

                src="https://cdn-icons-png.flaticon.com/512/3135/3135715.png"

                alt="USER"

                className="avatar user-avatar"

              />

            )}

            {/* ========================================= */}
            {/* MESSAGE */}
            {/* ========================================= */}

            <div

              className="message"

              style={{
                whiteSpace: "pre-line"
              }}

            >

              {msg.text}

              {/* IMAGE */}

              {msg.image && (

                <img

                   src={msg.image}

                  alt="dataset"

                  className="chat-image"

                />

              )}

              {/* LINK */}

              {msg.link && (

                <a

                  href={msg.link}

                  target="_blank"

                  rel="noreferrer"

                  className="resource-link"

                >

                  🔗 Open Link

                </a>

              )}

              {/* SOURCE */}

              {msg.source === "College Dataset" && (

                <p className="source">

                  Source: College Dataset

                </p>

              )}

            </div>

          </div>

        ))}

        <div ref={chatEndRef}></div>

      </div>

      {/* ================================================= */}
      {/* INPUT */}
      {/* ================================================= */}

      <div className="input-box">

        <input

          value={message}

          onChange={(e) =>

            setMessage(e.target.value)

          }

          placeholder="Ask about REVA University..."

          onKeyDown={(e) =>

            e.key === "Enter" && sendMessage()

          }

        />

        <button onClick={sendMessage}>

          Send

        </button>

      </div>

    </div>

  );

}

export default App;