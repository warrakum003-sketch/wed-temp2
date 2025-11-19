import React, { useState, useEffect, useRef } from 'react';
import { Card, CardContent } from '../ui/card';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Textarea } from '../ui/textarea';
import { Send } from 'lucide-react';
import { toast } from '../../hooks/use-toast';

const WishesSection = ({ guestName }) => {
  const [wishes, setWishes] = useState([]);
  const [name, setName] = useState('');
  const [message, setMessage] = useState('');
  const messagesEndRef = useRef(null);

  useEffect(() => {
    // Load wishes from localStorage
    const savedWishes = JSON.parse(localStorage.getItem('wedding_wishes') || '[]');
    setWishes(savedWishes);
    
    // Prefill name from URL parameter
    if (guestName) {
      setName(guestName);
    }
  }, [guestName]);

  useEffect(() => {
    // Auto-scroll to latest message
    scrollToBottom();
  }, [wishes]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!name.trim() || !message.trim()) {
      toast({
        title: "Missing information",
        description: "Please enter your name and message",
        variant: "destructive"
      });
      return;
    }

    const newWish = {
      id: Date.now(),
      name: name.trim(),
      message: message.trim(),
      timestamp: new Date().toISOString()
    };

    const updatedWishes = [...wishes, newWish];
    setWishes(updatedWishes);
    localStorage.setItem('wedding_wishes', JSON.stringify(updatedWishes));
    
    setMessage('');
    toast({
      title: "Message sent!",
      description: "Thank you for your warm wishes!"
    });
  };

  const formatTime = (timestamp) => {
    const date = new Date(timestamp);
    const now = new Date();
    const diffInSeconds = Math.floor((now - date) / 1000);
    
    if (diffInSeconds < 60) return 'Just now';
    if (diffInSeconds < 3600) return `${Math.floor(diffInSeconds / 60)}m ago`;
    if (diffInSeconds < 86400) return `${Math.floor(diffInSeconds / 3600)}h ago`;
    return date.toLocaleDateString();
  };

  const getInitials = (name) => {
    return name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2);
  };

  return (
    <section data-section="wishes" className="min-h-screen py-20 px-6 bg-white">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-16 animate-fade-in">
          <div className="w-24 h-0.5 bg-[#A8B89F] mx-auto mb-6"></div>
          <h2 className="font-serif text-5xl md:text-6xl text-[#5A6F5C] mb-4" style={{ fontFamily: 'Cormorant Garamond, serif' }}>
            Guest Wishes
          </h2>
          <p className="text-[#9AA89D] text-lg">Share your love and blessings</p>
        </div>

        <Card className="border-none shadow-2xl bg-white">
          <CardContent className="p-6">
            {/* Messages Display */}
            <div className="h-96 overflow-y-auto mb-6 space-y-4 px-2" style={{ scrollBehavior: 'smooth' }}>
              {wishes.length === 0 ? (
                <div className="flex items-center justify-center h-full text-[#9AA89D]">
                  <p>Be the first to leave a message!</p>
                </div>
              ) : (
                wishes.map((wish) => (
                  <div key={wish.id} className="flex gap-3 animate-fade-in">
                    <div className="flex-shrink-0 w-10 h-10 rounded-full bg-gradient-to-br from-[#A8B89F] to-[#8F9E8A] flex items-center justify-center text-white font-medium text-sm shadow-lg">
                      {getInitials(wish.name)}
                    </div>
                    <div className="flex-1">
                      <div className="bg-[#F5F1E8] rounded-2xl rounded-tl-none p-4 shadow-sm hover:shadow-md transition-shadow duration-300">
                        <p className="font-medium text-[#5A6F5C] mb-1">{wish.name}</p>
                        <p className="text-[#7A8B7E] leading-relaxed">{wish.message}</p>
                      </div>
                      <p className="text-xs text-[#9AA89D] mt-1 ml-2">{formatTime(wish.timestamp)}</p>
                    </div>
                  </div>
                ))
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Message Form */}
            <form onSubmit={handleSubmit} className="space-y-4">
              <Input
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Your name"
                className="border-[#A8B89F]/30 focus:border-[#A8B89F] transition-colors duration-300"
                required
              />
              <div className="flex gap-2">
                <Textarea
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Write your wishes..."
                  rows={2}
                  className="flex-1 border-[#A8B89F]/30 focus:border-[#A8B89F] transition-colors duration-300 resize-none"
                  required
                />
                <Button
                  type="submit"
                  className="bg-[#A8B89F] hover:bg-[#8F9E8A] text-white px-6 rounded-full transition-all duration-300 hover:shadow-lg"
                >
                  <Send className="w-5 h-5" />
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      </div>
    </section>
  );
};

export default WishesSection;
