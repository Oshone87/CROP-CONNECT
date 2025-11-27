"use client";

import { useState } from "react";
import { useStore } from "@/store/useStore";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Send } from "lucide-react";

// Dummy conversation data
const CONVERSATIONS = [
  {
    id: "1",
    farmerId: "u1",
    farmerName: "John Doe",
    farmerAvatar: "https://i.pravatar.cc/150?u=u1",
    lastMessage: "The tomatoes will be ready for pickup tomorrow!",
    timestamp: "2 hours ago",
    unread: 2,
  },
  {
    id: "2",
    farmerId: "u3",
    farmerName: "Sarah Green",
    farmerAvatar: "https://i.pravatar.cc/150?u=u3",
    lastMessage: "Thank you for your order!",
    timestamp: "1 day ago",
    unread: 0,
  },
];

const MESSAGES = {
  "1": [
    {
      id: "1",
      senderId: "u2",
      text: "Hi! Are the organic tomatoes still available?",
      timestamp: "10:30 AM",
      isMine: true,
    },
    {
      id: "2",
      senderId: "u1",
      text: "Yes! We have plenty in stock. How many pounds would you like?",
      timestamp: "10:32 AM",
      isMine: false,
    },
    {
      id: "3",
      senderId: "u2",
      text: "I'd like 5 pounds please. When can I pick them up?",
      timestamp: "10:35 AM",
      isMine: true,
    },
    {
      id: "4",
      senderId: "u1",
      text: "The tomatoes will be ready for pickup tomorrow!",
      timestamp: "10:40 AM",
      isMine: false,
    },
  ],
  "2": [
    {
      id: "1",
      senderId: "u2",
      text: "Just placed an order for carrots!",
      timestamp: "Yesterday",
      isMine: true,
    },
    {
      id: "2",
      senderId: "u3",
      text: "Thank you for your order!",
      timestamp: "Yesterday",
      isMine: false,
    },
  ],
};

export default function BuyerMessagesPage() {
  const currentUser = useStore((state) => state.currentUser);
  const [selectedConversation, setSelectedConversation] = useState(CONVERSATIONS[0].id);
  const [newMessage, setNewMessage] = useState("");

  const currentMessages = MESSAGES[selectedConversation as keyof typeof MESSAGES] || [];
  const currentConversation = CONVERSATIONS.find((c) => c.id === selectedConversation);

  const handleSendMessage = () => {
    if (!newMessage.trim()) return;
    // In a real app, this would send the message
    setNewMessage("");
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Messages</h1>
        <p className="text-muted-foreground">Chat with farmers about your orders</p>
      </div>

      <div className="grid md:grid-cols-3 gap-6 h-[600px]">
        {/* Conversations List */}
        <Card className="md:col-span-1">
          <CardHeader>
            <CardTitle>Conversations</CardTitle>
          </CardHeader>
          <CardContent className="p-0">
            <ScrollArea className="h-[500px]">
              {CONVERSATIONS.map((conversation) => (
                <div
                  key={conversation.id}
                  className={`p-4 cursor-pointer hover:bg-muted/50 transition-colors border-b ${
                    selectedConversation === conversation.id ? "bg-muted" : ""
                  }`}
                  onClick={() => setSelectedConversation(conversation.id)}
                >
                  <div className="flex gap-3">
                    <Avatar>
                      <AvatarImage src={conversation.farmerAvatar} />
                      <AvatarFallback>{conversation.farmerName.charAt(0)}</AvatarFallback>
                    </Avatar>
                    <div className="flex-1 min-w-0">
                      <div className="flex justify-between items-start">
                        <p className="font-semibold truncate">{conversation.farmerName}</p>
                        <span className="text-xs text-muted-foreground">{conversation.timestamp}</span>
                      </div>
                      <p className="text-sm text-muted-foreground truncate">{conversation.lastMessage}</p>
                      {conversation.unread > 0 && (
                        <span className="inline-block mt-1 px-2 py-0.5 text-xs bg-green-600 text-white rounded-full">
                          {conversation.unread} new
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </ScrollArea>
          </CardContent>
        </Card>

        {/* Chat Area */}
        <Card className="md:col-span-2 flex flex-col">
          <CardHeader className="border-b">
            <div className="flex items-center gap-3">
              <Avatar>
                <AvatarImage src={currentConversation?.farmerAvatar} />
                <AvatarFallback>{currentConversation?.farmerName.charAt(0)}</AvatarFallback>
              </Avatar>
              <div>
                <CardTitle className="text-lg">{currentConversation?.farmerName}</CardTitle>
                <p className="text-sm text-muted-foreground">Green Valley Farms</p>
              </div>
            </div>
          </CardHeader>
          <CardContent className="flex-1 p-0">
            <ScrollArea className="h-[400px] p-4">
              <div className="space-y-4">
                {currentMessages.map((message) => (
                  <div
                    key={message.id}
                    className={`flex ${message.isMine ? "justify-end" : "justify-start"}`}
                  >
                    <div
                      className={`max-w-[70%] rounded-lg p-3 ${
                        message.isMine
                          ? "bg-green-600 text-white"
                          : "bg-muted"
                      }`}
                    >
                      <p className="text-sm">{message.text}</p>
                      <p className={`text-xs mt-1 ${message.isMine ? "text-green-100" : "text-muted-foreground"}`}>
                        {message.timestamp}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </ScrollArea>
          </CardContent>
          <div className="p-4 border-t">
            <div className="flex gap-2">
              <Input
                placeholder="Type a message..."
                value={newMessage}
                onChange={(e) => setNewMessage(e.target.value)}
                onKeyPress={(e) => e.key === "Enter" && handleSendMessage()}
              />
              <Button onClick={handleSendMessage}>
                <Send className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}
