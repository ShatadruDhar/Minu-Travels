import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { MessageCircle, Bot, Sparkles } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const ChatAI = () => {
  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Header />
      
      <main className="flex-1 flex flex-col">
        {/* Hero Section */}
        <section className="py-12 md:py-16 bg-gradient-to-br from-primary/5 via-background to-accent/5">
          <div className="container px-4 mx-auto text-center">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-semibold mb-4">
              <Sparkles className="h-4 w-4" />
              AI-Powered Assistance
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-6">
              Chat with AI Assistant
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto">
              Get instant answers about our services, bookings, and travel packages. 
              Available 24/7 to help you plan your perfect journey.
            </p>
          </div>
        </section>

        {/* Chat Interface */}
        <section className="flex-1 py-8 md:py-12">
          <div className="container px-4 mx-auto h-full">
            <Card className="max-w-5xl mx-auto h-[600px] flex flex-col shadow-xl">
              <CardHeader className="bg-gradient-to-r from-primary to-accent text-white rounded-t-lg">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-full bg-white/20 flex items-center justify-center">
                    <Bot className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <CardTitle className="text-white">Minu Travels AI Assistant</CardTitle>
                    <CardDescription className="text-white/90">
                      Ask me anything about our services
                    </CardDescription>
                  </div>
                </div>
              </CardHeader>
              
              <CardContent className="flex-1 flex items-center justify-center bg-muted/30 p-8">
                <div className="text-center space-y-6 max-w-md">
                  <div className="w-20 h-20 mx-auto rounded-full bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center">
                    <MessageCircle className="h-10 w-10 text-primary" />
                  </div>
                  
                  <div className="space-y-3">
                    <h3 className="text-2xl font-bold text-foreground">
                      AI Chatbot Integration Space
                    </h3>
                    <p className="text-muted-foreground leading-relaxed">
                      This page is ready for your AI chatbot integration. Connect your preferred 
                      chatbot service here to provide customers with instant assistance for:
                    </p>
                  </div>

                  <div className="space-y-2 text-left bg-background/50 p-6 rounded-lg">
                    <div className="flex items-start gap-3">
                      <div className="w-2 h-2 rounded-full bg-accent mt-2" />
                      <p className="text-sm text-muted-foreground">
                        <span className="font-semibold text-foreground">Booking Inquiries:</span> Check availability, get quotes, and make reservations
                      </p>
                    </div>
                    <div className="flex items-start gap-3">
                      <div className="w-2 h-2 rounded-full bg-accent mt-2" />
                      <p className="text-sm text-muted-foreground">
                        <span className="font-semibold text-foreground">Service Information:</span> Details about cars, buses, tempo travellers, and packages
                      </p>
                    </div>
                    <div className="flex items-start gap-3">
                      <div className="w-2 h-2 rounded-full bg-accent mt-2" />
                      <p className="text-sm text-muted-foreground">
                        <span className="font-semibold text-foreground">Travel Planning:</span> Route suggestions, travel time estimates, and recommendations
                      </p>
                    </div>
                    <div className="flex items-start gap-3">
                      <div className="w-2 h-2 rounded-full bg-accent mt-2" />
                      <p className="text-sm text-muted-foreground">
                        <span className="font-semibold text-foreground">Customer Support:</span> 24/7 assistance for queries and concerns
                      </p>
                    </div>
                  </div>

                  <div className="pt-4">
                    <p className="text-xs text-muted-foreground">
                      Integrate with popular platforms like Dialogflow, Rasa, Microsoft Bot Framework, 
                      or custom LLM-powered solutions.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* Features Section */}
        <section className="py-12 bg-gradient-to-br from-primary/5 to-accent/5">
          <div className="container px-4 mx-auto">
            <h2 className="text-2xl md:text-3xl font-bold text-center text-foreground mb-8">
              What Our AI Assistant Can Help With
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
              <Card className="text-center">
                <CardContent className="pt-6">
                  <div className="w-12 h-12 mx-auto rounded-full bg-primary/10 flex items-center justify-center mb-4">
                    <MessageCircle className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="font-semibold text-foreground mb-2">Instant Responses</h3>
                  <p className="text-sm text-muted-foreground">
                    Get immediate answers to your questions, anytime, anywhere
                  </p>
                </CardContent>
              </Card>
              
              <Card className="text-center">
                <CardContent className="pt-6">
                  <div className="w-12 h-12 mx-auto rounded-full bg-primary/10 flex items-center justify-center mb-4">
                    <Bot className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="font-semibold text-foreground mb-2">Smart Recommendations</h3>
                  <p className="text-sm text-muted-foreground">
                    Personalized service suggestions based on your travel needs
                  </p>
                </CardContent>
              </Card>
              
              <Card className="text-center">
                <CardContent className="pt-6">
                  <div className="w-12 h-12 mx-auto rounded-full bg-primary/10 flex items-center justify-center mb-4">
                    <Sparkles className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="font-semibold text-foreground mb-2">24/7 Availability</h3>
                  <p className="text-sm text-muted-foreground">
                    Always here to assist, even outside business hours
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default ChatAI;
