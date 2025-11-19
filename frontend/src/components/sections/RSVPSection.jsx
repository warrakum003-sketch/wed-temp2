import React, { useState, useEffect } from 'react';
import { Card, CardContent } from '../ui/card';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Textarea } from '../ui/textarea';
import { Label } from '../ui/label';
import { RadioGroup, RadioGroupItem } from '../ui/radio-group';
import { CheckCircle2 } from 'lucide-react';
import { toast } from '../../hooks/use-toast';

const RSVPSection = ({ guestName }) => {
  const [formData, setFormData] = useState({
    name: '',
    attendance: 'yes',
    message: ''
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  useEffect(() => {
    if (guestName) {
      setFormData(prev => ({ ...prev, name: guestName }));
    }
    
    // Check if already submitted
    const rsvps = JSON.parse(localStorage.getItem('wedding_rsvps') || '[]');
    const existing = rsvps.find(r => r.name.toLowerCase() === (guestName || '').toLowerCase());
    if (existing) {
      setIsSubmitted(true);
      setFormData(existing);
    }
  }, [guestName]);

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!formData.name.trim()) {
      toast({
        title: "Name required",
        description: "Please enter your name",
        variant: "destructive"
      });
      return;
    }

    // Save to localStorage
    const rsvps = JSON.parse(localStorage.getItem('wedding_rsvps') || '[]');
    const newRSVP = {
      ...formData,
      timestamp: new Date().toISOString()
    };
    
    // Remove existing RSVP from same person
    const filteredRSVPs = rsvps.filter(r => r.name.toLowerCase() !== formData.name.toLowerCase());
    filteredRSVPs.push(newRSVP);
    
    localStorage.setItem('wedding_rsvps', JSON.stringify(filteredRSVPs));
    
    setIsSubmitted(true);
    toast({
      title: "RSVP Submitted!",
      description: "Thank you for your response. We can't wait to celebrate with you!"
    });
  };

  return (
    <section data-section="rsvp" className="min-h-screen py-20 px-6 bg-gradient-to-br from-[#E8EDE5] to-[#F5F1E8]">
      <div className="max-w-2xl mx-auto">
        <div className="text-center mb-16 animate-fade-in">
          <div className="w-24 h-0.5 bg-[#A8B89F] mx-auto mb-6"></div>
          <h2 className="font-serif text-5xl md:text-6xl text-[#5A6F5C] mb-4" style={{ fontFamily: 'Cormorant Garamond, serif' }}>
            RSVP
          </h2>
          <p className="text-[#9AA89D] text-lg">Please let us know if you can join us</p>
        </div>

        <Card className="border-none shadow-2xl bg-white/90 backdrop-blur-sm">
          <CardContent className="p-8 md:p-12">
            {isSubmitted ? (
              <div className="text-center py-12 animate-fade-in">
                <CheckCircle2 className="w-20 h-20 text-[#A8B89F] mx-auto mb-6" />
                <h3 className="font-serif text-3xl text-[#5A6F5C] mb-4" style={{ fontFamily: 'Cormorant Garamond, serif' }}>
                  Thank You!
                </h3>
                <p className="text-[#7A8B7E] mb-6">
                  Your RSVP has been received. We look forward to celebrating with you!
                </p>
                <Button
                  onClick={() => setIsSubmitted(false)}
                  variant="outline"
                  className="border-[#A8B89F] text-[#5A6F5C] hover:bg-[#A8B89F] hover:text-white transition-colors duration-300"
                >
                  Update RSVP
                </Button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-8">
                <div className="space-y-2">
                  <Label htmlFor="name" className="text-[#5A6F5C] font-medium">Your Name *</Label>
                  <Input
                    id="name"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="Enter your full name"
                    className="border-[#A8B89F]/30 focus:border-[#A8B89F] transition-colors duration-300"
                    required
                  />
                </div>

                <div className="space-y-3">
                  <Label className="text-[#5A6F5C] font-medium">Will you attend? *</Label>
                  <RadioGroup
                    value={formData.attendance}
                    onValueChange={(value) => setFormData({ ...formData, attendance: value })}
                    className="space-y-3"
                  >
                    <div className="flex items-center space-x-3 p-4 rounded-lg border border-[#A8B89F]/20 hover:border-[#A8B89F] transition-colors duration-300 cursor-pointer">
                      <RadioGroupItem value="yes" id="yes" className="border-[#A8B89F] text-[#A8B89F]" />
                      <Label htmlFor="yes" className="text-[#5A6F5C] cursor-pointer flex-1">Yes, I'll be there!</Label>
                    </div>
                    <div className="flex items-center space-x-3 p-4 rounded-lg border border-[#A8B89F]/20 hover:border-[#A8B89F] transition-colors duration-300 cursor-pointer">
                      <RadioGroupItem value="no" id="no" className="border-[#A8B89F] text-[#A8B89F]" />
                      <Label htmlFor="no" className="text-[#5A6F5C] cursor-pointer flex-1">Sorry, can't make it</Label>
                    </div>
                  </RadioGroup>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="message" className="text-[#5A6F5C] font-medium">Message (Optional)</Label>
                  <Textarea
                    id="message"
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Any dietary restrictions or special requests?"
                    rows={4}
                    className="border-[#A8B89F]/30 focus:border-[#A8B89F] transition-colors duration-300 resize-none"
                  />
                </div>

                <Button
                  type="submit"
                  className="w-full bg-[#A8B89F] hover:bg-[#8F9E8A] text-white py-6 text-lg rounded-full shadow-lg transition-all duration-300 hover:shadow-xl hover:scale-105"
                >
                  Submit RSVP
                </Button>
              </form>
            )}
          </CardContent>
        </Card>
      </div>
    </section>
  );
};

export default RSVPSection;
