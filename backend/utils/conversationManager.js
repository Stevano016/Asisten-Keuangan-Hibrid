// Conversation manager for WhatsApp bot
// Handles multi-turn conversations and context

class ConversationManager {
  constructor() {
    // Store conversation contexts by phone number
    this.conversations = new Map();
    // Default timeout for conversation context (30 minutes)
    this.timeout = 30 * 60 * 1000;
  }

  // Get or create conversation context for a phone number
  getConversation(phoneNumber) {
    if (!this.conversations.has(phoneNumber)) {
      this.conversations.set(phoneNumber, {
        lastInteraction: Date.now(),
        context: null,
        history: []
      });
    }
    
    const conversation = this.conversations.get(phoneNumber);
    
    // Check if conversation has expired
    if (Date.now() - conversation.lastInteraction > this.timeout) {
      this.clearConversation(phoneNumber);
      return this.getConversation(phoneNumber);
    }
    
    // Update last interaction time
    conversation.lastInteraction = Date.now();
    return conversation;
  }

  // Set context for a conversation
  setContext(phoneNumber, context) {
    const conversation = this.getConversation(phoneNumber);
    conversation.context = context;
    conversation.lastInteraction = Date.now();
  }

  // Add message to conversation history
  addMessageToHistory(phoneNumber, message, isBot = false) {
    const conversation = this.getConversation(phoneNumber);
    
    // Limit history to last 10 messages to prevent memory issues
    if (conversation.history.length >= 10) {
      conversation.history.shift(); // Remove oldest message
    }
    
    conversation.history.push({
      message: message,
      isBot: isBot,
      timestamp: Date.now()
    });
    
    conversation.lastInteraction = Date.now();
  }

  // Get recent conversation history
  getRecentHistory(phoneNumber, count = 5) {
    const conversation = this.getConversation(phoneNumber);
    return conversation.history.slice(-count);
  }

  // Clear conversation context for a phone number
  clearConversation(phoneNumber) {
    this.conversations.delete(phoneNumber);
  }

  // Get context for a phone number
  getContext(phoneNumber) {
    const conversation = this.getConversation(phoneNumber);
    return conversation.context;
  }

  // Clean up expired conversations periodically
  cleanup() {
    const now = Date.now();
    for (const [phoneNumber, conversation] of this.conversations) {
      if (now - conversation.lastInteraction > this.timeout) {
        this.conversations.delete(phoneNumber);
      }
    }
  }
}

// Initialize singleton instance
const conversationManager = new ConversationManager();

// Run cleanup every 10 minutes
setInterval(() => {
  conversationManager.cleanup();
}, 10 * 60 * 1000);

module.exports = conversationManager;