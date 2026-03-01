import React, { useState, useRef, useEffect } from 'react'

const AIChatbot = () => {
  const [isOpen, setIsOpen] = useState(false)
  const [messages, setMessages] = useState([
    { text: "Hello! I'm your flight assistant. How can I help you today?", sender: 'bot' }
  ])
  const [inputMessage, setInputMessage] = useState('')
  const messagesEndRef = useRef(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const handleSendMessage = (e) => {
    e.preventDefault()
    if (!inputMessage.trim()) return

    // Add user message
    setMessages([...messages, { text: inputMessage, sender: 'user' }])
    
    // Simulate bot response
    setTimeout(() => {
      const botResponse = getBotResponse(inputMessage)
      setMessages(prev => [...prev, { text: botResponse, sender: 'bot' }])
    }, 1000)

    setInputMessage('')
  }

  const getBotResponse = (message) => {
    const lowerMessage = message.toLowerCase()
    
    if (lowerMessage.includes('flight') || lowerMessage.includes('book')) {
      return "I can help you book a flight! Please visit the Flights page to search for available flights."
    } else if (lowerMessage.includes('price') || lowerMessage.includes('cost')) {
      return "Flight prices vary based on destination and time. Use our flight search to check current prices."
    } else if (lowerMessage.includes('baggage') || lowerMessage.includes('luggage')) {
      return "Most flights include 1 carry-on and 1 checked bag. Check specific airline policies for details."
    } else if (lowerMessage.includes('cancel') || lowerMessage.includes('refund')) {
      return "For cancellations and refunds, please visit your booking or contact our support team."
    } else {
      return "I'm here to help with your flight booking! You can ask me about flights, prices, baggage, or cancellations."
    }
  }

  return (
    <div className="chatbot-container">
      {!isOpen ? (
        <button className="chatbot-button" onClick={() => setIsOpen(true)}>
          💬 Chat with AI Assistant
        </button>
      ) : (
        <div className="chatbot-window">
          <div className="chatbot-header">
            <h3>AI Flight Assistant</h3>
            <button onClick={() => setIsOpen(false)}>×</button>
          </div>
          
          <div className="chatbot-messages">
            {messages.map((msg, index) => (
              <div key={index} className={`message ${msg.sender}`}>
                {msg.text}
              </div>
            ))}
            <div ref={messagesEndRef} />
          </div>
          
          <form onSubmit={handleSendMessage} className="chatbot-input">
            <input
              type="text"
              value={inputMessage}
              onChange={(e) => setInputMessage(e.target.value)}
              placeholder="Type your message..."
            />
            <button type="submit">Send</button>
          </form>
        </div>
      )}
    </div>
  )
}

export default AIChatbot