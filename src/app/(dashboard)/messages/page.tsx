"use client";

import { useStore } from "@/store/useStore";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Send } from "lucide-react";
import { useState } from "react";

export default function MessagesPage() {
  const messages = useStore((state) => state.messages);
  const sendMessage = useStore((state) => state.sendMessage);
  const currentUser = useStore((state) => state.currentUser);
  const [newMessage, setNewMessage] = useState("");

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newMessage.trim() || !currentUser) return;

    sendMessage({
      id: Math.random().toString(),
      senderId: currentUser.id,
      receiverId: 'u2', // Mock receiver
      content: newMessage,
      timestamp: new Date().toISOString(),
      read: false,
    });
    setNewMessage("");
  };

  return (
    <div className="flex h-[calc(100vh-8rem)] gap-4">
      <Card className="w-1/3 hidden md:flex flex-col">
        <CardHeader className="border-b p-4">
            <CardTitle>Messages</CardTitle>
        </CardHeader>
        <ScrollArea className="flex-1">
            <div className="flex flex-col gap-2 p-4">
                <div className="flex items-center gap-4 p-3 rounded-lg bg-muted cursor-pointer">
                    <Avatar>
                        <AvatarImage src="https://i.pravatar.cc/150?u=u2" />
                        <AvatarFallback>AS</AvatarFallback>
                    </Avatar>
                    <div className="flex-1 overflow-hidden">
                        <div className="font-medium">Alice Smith</div>
                        <div className="text-xs text-muted-foreground truncate">
                            Yes Alice, we have plenty left...
                        </div>
                    </div>
                </div>
                {/* More mock contacts */}
                <div className="flex items-center gap-4 p-3 rounded-lg hover:bg-muted cursor-pointer">
                    <Avatar>
                        <AvatarFallback>JD</AvatarFallback>
                    </Avatar>
                    <div className="flex-1 overflow-hidden">
                        <div className="font-medium">John Deere</div>
                        <div className="text-xs text-muted-foreground truncate">
                            Is the tractor available?
                        </div>
                    </div>
                </div>
            </div>
        </ScrollArea>
      </Card>

      <Card className="flex-1 flex flex-col">
        <CardHeader className="border-b p-4 flex flex-row items-center gap-4">
            <Avatar>
                <AvatarImage src="https://i.pravatar.cc/150?u=u2" />
                <AvatarFallback>AS</AvatarFallback>
            </Avatar>
            <div>
                <div className="font-medium">Alice Smith</div>
                <div className="text-xs text-muted-foreground">Online</div>
            </div>
        </CardHeader>
        <ScrollArea className="flex-1 p-4">
            <div className="space-y-4">
                {messages.map((msg) => {
                    const isMe = msg.senderId === currentUser?.id;
                    return (
                        <div
                            key={msg.id}
                            className={`flex ${isMe ? "justify-end" : "justify-start"}`}
                        >
                            <div
                                className={`rounded-lg px-4 py-2 max-w-[80%] ${
                                    isMe
                                        ? "bg-primary text-primary-foreground"
                                        : "bg-muted"
                                }`}
                            >
                                {msg.content}
                            </div>
                        </div>
                    );
                })}
            </div>
        </ScrollArea>
        <div className="p-4 border-t">
            <form onSubmit={handleSend} className="flex gap-2">
                <Input 
                    placeholder="Type a message..." 
                    value={newMessage}
                    onChange={(e) => setNewMessage(e.target.value)}
                />
                <Button type="submit" size="icon">
                    <Send className="h-4 w-4" />
                </Button>
            </form>
        </div>
      </Card>
    </div>
  );
}
