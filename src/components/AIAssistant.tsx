import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { MessageCircle, Send, Bot, User, X } from "lucide-react";
import { Badge } from "@/components/ui/badge";

interface Message {
  id: string;
  text: string;
  sender: "user" | "ai";
  timestamp: Date;
}

const AIAssistant = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "1",
      text: "Hello! I'm your LexConnect AI assistant. I can help you navigate the platform, find the right lawyer for your case, understand legal procedures, and answer questions about our services. How can I assist you today?",
      sender: "ai",
      timestamp: new Date(),
    },
  ]);
  const [inputMessage, setInputMessage] = useState("");

  const quickSuggestions = [
    "How do I find a lawyer for my case?",
    "What documents do I need to submit?",
    "How much does it cost to file a case?",
    "How does the payment process work?",
    "What are the different types of legal cases?",
  ];

  const aiResponses = {
    "lawyer": "To find the right lawyer for your case, use our search feature on the dashboard. You can filter by practice area, location (Lagos, Abuja, Port Harcourt, etc.), experience level, and ratings. All our lawyers are verified with background checks.",
    "documents": "Typically, you'll need: 1) Valid ID, 2) Case description and evidence, 3) Relevant contracts or agreements, 4) Previous correspondence, 5) Photos/videos if applicable. Upload them securely through our case submission form.",
    "cost": "Case submission requires an upfront payment of ₦15,000 - ₦20,000 to prevent fraudulent cases. This covers initial case review and platform fees. Additional lawyer fees are discussed directly with your assigned attorney.",
    "payment": "We accept bank transfers, card payments, and mobile money. The upfront fee is required before case submission. All payments are secure and processed through encrypted channels.",
    "cases": "We handle various legal matters including: Contract Disputes, Family Law, Property Disputes, Criminal Defense, Corporate Law, Employment Issues, and more. Each category has specialized lawyers.",
    "default": "I can help you with finding lawyers, understanding our services, payment information, case submission process, and general legal guidance. Could you please be more specific about what you'd like to know?"
  };

  const handleSendMessage = () => {
    if (!inputMessage.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      text: inputMessage,
      sender: "user",
      timestamp: new Date(),
    };

    setMessages(prev => [...prev, userMessage]);

    // Generate AI response
    setTimeout(() => {
      let response = aiResponses.default;
      
      if (inputMessage.toLowerCase().includes("lawyer") || inputMessage.toLowerCase().includes("find")) {
        response = aiResponses.lawyer;
      } else if (inputMessage.toLowerCase().includes("document") || inputMessage.toLowerCase().includes("file")) {
        response = aiResponses.documents;
      } else if (inputMessage.toLowerCase().includes("cost") || inputMessage.toLowerCase().includes("price") || inputMessage.toLowerCase().includes("fee")) {
        response = aiResponses.cost;
      } else if (inputMessage.toLowerCase().includes("payment") || inputMessage.toLowerCase().includes("pay")) {
        response = aiResponses.payment;
      } else if (inputMessage.toLowerCase().includes("case") || inputMessage.toLowerCase().includes("legal")) {
        response = aiResponses.cases;
      }

      const aiMessage: Message = {
        id: (Date.now() + 1).toString(),
        text: response,
        sender: "ai",
        timestamp: new Date(),
      };

      setMessages(prev => [...prev, aiMessage]);
    }, 1000);

    setInputMessage("");
  };

  const handleSuggestionClick = (suggestion: string) => {
    setInputMessage(suggestion);
  };

  return (
    <>
      {/* Floating AI Assistant Button */}
      <Dialog open={isOpen} onOpenChange={setIsOpen}>
        <DialogTrigger asChild>
          <Button
            className="fixed bottom-6 right-6 h-14 w-14 rounded-full shadow-lg z-50"
            size="icon"
          >
            <MessageCircle className="h-6 w-6" />
          </Button>
        </DialogTrigger>
        <DialogContent className="sm:max-w-[500px] h-[600px] flex flex-col p-0">
          <DialogHeader className="px-6 py-4 border-b">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Bot className="h-8 w-8 text-primary" />
                <div>
                  <DialogTitle>LexConnect AI Assistant</DialogTitle>
                  <DialogDescription>
                    Get help navigating the platform
                  </DialogDescription>
                </div>
              </div>
              <Badge variant="secondary" className="bg-green-100 text-green-800">
                Online
              </Badge>
            </div>
          </DialogHeader>

          <div className="flex-1 flex flex-col">
            {/* Quick Suggestions */}
            <div className="px-6 py-3 border-b bg-muted/30">
              <p className="text-sm font-medium mb-2">Quick Help:</p>
              <div className="flex flex-wrap gap-2">
                {quickSuggestions.slice(0, 3).map((suggestion, index) => (
                  <Button
                    key={index}
                    variant="outline"
                    size="sm"
                    className="text-xs"
                    onClick={() => handleSuggestionClick(suggestion)}
                  >
                    {suggestion}
                  </Button>
                ))}
              </div>
            </div>

            {/* Messages */}
            <ScrollArea className="flex-1 px-6 py-4">
              <div className="space-y-4">
                {messages.map((message) => (
                  <div
                    key={message.id}
                    className={`flex gap-3 ${
                      message.sender === "user" ? "justify-end" : "justify-start"
                    }`}
                  >
                    {message.sender === "ai" && (
                      <Bot className="h-8 w-8 text-primary mt-1 flex-shrink-0" />
                    )}
                    <div
                      className={`max-w-[80%] rounded-lg px-4 py-2 ${
                        message.sender === "user"
                          ? "bg-primary text-primary-foreground"
                          : "bg-muted"
                      }`}
                    >
                      <p className="text-sm">{message.text}</p>
                      <p className="text-xs opacity-70 mt-1">
                        {message.timestamp.toLocaleTimeString([], {
                          hour: "2-digit",
                          minute: "2-digit",
                        })}
                      </p>
                    </div>
                    {message.sender === "user" && (
                      <User className="h-8 w-8 text-muted-foreground mt-1 flex-shrink-0" />
                    )}
                  </div>
                ))}
              </div>
            </ScrollArea>

            {/* Input */}
            <div className="px-6 py-4 border-t">
              <div className="flex gap-2">
                <Input
                  value={inputMessage}
                  onChange={(e) => setInputMessage(e.target.value)}
                  placeholder="Ask me anything about LexConnect..."
                  onKeyPress={(e) => e.key === "Enter" && handleSendMessage()}
                  className="flex-1"
                />
                <Button onClick={handleSendMessage} size="icon">
                  <Send className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
};

export default AIAssistant;