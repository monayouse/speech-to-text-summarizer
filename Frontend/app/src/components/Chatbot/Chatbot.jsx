import React, { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import "./Chatbot.css"
import { useFormik } from 'formik';
import { useParams } from 'react-router-dom';
import axios from 'axios';
import { useQueryClient } from '@tanstack/react-query';

export default function Chatbot() {

  const messagesEndRef = useRef(null);
  const [messages, setMessages] = useState([]);
  const [isLoading, setisLoading] = useState("")
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [isDesktop, setIsDesktop] = useState(window.innerWidth >= 768);
  const [chatTitle, setchatTitle] = useState([])
  const [mesByChatId, setmesByChatId] = useState([])
  const { meetingId } = useParams()
  const [mymeetingId, setmymeetingId] = useState(meetingId)
  let chat = {
    message: ""
  }

  const queryClient = useQueryClient();

  async function fetchHistory() {


    try {

      const tokenExpiry = sessionStorage.getItem("tokenExpiry");
      let token = sessionStorage.getItem("token");


      if (token && tokenExpiry && Date.now() > tokenExpiry) {
        const refreshToken = sessionStorage.getItem("refreshToken");
        const { data } = await axios.post(
          "http://localhost:8080/api/auth/refresh",
          { refreshToken }
        );

        token = data.accessToken;
        sessionStorage.setItem("token", data.accessToken);
        sessionStorage.setItem("refreshToken", data.refreshToken);
        sessionStorage.setItem(
          "tokenExpiry",
          Date.now() + 3600 * 1000
        );
      }

      const data = await axios.get(
        // `http://localhost:8080/ai/history/${localStorage.getItem("metid")}`,
        "http://localhost:8080/ai/history",

        { headers: { Authorization: `Bearer ${sessionStorage.getItem("token")}` } }
      );

      // console.log(data.data[0].messages[0].conversation.title, "hist");
      console.log(data, "history");


      const titles = data.data.map(
        (chat) => chat
      );
      console.log(titles, "titles");
      setchatTitle(titles);


    } catch (error) {
      console.log("Error fetching chat history:", error);
    }
  }

  function getChatHistoryById(chatId) {
    console.log(chatId);
    const chatContentById = chatTitle.find(chat => chat.chatId == chatId);
    console.log(chatContentById.messages, "content by id");
    // setmesByChatId(chatContentById.messages)
    setMessages(chatContentById.messages.map(msg => ({
      sender: msg.role === "user" ? "user" : "bot",
      text: msg.content
    })));

    setmymeetingId(chatId)
  }

  useEffect(() => {
    fetchHistory();
  }, [mymeetingId]);

  async function startChat(values) {
    setisLoading(true)
    setMessages(prev => [...prev, { sender: 'user', text: values.message }]);
    formikObj.resetForm()
    console.log(values);
    console.log("lood  ", `http://localhost:8080/ai/chat/${mymeetingId}/ask`);


    try {

      const tokenExpiry = sessionStorage.getItem("tokenExpiry");
      let token = sessionStorage.getItem("token");


      if (token && tokenExpiry && Date.now() > tokenExpiry) {
        const refreshToken = sessionStorage.getItem("refreshToken");
        const { data } = await axios.post(
          "http://localhost:8080/api/auth/refresh",
          { refreshToken }
        );

        token = data.accessToken;
        sessionStorage.setItem("token", data.accessToken);
        sessionStorage.setItem("refreshToken", data.refreshToken);
        sessionStorage.setItem(
          "tokenExpiry",
          Date.now() + 3600 * 1000
        );
      }

      const { data } = await axios.post(
        `http://localhost:8080/ai/chat/${mymeetingId}/ask`,
        values,
        {
          headers: {
            Authorization: `Bearer ${sessionStorage.getItem("token")}`
          }
        }
      );

      console.log(data, "in chat");
      setMessages(prev => [...prev, { sender: 'bot', text: data.reply }]);
      fetchHistory()
      queryClient.invalidateQueries({ queryKey: ['dashboard'] });


    } catch (error) {
      console.log("error in chat    ", error);
      setMessages(prev => [...prev, { sender: 'bot', text: "Error: Could not get response" }]);

    }

    setisLoading(false)
  }

  const formikObj = useFormik({
    initialValues: chat,
    onSubmit: startChat,

    validate: function (values) {



      const errors = {}

      if (values.message == "") {
        errors.message = "invalid data "
      }

      return errors;
    }

  });

  useEffect(() => {
    const handleResize = () => {
      const desktop = window.innerWidth >= 768;
      setIsDesktop(desktop);
      if (!desktop) setSidebarOpen(false);
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);


  return (

    <div className="bg-light">
      {/*  button */}
      <div className="menu-float-button">
        <button
          className={`open-sidebar-btn ${sidebarOpen && isDesktop ? 'shifted' : ''} ${sidebarOpen && !isDesktop ? 'hide-on-mobile' : ''
            }`}
          onClick={() => setSidebarOpen(!sidebarOpen)}
        >
          Chat
        </button>
      </div>

      {/*  Sidebar */}
      <div className={`sidebar ${sidebarOpen ? 'open' : ''} ${isDesktop ? 'desktop' : 'mobile'}`}>
        <div className="sidebar-header">
          <h5 className="sidebar-title">Chat History</h5>

          <button
            className="close-btn"
            onClick={() => setSidebarOpen(false)}
          >
            ←
          </button>
        </div>

        <div className="chat-title">
          {chatTitle.length > 0 ? chatTitle.map((chat, idx) => (
            <p className="fs-5 ms-2 title-item"
              key={idx}
              onClick={function () {
                getChatHistoryById(chat.chatId)
              }}

            >


              {chat.messages[0]?.conversation?.title}
            </p>
          ))



            : ""}



        </div>


        {/* history */}
        {/* <div style={{ overflowY: 'auto' }}>
          {messages.map((msg, idx) => (
            <div key={idx} style={{
              marginBottom: '10px',
              background: 'rgba(255,255,255,0.1)',
              padding: '8px',
              borderRadius: '8px'
            }}>
              <b>{msg.sender === 'user' ? 'You' : 'AI'}:</b>
              <div>{msg.text}</div>
            </div>
          ))}
        </div> */}
      </div>






      {/* ***content******************** */}
      <div className={`content ${sidebarOpen && isDesktop ? 'shifted' : ''}`}>
        <div className="container py-4   ">

          {/* <motion.h1
        className="text-center mb-4"
        initial={{ opacity: 0, y: -40 }}
        animate={{ opacity: 1, y: 0 }}
      >
        AI Chat Assistant
      </motion.h1> */}

          <div className="chat-box p-3 rounded-4 bg-white " style={{ height: '500px', overflowY: 'auto' }}>

            {messages.map((msg, idx) => (
              <div key={idx} style={{
                textAlign: msg.sender === 'user' ? 'right' : 'left',
                margin: '5px 0'
              }}>
                <span style={{
                  display: 'inline-block',
                  padding: '8px 12px',
                  borderRadius: '20px',
                  backgroundColor: msg.sender === 'user' ? '#0d6efd' : '#e9ecef',
                  color: msg.sender === 'user' ? 'white' : 'black'
                }}>
                  {msg.text}
                </span>
              </div>
            ))}



            {isLoading && (
              <div className="typing">
                <span></span>
                <span></span>
                <span></span>
              </div>
            )}

            {/* <div ref={messagesEndRef} /> */}
          </div>



          <form onSubmit={formikObj.handleSubmit} >
            <div className="d-flex mt-3 gap-2  justify-content-center chat-input" >

              <textarea
                onBlur={formikObj.handleBlur}
                onChange={formikObj.handleChange}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && !e.shiftKey) {
                    e.preventDefault();
                    formikObj.handleSubmit();
                  }
                }}
                value={formikObj.values.message}
                id='message'

                placeholder='Type your message...'
                className='form-control rounded-5 w-75'
                rows={2}
              />

              <button
                type='submit'
                className="btn btn-primary rounded-5 px-4"

              >
                Send
              </button>
            </div>
          </form>

        </div>
      </div>

    </div>
  );
}
