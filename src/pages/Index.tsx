import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { 
  Target, 
  Sparkles, 
  BarChart3, 
  MessageCircle,
  Shield,
  Users,
  TrendingUp,
  CheckCircle2,
  ArrowRight
} from "lucide-react";
import { EmailCapture } from "@/components/EmailCapture";
import { Navbar } from "@/components/Navbar";
import heroImage from "@/assets/hero-retirement.jpg";

const Index = () => {
  const navigate = useNavigate();
  
  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-hero">
        <div className="absolute inset-0 opacity-10">
          <img 
            src={heroImage} 
            alt="Retirement planning" 
            className="w-full h-full object-cover"
          />
        </div>
        <div className="container mx-auto px-4 py-24 md:py-32 relative z-10">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl md:text-6xl font-bold text-primary-foreground mb-6">
              Your Trusted "Mate" for a <span className="text-secondary">Smarter Retirement</span>
            </h1>
            <p className="text-lg md:text-xl text-primary-foreground/90 mb-8 leading-relaxed">
              We consolidate scattered information from ASIC, APRA, and the ATO into a single, simplified dashboard, 
              empowering you to compare products and understand your options for a better retirement.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button variant="hero" size="lg" className="text-base" onClick={() => navigate("/questionnaire")}>
                Start Your Journey <ArrowRight className="ml-2" />
              </Button>
              <Button variant="outline" size="lg" className="bg-primary-foreground hover:bg-primary-foreground/90 text-primary" onClick={() => navigate("/how-it-works")}>
                See How It Works
              </Button>
            </div>
          </div>
        </div>
        <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-background to-transparent"></div>
      </section>

      {/* Problem Section */}
      <section className="py-20 bg-gradient-subtle">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-center mb-6 text-primary">
              The Problem
            </h2>
            <p className="text-lg text-center text-muted-foreground mb-12 leading-relaxed">
              Retirement saving resources are scattered across multiple sources and presented in complex 
              and technical formats, making it difficult for Australians to understand and confidently 
              plan for their financial future.
            </p>
            
            {/* Stats Cards */}
            <div className="grid md:grid-cols-2 gap-6 mb-12">
              <Card className="border-2">
                <CardContent className="p-6">
                  <h3 className="text-xl font-semibold mb-4 text-primary">Pre-retirees</h3>
                  <div className="space-y-3">
                    <div className="flex justify-between items-center">
                      <span className="text-muted-foreground">Very complicated</span>
                      <span className="text-2xl font-bold text-destructive">22%</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-muted-foreground">Moderately complicated</span>
                      <span className="text-2xl font-bold text-secondary">34%</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-muted-foreground">Not complicated</span>
                      <span className="text-2xl font-bold text-primary">44%</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
              
              <Card className="border-2">
                <CardContent className="p-6">
                  <h3 className="text-xl font-semibold mb-4 text-primary">Retirees</h3>
                  <div className="space-y-3">
                    <div className="flex justify-between items-center">
                      <span className="text-muted-foreground">Very complicated</span>
                      <span className="text-2xl font-bold text-destructive">7%</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-muted-foreground">Moderately complicated</span>
                      <span className="text-2xl font-bold text-secondary">25%</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-muted-foreground">Not complicated</span>
                      <span className="text-2xl font-bold text-primary">68%</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            <p className="text-sm text-muted-foreground mt-4 text-center">
              Source:{" "}
              <a
                href="https://moneysmart.gov.au"
                className="hover:underline text-secondary"
              >
                ASIC Moneysmart Financial Literacy Survey
              </a>
            </p>

            {/* Key Issues */}
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {[
                "Scattered information",
                "Complex information overload",
                "Unreliable free information",
                "Expensive financial advisors"
              ].map((issue, idx) => (
                <Card key={idx} className="bg-card hover:shadow-lg transition-shadow">
                  <CardContent className="p-4 text-center">
                    <p className="font-medium text-primary">{issue}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-16 text-primary">
            How It Works
          </h2>
          <div className="grid md:grid-cols-4 gap-8 max-w-6xl mx-auto">
            {[
              {
                icon: Target,
                step: "1",
                title: "User Input",
                description: "Set your goals"
              },
              {
                icon: Sparkles,
                step: "2",
                title: "Smart Filtering",
                description: "Our intelligent engine compares superannuation funds"
              },
              {
                icon: BarChart3,
                step: "3",
                title: "Results",
                description: "View your personal comparison"
              },
              {
                icon: MessageCircle,
                step: "4",
                title: "Learn",
                description: "Get answers about superannuation fees, returns, and contribution caps"
              }
            ].map((item, idx) => (
              <div key={idx} className="relative">
                <div className="flex flex-col items-center text-center">
                  <div className="w-16 h-16 rounded-full bg-gradient-accent flex items-center justify-center mb-4">
                    <item.icon className="h-8 w-8 text-accent-foreground" />
                  </div>
                  <div className="absolute top-0 right-0 -mt-2 -mr-2 w-8 h-8 rounded-full bg-secondary text-secondary-foreground flex items-center justify-center font-bold">
                    {item.step}
                  </div>
                  <h3 className="text-xl font-semibold mb-2 text-primary">{item.title}</h3>
                  <p className="text-muted-foreground">{item.description}</p>
                </div>
                {idx < 3 && (
                  <div className="hidden md:block absolute top-8 left-full w-full h-0.5 bg-secondary/30">
                    <ArrowRight className="absolute top-1/2 right-0 -translate-y-1/2 translate-x-1/2 text-secondary" />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-gradient-subtle">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-16 text-primary">
            Our Solution
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {[
              {
                title: "Simplified Dashboard",
                description: "All information consolidated from ASIC, APRA, and ATO in one place. No more hunting across multiple websites.",
                icon: BarChart3
              },
              {
                title: "Smart Comparison",
                description: "Our intelligent engine filters through hundreds of superannuation products to find matches based on your unique profile.",
                icon: Sparkles
              },
              {
                title: "Suitability Meter",
                description: "Personalised recommendations based on your goals, not generic filters. See exactly how well each fund matches your needs.",
                icon: Target
              },
              {
                title: "Unbiased Reviews",
                description: "We're committed to being independent. No conflicts of interest, just honest information to help you decide.",
                icon: Shield
              },
              {
                title: "Chatbot Assistance",
                description: "Get instant, free educational guidance. Ask questions anytime and receive clear, helpful answers.",
                icon: MessageCircle
              },
              {
                title: "Direct Access",
                description: "Compare funds side-by-side and go directly to official fund websites when you are ready.",
                icon: CheckCircle2
              }
            ].map((feature, idx) => (
              <Card key={idx} className="hover:shadow-xl transition-all hover:-translate-y-1 border-2">
                <CardContent className="p-6">
                  <div className="w-12 h-12 rounded-lg bg-gradient-accent flex items-center justify-center mb-4">
                    <feature.icon className="h-6 w-6 text-accent-foreground" />
                  </div>
                  <h3 className="text-xl font-semibold mb-3 text-primary">{feature.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">{feature.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Commitment Section */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gradient-accent mb-6">
                <Users className="h-8 w-8 text-accent-foreground" />
              </div>
              <h2 className="text-3xl md:text-4xl font-bold mb-6 text-primary">
                Our Commitment
              </h2>
              <p className="text-xl text-muted-foreground mb-8 leading-relaxed">
                We are committed to providing unbiased and accessible retirement guidance 
                that prioritises the needs of everyday Australians.
              </p>
            </div>

            <Card className="border-2 border-secondary/20 bg-gradient-to-br from-card to-muted/20">
              <CardContent className="p-8">
                <h3 className="text-2xl font-semibold mb-6 text-primary text-center">Our Vision</h3>
                <p className="text-lg text-center text-foreground mb-8 leading-relaxed">
                  To provide an independent third-party opinion on Superannuation funds, 
                  acting in the best interest of consumers.
                </p>
                
                <div className="grid sm:grid-cols-2 gap-6">
                  {[
                    "Free and accessible to everyone",
                    "100% unbiased comparisons",
                    "Educational, not advisory",
                    "Transparent and trustworthy"
                  ].map((commitment, idx) => (
                    <div key={idx} className="flex items-start gap-3">
                      <CheckCircle2 className="h-6 w-6 text-secondary flex-shrink-0 mt-0.5" />
                      <span className="text-foreground font-medium">{commitment}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Newsletter Signup */}
      <section className="py-16 px-4 bg-gradient-to-br from-card to-muted/30">
        <div className="container mx-auto max-w-2xl text-center">
          <h2 className="text-2xl font-semibold mb-4">Stay Updated</h2>
          <p className="text-muted-foreground mb-6">
            Subscribe for the latest superannuation insights and comparison updates.
          </p>
          <EmailCapture />
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-hero">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-6 text-primary-foreground">
              Ready to Take Control of Your Retirement?
            </h2>
            <p className="text-lg text-primary-foreground/90 mb-8 leading-relaxed">
              Australians making smarter retirement decisions with RetireMate.
            </p>
            <Button 
              variant="hero" 
              size="lg" 
              className="text-base bg-primary-foreground text-primary hover:bg-primary-foreground/90"
              onClick={() => navigate("/questionnaire")}
            >
              Get Started Now <ArrowRight className="ml-2" />
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-primary text-primary-foreground py-12">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <TrendingUp className="h-6 w-6 text-secondary" />
                <span className="text-xl font-bold">RetireMate</span>
              </div>
              <p className="text-primary-foreground/80">
                Your trusted mate for a smarter retirement.
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Quick Links</h4>
              <ul className="space-y-2 text-primary-foreground/80">
                <li><button onClick={() => navigate("/how-it-works")} className="hover:text-secondary transition-colors">How It Works</button></li>
                <li><button onClick={() => navigate("/about")} className="hover:text-secondary transition-colors">About Us</button></li>
                <li><button onClick={() => navigate("/questionnaire")} className="hover:text-secondary transition-colors">Get Started</button></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Legal</h4>
              <ul className="space-y-2 text-primary-foreground/80">
                <li><button onClick={() => navigate("/privacy")} className="hover:text-secondary transition-colors">Privacy Policy</button></li>
                <li><button onClick={() => navigate("/terms")} className="hover:text-secondary transition-colors">Terms of Service</button></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-primary-foreground/20 pt-8 text-center text-primary-foreground/80">
            <p className="mb-2">
              <strong>Legal Disclaimer:</strong> This product is purely for educational purposes and not financial advice.
            </p>
            <p>© 2025 RetireMate. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Index;
