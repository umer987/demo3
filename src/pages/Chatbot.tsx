import { useState, useRef, useEffect } from "react";
import { motion } from "framer-motion";
import { Send, Mic, Download, BookmarkPlus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useToast } from "@/hooks/use-toast";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

interface Message {
  id: string;
  text: string;
  sender: "user" | "bot";
  timestamp: Date;
}

const Chatbot = () => {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "1",
      text: "Hello! I'm your AI legal assistant. How can I help you with your legal questions today?",
      sender: "bot",
      timestamp: new Date(),
    },
  ]);
  const [inputValue, setInputValue] = useState("");
  const [isRecording, setIsRecording] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const { toast } = useToast();

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = () => {
    if (!inputValue.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      text: inputValue,
      sender: "user",
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInputValue("");

    // Simulate bot response
    setTimeout(() => {
      const botMessage: Message = {
        id: (Date.now() + 1).toString(),
        text: "I understand your question. Based on Pakistan's legal framework, I can help you with that. Please note that this is AI-generated advice and you should consult with a qualified lawyer for specific legal matters.",
        sender: "bot",
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, botMessage]);
    }, 1000);
  };

  const handleVoiceInput = () => {
    setIsRecording(!isRecording);
    toast({
      title: isRecording ? "Voice recording stopped" : "Voice recording started",
      description: isRecording
        ? "Processing your voice input..."
        : "Speak now to ask your legal question",
    });
  };

  const handleSaveChat = () => {
    toast({
      title: "Chat Saved",
      description: "This conversation has been saved to your dashboard.",
    });
  };

  const handleDownload = () => {
    const chatText = messages
      .map((msg) => `${msg.sender.toUpperCase()}: ${msg.text}`)
      .join("\n\n");
    const blob = new Blob([chatText], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `legal-chat-${Date.now()}.txt`;
    a.click();
    toast({
      title: "Chat Downloaded",
      description: "Your conversation has been downloaded as a text file.",
    });
  };

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Navbar />

      <div className="flex-1 container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-4xl mx-auto"
        >
          {/* Header */}
          <div className="mb-6 flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold">AI Legal Assistant</h1>
              <p className="text-muted-foreground mt-1">
                Ask any legal question in English or Urdu
              </p>
            </div>
            <div className="flex gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={handleSaveChat}
                className="flex items-center gap-2"
              >
                <BookmarkPlus className="h-4 w-4" />
                Save
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={handleDownload}
                className="flex items-center gap-2"
              >
                <Download className="h-4 w-4" />
                Download
              </Button>
            </div>
          </div>

          {/* Chat Container */}
          <div className="bg-card rounded-2xl shadow-sm border border-border overflow-hidden">
            {/* Messages */}
            <div className="h-[600px] overflow-y-auto p-6 space-y-4">
              {messages.map((message) => (
                <motion.div
                  key={message.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`flex ${message.sender === "user" ? "justify-end" : "justify-start"}`}
                >
                  <div
                    className={`max-w-[80%] rounded-2xl px-6 py-4 ${
                      message.sender === "user"
                        ? "bg-primary text-primary-foreground"
                        : "bg-muted text-foreground"
                    }`}
                  >
                    <p className="text-sm leading-relaxed">{message.text}</p>
                    <span className="text-xs opacity-70 mt-2 block">
                      {message.timestamp.toLocaleTimeString([], {
                        hour: "2-digit",
                        minute: "2-digit",
                      })}
                    </span>
                  </div>
                </motion.div>
              ))}
              <div ref={messagesEndRef} />
            </div>

            {/* Input Area */}
            <div className="border-t border-border p-4 bg-muted/30">
              <div className="flex gap-2">
                <Button
                  variant="outline"
                  size="icon"
                  onClick={handleVoiceInput}
                  className={`rounded-xl ${
                    isRecording ? "bg-destructive text-destructive-foreground" : ""
                  }`}
                >
                  <Mic className="h-5 w-5" />
                </Button>
                <Input
                  placeholder="Type your legal question here..."
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  onKeyPress={(e) => e.key === "Enter" && handleSend()}
                  className="input-clean flex-1"
                />
                <Button onClick={handleSend} className="btn-primary rounded-xl px-6">
                  <Send className="h-5 w-5" />
                </Button>
              </div>
              <p className="text-xs text-muted-foreground mt-3 text-center">
                AI-generated advice. Always consult a qualified lawyer for legal matters.
              </p>
            </div>
          </div>

          {/* Suggested Actions */}
          <div className="mt-6 grid grid-cols-2 md:grid-cols-4 gap-3">
            {["Property Law", "Family Law", "Criminal Law", "Business Law"].map((topic) => (
              <Button
                key={topic}
                variant="outline"
                className="rounded-xl"
                onClick={() => setInputValue(`Tell me about ${topic} in Pakistan`)}
              >
                {topic}
              </Button>
            ))}
          </div>
        </motion.div>
      </div>

      <Footer />
    </div>
  );
};

export default Chatbot;
