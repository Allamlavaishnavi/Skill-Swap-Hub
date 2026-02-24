import { useState } from "react";
import { Bot, X, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { motion, AnimatePresence } from "framer-motion";

const aiResponses: Record<string, string> = {
  default: "That's a great question! Based on current trends, I'd suggest exploring skills like UI/UX Design, Data Visualization, or Creative Writing. These pair well with many technical skills!",
  learn: "I'd recommend learning something that complements your existing skills. If you're a developer, try design. If you're a designer, try basic coding. Cross-disciplinary skills are gold! ✨",
  popular: "Right now, the most popular swaps on SkillSwap are: React ↔ Graphic Design, Photography ↔ Video Editing, and Content Writing ↔ SEO. Want me to find a match for you?",
  match: "I can see you'd be a great match for someone looking to learn your skills! Try creating a swap request — I bet you'll get responses within a day. 🎯",
};

const getResponse = (input: string): string => {
  const lower = input.toLowerCase();
  if (lower.includes("learn")) return aiResponses.learn;
  if (lower.includes("popular") || lower.includes("trending")) return aiResponses.popular;
  if (lower.includes("match") || lower.includes("find")) return aiResponses.match;
  return aiResponses.default;
};

interface Message {
  text: string;
  isUser: boolean;
}

const SkillMentorPanel = () => {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    { text: "Hi 👋 I'm SkillMentor! I help you find the perfect skill swap. Ask me anything!", isUser: false },
  ]);
  const [input, setInput] = useState("");

  const send = () => {
    if (!input.trim()) return;
    const userMsg = input.trim();
    setMessages((prev) => [...prev, { text: userMsg, isUser: true }]);
    setInput("");
    setTimeout(() => {
      setMessages((prev) => [...prev, { text: getResponse(userMsg), isUser: false }]);
    }, 800);
  };

  return (
    <>
      {/* Floating button */}
      <motion.button
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setOpen(true)}
        className="fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full bg-secondary text-secondary-foreground shadow-lg flex items-center justify-center"
      >
        <Bot className="w-6 h-6" />
      </motion.button>

      {/* Panel */}
      <AnimatePresence>
        {open && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 bg-foreground/20"
              onClick={() => setOpen(false)}
            />
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              className="fixed right-0 top-0 bottom-0 z-50 w-full max-w-md bg-card border-l border-border shadow-2xl flex flex-col"
            >
              {/* Header */}
              <div className="flex items-center justify-between p-4 border-b border-border">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-full bg-secondary flex items-center justify-center">
                    <Bot className="w-4 h-4 text-secondary-foreground" />
                  </div>
                  <div>
                    <p className="font-heading font-semibold text-sm">SkillMentor</p>
                    <p className="text-xs text-muted-foreground">AI Assistant</p>
                  </div>
                </div>
                <button onClick={() => setOpen(false)} className="p-1">
                  <X className="w-5 h-5 text-muted-foreground" />
                </button>
              </div>

              {/* Messages */}
              <div className="flex-1 overflow-y-auto p-4 space-y-3">
                {messages.map((msg, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className={`flex ${msg.isUser ? "justify-end" : "justify-start"}`}
                  >
                    <div
                      className={`max-w-[80%] rounded-2xl px-4 py-2.5 text-sm ${
                        msg.isUser
                          ? "bg-primary text-primary-foreground"
                          : "bg-muted text-foreground"
                      }`}
                    >
                      {msg.text}
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* Input */}
              <div className="p-4 border-t border-border flex gap-2">
                <Input
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Ask me about skills..."
                  className="rounded-2xl"
                  onKeyDown={(e) => e.key === "Enter" && send()}
                />
                <Button size="icon" className="rounded-2xl shrink-0" onClick={send}>
                  <Send className="w-4 h-4" />
                </Button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
};

export default SkillMentorPanel;
