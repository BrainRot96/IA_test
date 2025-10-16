import React, { useState, useEffect, useRef } from 'react';
import axios from 'axios';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ScrollArea } from '@/components/ui/scroll-area';
import { ResizablePanelGroup, ResizablePanel, ResizableHandle } from '@/components/ui/resizable';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { motion } from 'framer-motion';
import { Send, Loader2, MessageCircle } from 'lucide-react';
import { toast } from 'sonner';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const ChatWidget = () => {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [sessionId] = useState(() => `session-${Date.now()}`);
  const [selectedModel, setSelectedModel] = useState('gpt-4o-mini');
  const [sessionStats, setSessionStats] = useState({
    totalTokens: 0,
    totalCost: 0,
    lastTokens: 0,
    lastCost: 0
  });
  const scrollRef = useRef(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const sendMessage = async () => {
    if (!input.trim() || loading) return;

    const userMessage = {
      role: 'user',
      content: input,
      timestamp: new Date().toISOString()
    };

    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setLoading(true);

    try {
      const response = await axios.post(`${API}/chat/message`, {
        message: input,
        session_id: sessionId,
        model: selectedModel
      });

      const assistantMessage = {
        role: 'assistant',
        content: response.data.response,
        timestamp: new Date().toISOString()
      };

      setMessages(prev => [...prev, assistantMessage]);
      
      // Update session stats
      setSessionStats({
        totalTokens: sessionStats.totalTokens + response.data.total_tokens,
        totalCost: sessionStats.totalCost + response.data.cost,
        lastTokens: response.data.total_tokens,
        lastCost: response.data.cost
      });

      toast.success(`Message sent! Used ${response.data.total_tokens} tokens`);
    } catch (error) {
      console.error('Error sending message:', error);
      toast.error('Failed to send message. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  return (
    <div className="space-y-4" data-testid="chat-widget">
      {/* Model Selector */}
      <div className="flex items-center gap-3" data-testid="model-selector-row">
        <label className="text-sm font-medium">Model:</label>
        <Select value={selectedModel} onValueChange={setSelectedModel}>
          <SelectTrigger className="w-[200px]" data-testid="chat-model-select">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="gpt-4o">GPT-4o</SelectItem>
            <SelectItem value="gpt-4o-mini">GPT-4o Mini</SelectItem>
            <SelectItem value="gpt-4">GPT-4</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <ResizablePanelGroup direction="horizontal" className="min-h-[600px] rounded-lg border" data-testid="chat-split-view">
        {/* Chat Messages Panel */}
        <ResizablePanel defaultSize={65} minSize={40}>
          <div className="flex flex-col h-full" data-testid="chat-messages-panel">
            <div className="p-4 border-b bg-muted/30">
              <div className="flex items-center gap-2">
                <MessageCircle className="h-5 w-5 text-primary" />
                <h3 className="font-medium">Chat</h3>
              </div>
            </div>
            
            <ScrollArea className="flex-1 p-4" ref={scrollRef} data-testid="chat-scroll">
              {messages.length === 0 ? (
                <div className="flex items-center justify-center h-full text-muted-foreground" data-testid="chat-empty">
                  <div className="text-center space-y-2">
                    <MessageCircle className="h-12 w-12 mx-auto opacity-50" />
                    <p>Start a conversation</p>
                  </div>
                </div>
              ) : (
                <div className="space-y-4">
                  {messages.map((message, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.2 }}
                      className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}
                      data-testid={`chat-message-${index}`}
                    >
                      <div
                        className={`max-w-[80%] rounded-lg px-4 py-2 ${
                          message.role === 'user'
                            ? 'bg-primary text-primary-foreground'
                            : 'bg-secondary text-secondary-foreground'
                        }`}
                      >
                        <p className="text-sm whitespace-pre-wrap">{message.content}</p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              )}
            </ScrollArea>

            <div className="p-4 border-t" data-testid="chat-input-area">
              <div className="flex gap-2">
                <Input
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyPress={handleKeyPress}
                  placeholder="Type your message..."
                  disabled={loading}
                  data-testid="chat-input"
                  className="flex-1"
                />
                <Button
                  onClick={sendMessage}
                  disabled={loading || !input.trim()}
                  data-testid="chat-send-button"
                >
                  {loading ? (
                    <Loader2 className="h-4 w-4 animate-spin" />
                  ) : (
                    <Send className="h-4 w-4" />
                  )}
                </Button>
              </div>
            </div>
          </div>
        </ResizablePanel>

        <ResizableHandle withHandle />

        {/* Token Stats Panel */}
        <ResizablePanel defaultSize={35} minSize={25}>
          <div className="p-6 space-y-6 h-full overflow-y-auto" data-testid="token-sidebar">
            <div>
              <h3 className="font-medium text-lg mb-4">Session Stats</h3>
              
              <Card className="p-4 space-y-4">
                <div data-testid="session-total-tokens">
                  <div className="text-sm text-muted-foreground">Total Tokens</div>
                  <div className="text-3xl font-semibold mt-1">
                    {sessionStats.totalTokens.toLocaleString()}
                  </div>
                </div>

                <div data-testid="session-total-cost">
                  <div className="text-sm text-muted-foreground">Total Cost</div>
                  <div className="text-xl font-medium mt-1 text-[hsl(var(--chart-3))]">
                    ${sessionStats.totalCost.toFixed(4)}
                  </div>
                </div>

                <div className="pt-4 border-t" data-testid="last-message-stats">
                  <div className="text-sm font-medium mb-2">Last Message</div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">Tokens:</span>
                    <Badge variant="secondary">{sessionStats.lastTokens}</Badge>
                  </div>
                  <div className="flex items-center justify-between mt-2">
                    <span className="text-sm text-muted-foreground">Cost:</span>
                    <Badge variant="secondary">${sessionStats.lastCost.toFixed(4)}</Badge>
                  </div>
                </div>
              </Card>
            </div>

            <div>
              <h4 className="font-medium mb-2">Current Model</h4>
              <Badge variant="outline" className="text-sm">{selectedModel}</Badge>
            </div>
          </div>
        </ResizablePanel>
      </ResizablePanelGroup>
    </div>
  );
};

export default ChatWidget;