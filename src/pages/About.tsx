import { useNavigate } from "react-router-dom";
import { Navbar } from "@/components/Navbar";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Logo } from "@/components/Logo";
import { 
  Users, 
  BookOpen, 
  Shield, 
  HeartHandshake,
  ArrowRight,
  ExternalLink
} from "lucide-react";

const About = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Hero Section */}
      <section className="py-20 bg-gradient-hero text-primary-foreground">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              About <span className="text-secondary">RetireMate</span>
            </h1>
            <p className="text-lg md:text-xl text-primary-foreground/90 mb-8 leading-relaxed">
              Empowering young Australians to take control of their retirement savings 
              through education, transparency, and data-driven insights.
            </p>
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="text-3xl font-bold mb-6 text-primary">Our Mission</h2>
                <p className="text-muted-foreground mb-4 leading-relaxed">
                  Superannuation is Australia's mandatory retirement savings system, valued at over 
                  <strong> $3.5 trillion</strong>. Yet many young Australians don't understand their options.
                </p>
                <p className="text-muted-foreground mb-4 leading-relaxed">
                  RetireMate exists to demystify superannuation. We consolidate complex financial data 
                  from official sources into a simple, educational platform that helps you make 
                  informed decisions about your financial future.
                </p>
                <p className="text-muted-foreground leading-relaxed">
                  <strong className="text-primary">We're not here to sell you anything.</strong> 
                  We're here to empower you with knowledge.
                </p>
              </div>
              <div className="bg-muted/30 rounded-lg p-8">
                <Logo className="h-24 w-auto text-secondary/80 mx-auto" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 bg-gradient-subtle">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-primary">
            Our Values
          </h2>
          
          <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            <Card className="border-2">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-lg">
                  <BookOpen className="h-5 w-5 text-secondary" />
                  Education First
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Financial literacy is the cornerstone of good decisions. We break down 
                  complex concepts into understandable, actionable information.
                </p>
              </CardContent>
            </Card>
            
            <Card className="border-2">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-lg">
                  <Shield className="h-5 w-5 text-secondary" />
                  Transparency
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  No hidden agendas. No sponsored recommendations. We source data from APRA, 
                  ASIC, and the ATO to provide unbiased comparisons.
                </p>
              </CardContent>
            </Card>
            
            <Card className="border-2">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-lg">
                  <HeartHandshake className="h-5 w-5 text-secondary" />
                  User-Focused
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Your privacy matters. We don't require accounts or store personal data. 
                  Everything stays in your browser session.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Who We Help Section */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold mb-8 text-primary text-center">Who We Help</h2>
            
            <div className="grid md:grid-cols-2 gap-8">
              <Card className="border-2">
                <CardContent className="pt-6">
                  <Users className="h-10 w-10 text-secondary mb-4" />
                  <h3 className="text-xl font-semibold mb-3 text-primary">First-Time Workers</h3>
                  <p className="text-sm text-muted-foreground mb-4">
                    Just started your first job? We help you understand why superannuation matters 
                    and how to choose the right fund.
                  </p>
                  <ul className="text-sm text-muted-foreground space-y-1">
                    <li>• Understand the Super Guarantee (11.5% in 2024)</li>
                    <li>• Learn about contribution limits</li>
                    <li>• Compare fund fees and performance</li>
                  </ul>
                </CardContent>
              </Card>
              
              <Card className="border-2">
                <CardContent className="pt-6">
                  <Users className="h-10 w-10 text-secondary mb-4" />
                  <h3 className="text-xl font-semibold mb-3 text-primary">Career Changers</h3>
                  <p className="text-sm text-muted-foreground mb-4">
                    Switching jobs? Had multiple super accounts? We help you understand 
                    whether consolidation makes sense for you.
                  </p>
                  <ul className="text-sm text-muted-foreground space-y-1">
                    <li>• Compare your current fund vs alternatives</li>
                    <li>• Understand exit fees and insurance impacts</li>
                    <li>• Project long-term outcomes</li>
                  </ul>
                </CardContent>
              </Card>
              
              <Card className="border-2">
                <CardContent className="pt-6">
                  <Users className="h-10 w-10 text-secondary mb-4" />
                  <h3 className="text-xl font-semibold mb-3 text-primary">Young Families</h3>
                  <p className="text-sm text-muted-foreground mb-4">
                    Planning for the future with kids? Understand how super fits into 
                    your broader financial picture.
                  </p>
                  <ul className="text-sm text-muted-foreground space-y-1">
                    <li>• Balance super vs mortgage vs other savings</li>
                    <li>• Understand spouse contributions</li>
                    <li>• Tax-effective strategies</li>
                  </ul>
                </CardContent>
              </Card>
              
              <Card className="border-2">
                <CardContent className="pt-6">
                  <Users className="h-10 w-10 text-secondary mb-4" />
                  <h3 className="text-xl font-semibold mb-3 text-primary">Ethically-Minded Investors</h3>
                  <p className="text-sm text-muted-foreground mb-4">
                    Want your retirement savings to align with your values? 
                    We help you understand ESG options.
                  </p>
                  <ul className="text-sm text-muted-foreground space-y-1">
                    <li>• Compare ethical investment options</li>
                    <li>• Understand ESG ratings methodologies</li>
                    <li>• Trade-offs between ethics and returns</li>
                  </ul>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Data Sources Section */}
      <section className="py-20 bg-gradient-subtle">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl font-bold mb-6 text-primary text-center">
              Where We Get Our Data
            </h2>
            <p className="text-muted-foreground text-center mb-8">
              RetireMate uses publicly available, official data from Australian government sources.
            </p>
            
            <div className="grid gap-4">
              <Card className="border-2">
                <CardContent className="pt-6">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-full bg-secondary/10 flex items-center justify-center flex-shrink-0">
                      <span className="text-secondary font-bold">APRA</span>
                    </div>
                    <div>
                      <h3 className="font-semibold text-primary mb-1">
                        Australian Prudential Regulation Authority
                      </h3>
                      <p className="text-sm text-muted-foreground">
                        Performance benchmarking data, fund performance statistics, and 
                        industry-wide metrics.
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
              
              <Card className="border-2">
                <CardContent className="pt-6">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-full bg-secondary/10 flex items-center justify-center flex-shrink-0">
                      <span className="text-secondary font-bold">ASIC</span>
                    </div>
                    <div>
                      <h3 className="font-semibold text-primary mb-1">
                        Australian Securities and Investments Commission
                      </h3>
                      <p className="text-sm text-muted-foreground">
                        Fund disclosure requirements, Product Disclosure Statements (PDS), 
                        and regulatory frameworks.
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
              
              <Card className="border-2">
                <CardContent className="pt-6">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-full bg-secondary/10 flex items-center justify-center flex-shrink-0">
                      <span className="text-secondary font-bold">ATO</span>
                    </div>
                    <div>
                      <h3 className="font-semibold text-primary mb-1">
                        Australian Taxation Office
                      </h3>
                      <p className="text-sm text-muted-foreground">
                        Tax rates, contribution caps, Super Guarantee rates, and 
                        retirement income thresholds.
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
            
            <div className="mt-8 text-center">
              <Button variant="outline" size="lg" asChild>
                <a 
                  href="https://moneysmart.gov.au/how-super-works" 
                  target="_blank" 
                  rel="noopener noreferrer"
                >
                  Learn More at ASIC Moneysmart
                  <ExternalLink className="ml-2 h-4 w-4" />
                </a>
              </Button>
            </div>
            </div>
          </div>
        </section>

        <section className="py-12 bg-background">
          <div className="container mx-auto px-4">
            <h2 className="text-2xl md:text-3xl font-bold text-center mb-4 text-primary">
              Built by Australians, for Australians
            </h2>
            <p className="text-lg text-center text-muted-foreground max-w-2xl mx-auto">
              RetireMate was created by a small team passionate about making superannuation accessible. 
              We believe every Australian deserves clear, honest information about their retirement savings 
              — without the jargon.
            </p>
          </div>
        </section>

        <section className="py-12 bg-gradient-subtle">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-2xl md:text-3xl font-bold mb-4 text-primary">
              Get in Touch
            </h2>
            <p className="text-lg text-muted-foreground mb-6">
              Have questions or feedback? We'd love to hear from you.
            </p>
            <a 
              href="mailto:support@retiremate.com.au"
              className="text-secondary hover:underline text-lg font-medium"
            >
              support@retiremate.com.au
            </a>
          </div>
        </section>

        {/* Disclaimer */}
        <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto">
            <Card className="border-amber-200 bg-amber-50 dark:bg-amber-950 dark:border-amber-800">
              <CardContent className="pt-6">
                <h3 className="text-lg font-semibold text-amber-900 dark:text-amber-100 mb-3">
                  Important Disclaimer
                </h3>
                <p className="text-sm text-amber-900 dark:text-amber-200 leading-relaxed">
                  RetireMate is an <strong>educational tool</strong>, not a financial advisor. 
                  The information provided is general in nature and does not take into account 
                  your personal circumstances, financial goals, or needs. Before making any 
                  decisions about your superannuation, you should:
                </p>
                <ul className="mt-4 space-y-2 text-sm text-amber-900 dark:text-amber-200">
                  <li className="flex items-start gap-2">
                    <ArrowRight className="h-4 w-4 mt-0.5 flex-shrink-0" />
                    <span>Consult a licensed financial advisor</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <ArrowRight className="h-4 w-4 mt-0.5 flex-shrink-0" />
                    <span>Read the Product Disclosure Statement (PDS) for each fund</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <ArrowRight className="h-4 w-4 mt-0.5 flex-shrink-0" />
                    <span>Consider your individual circumstances and goals</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <ArrowRight className="h-4 w-4 mt-0.5 flex-shrink-0" />
                    <span>Visit <a href="https://moneysmart.gov.au" target="_blank" rel="noopener noreferrer" className="underline font-medium">moneysmart.gov.au</a> for independent guidance</span>
                  </li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-hero text-primary-foreground">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Ready to Understand Your Super?
          </h2>
          <p className="text-lg text-primary-foreground/90 mb-8 max-w-2xl mx-auto">
            Take control of your retirement savings today. No account needed—start now.
          </p>
          <Button 
            variant="outline" 
            size="lg" 
            className="bg-primary-foreground hover:bg-primary-foreground/90 text-primary"
            onClick={() => navigate("/questionnaire")}
          >
            Start Questionnaire <ArrowRight className="ml-2" />
          </Button>
        </div>
      </section>
    </div>
  );
};

export default About;