// AI utility functions for the chatbot
export const processUserMessage = (message) => {
  // This would typically connect to an AI service
  // For now, it's a simple keyword-based response system
  
  const lowerMessage = message.toLowerCase()
  
  if (lowerMessage.includes('hello') || lowerMessage.includes('hi')) {
    return "Hello! How can I help you with your flight booking today?"
  }
  
  if (lowerMessage.includes('flight') || lowerMessage.includes('book')) {
    return "I'd be happy to help you book a flight. Could you tell me your departure city and destination?"
  }
  
  if (lowerMessage.includes('price') || lowerMessage.includes('cost')) {
    return "Flight prices vary based on destination, date, and availability. Would you like me to help you search for specific flights?"
  }
  
  if (lowerMessage.includes('cancel') || lowerMessage.includes('refund')) {
    return "For cancellations and refunds, please visit the 'My Bookings' section or contact our customer support."
  }
  
  return "I'm here to assist you with flight bookings. You can ask me about flights, prices, baggage policies, or cancellations."
}

export const extractFlightPreferences = (message) => {
  // Extract potential flight preferences from user message
  const preferences = {
    destination: null,
    date: null,
    passengers: 1
  }
  
  // Simple extraction logic - in production, use NLP
  const cityMatch = message.match(/(?:to|from)\s+([A-Za-z\s]+)/i)
  if (cityMatch) {
    preferences.destination = cityMatch[1].trim()
  }
  
  const dateMatch = message.match(/\d{1,2}\/\d{1,2}\/\d{4}|\d{4}-\d{2}-\d{2}/)
  if (dateMatch) {
    preferences.date = dateMatch[0]
  }
  
  const passengerMatch = message.match(/(\d+)\s*(?:passenger|people|person)/i)
  if (passengerMatch) {
    preferences.passengers = parseInt(passengerMatch[1])
  }
  
  return preferences
}