import React, { useState, useRef, useEffect } from 'react';
import { MessageCircle, X, Send, Bot, User } from 'lucide-react';
import { Button } from '../ui/button';
import { Input } from '../ui/input';

const quickReplies = [
  'Gold prices today',
  'How to buy gold?',
  'Silver products',
  'Store location',
];

const Chatbot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    {
      id: 1,
      type: 'bot',
      text: 'Welcome to Tora Bullion! How can I help you today?',
      timestamp: new Date(),
    },
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const getBotResponse = (userMessage) => {
    const lowerMessage = userMessage.toLowerCase();
    
    if (lowerMessage.includes('gold price') || lowerMessage.includes('gold prices')) {
      return 'Current gold price is $2,683.45 per ounce. For live rates and specific products, please visit our products page or contact us directly.';
    }
    if (lowerMessage.includes('silver price') || lowerMessage.includes('silver prices')) {
      return 'Current silver price is $31.25 per ounce. We offer various silver bars and coins. Would you like to explore our silver collection?';
    }
    if (lowerMessage.includes('buy gold') || lowerMessage.includes('how to buy')) {
      return 'Buying gold with Tora is easy! You can visit our store at Dubai Gold Souk, Deira, or browse our products online and contact us for purchase. We offer gold bars, coins, and more.';
    }
    if (lowerMessage.includes('location') || lowerMessage.includes('address') || lowerMessage.includes('store')) {
      return 'Visit us at Dubai Gold Souk, Deira, Dubai, UAE. We are open daily from 9 AM to 10 PM. Contact us at +971 4 226 4000.';
    }
    if (lowerMessage.includes('silver')) {
      return 'We offer premium silver products including silver bars (10gm to 1kg) and silver coins. Our silver products meet international purity standards of 999 or higher.';
    }
    if (lowerMessage.includes('pamp') || lowerMessage.includes('bar')) {
      return 'We stock PAMP Suisse gold bars, one of the world\'s most trusted refiners. Available in various sizes from 1 tola to 1kg. All bars come with assay certificates.';
    }
    if (lowerMessage.includes('coin')) {
      return 'Our gold coin collection includes various weights from 1gm to 1oz, with purity levels of 916 and 9999. Popular options include Maple Leaf and custom minted coins.';
    }
    if (lowerMessage.includes('hello') || lowerMessage.includes('hi') || lowerMessage.includes('hey')) {
      return 'Hello! Welcome to Tora Bullion. How may I assist you with your gold and silver investment needs today?';
    }
    if (lowerMessage.includes('thank')) {
      return 'You\'re welcome! If you have any more questions about gold or silver investment, feel free to ask. Have a golden day!';
    }
    
    return 'Thank you for your message. For specific inquiries about our gold and silver products, please contact us at +971 4 226 4000 or visit our store at Dubai Gold Souk. Is there anything specific you\'d like to know about our products?';
  };

  const handleSend = () => {
    if (!inputValue.trim()) return;

    const userMessage = {
      id: Date.now(),
      type: 'user',
      text: inputValue,
      timestamp: new Date(),
    };

    setMessages(prev => [...prev, userMessage]);
    setInputValue('');
    setIsTyping(true);

    // Simulate bot response delay
    setTimeout(() => {
      const botResponse = {
        id: Date.now() + 1,
        type: 'bot',
        text: getBotResponse(inputValue),
        timestamp: new Date(),
      };
      setMessages(prev => [...prev, botResponse]);
      setIsTyping(false);
    }, 1000);
  };

  const handleQuickReply = (reply) => {
    setInputValue(reply);
    setTimeout(() => {
      const userMessage = {
        id: Date.now(),
        type: 'user',
        text: reply,
        timestamp: new Date(),
      };

      setMessages(prev => [...prev, userMessage]);
      setIsTyping(true);

      setTimeout(() => {
        const botResponse = {
          id: Date.now() + 1,
          type: 'bot',
          text: getBotResponse(reply),
          timestamp: new Date(),
        };
        setMessages(prev => [...prev, botResponse]);
        setIsTyping(false);
      }, 1000);

      setInputValue('');
    }, 100);
  };

  return (
    <>
      {/* Chat Button */}
      <button
        onClick={() => setIsOpen(true)}
        className={`fixed bottom-6 right-6 z-50 w-16 h-16 rounded-full bg-gradient-to-br from-amber-500 to-amber-600 text-white shadow-lg hover:shadow-xl transition-all duration-300 flex items-center justify-center hover:scale-110 ${isOpen ? 'hidden' : ''}`}
      >
        <MessageCircle className="w-7 h-7" />
      </button>

      {/* Chat Window */}
      <div
        className={`fixed bottom-6 right-6 z-50 w-[380px] max-w-[calc(100vw-48px)] bg-white rounded-2xl shadow-2xl overflow-hidden transition-all duration-300 ${
          isOpen ? 'opacity-100 scale-100' : 'opacity-0 scale-95 pointer-events-none'
        }`}
      >
        {/* Header */}
        <div className="bg-gradient-to-r from-[#2B3A5C] to-[#3d4f7a] p-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center">
              <Bot className="w-6 h-6 text-white" />
            </div>
            <div>
              <h3 className="text-white font-semibold">Tora Assistant</h3>
              <p className="text-white/70 text-xs">Online | Ready to help</p>
            </div>
          </div>
          <button
            onClick={() => setIsOpen(false)}
            className="text-white/80 hover:text-white transition-colors p-1"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Messages */}
        <div className="h-[350px] overflow-y-auto p-4 bg-gray-50">
          {messages.map((message) => (
            <div
              key={message.id}
              className={`mb-4 flex ${message.type === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              <div
                className={`max-w-[80%] p-3 rounded-2xl ${
                  message.type === 'user'
                    ? 'bg-[#2B3A5C] text-white rounded-br-md'
                    : 'bg-white text-gray-700 shadow-md rounded-bl-md'
                }`}
              >
                <p className="text-sm leading-relaxed">{message.text}</p>
                <p className={`text-[10px] mt-1 ${message.type === 'user' ? 'text-white/60' : 'text-gray-400'}`}>
                  {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </p>
              </div>
            </div>
          ))}

          {isTyping && (
            <div className="flex justify-start mb-4">
              <div className="bg-white p-3 rounded-2xl rounded-bl-md shadow-md">
                <div className="flex gap-1">
                  <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                  <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                  <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                </div>
              </div>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>

        {/* Quick Replies */}
        <div className="px-4 py-2 bg-white border-t border-gray-100">
          <div className="flex gap-2 overflow-x-auto pb-2">
            {quickReplies.map((reply, index) => (
              <button
                key={index}
                onClick={() => handleQuickReply(reply)}
                className="flex-shrink-0 px-3 py-1.5 text-xs bg-gray-100 text-gray-600 rounded-full hover:bg-[#2B3A5C] hover:text-white transition-colors"
              >
                {reply}
              </button>
            ))}
          </div>
        </div>

        {/* Input */}
        <div className="p-4 bg-white border-t border-gray-100">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSend();
            }}
            className="flex gap-2"
          >
            <Input
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              placeholder="Type your message..."
              className="flex-1 rounded-full border-gray-200 focus:border-[#2B3A5C]"
            />
            <Button
              type="submit"
              size="icon"
              className="rounded-full bg-[#2B3A5C] hover:bg-[#1e2a45] w-10 h-10 flex-shrink-0"
            >
              <Send className="w-4 h-4" />
            </Button>
          </form>
        </div>
      </div>
    </>
  );
};

export default Chatbot;
