import { useNavigate } from "react-router-dom";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  TrendingUp,
  ListChecks,
  Calculator,
  PiggyBank,
  ArrowRight,
  Target,
  BarChart3,
  Percent,
} from "lucide-react";

const HowItWorks = () => {
  const navigate = useNavigate();

  const steps = [
    {
      number: "1",
      icon: ListChecks,
      title: "Complete the Questionnaire",
      description:
        "We collect key information about your financial situation: age, income, current super balance, risk tolerance, and retirement goals. This helps us personalize your experience.",
      details: [
        "Your age and expected retirement timeline",
        "Current superannuation balance",
        "Annual salary and contribution amounts",
        "Risk profile (conservative, moderate, aggressive)",
      ],
    },
    {
      number: "2",
      icon: Target,
      title: "Suitability Scoring",
      description:
        "Our algorithm matches your profile against each fund's characteristics: fee structures, investment options, performance history, and risk levels. You'll see a personalized suitability score for each fund.",
      details: [
        "Fee transparency: admin, investment, and indirect costs",
        "Performance benchmarking over 1, 3, 5, and 7 years",
        "Risk level matching: growth vs. conservative options",
        "Insurance offerings and default coverage",
      ],
    },
    {
      number: "3",
      icon: Calculator,
      title: "Projection Calculations",
      description:
        "We use compound interest formulas with inflation adjustments to project your potential retirement savings. See how different contribution levels and fund performance rates could impact your future balance.",
      details: [
        "Compound growth: interest earned on interest",
        "Inflation adjustment: real purchasing power",
        "Contributions tax: understanding the 15% rate",
        "Timeline visualization: year-by-year breakdown",
      ],
    },
    {
      number: "4",
      icon: PiggyBank,
      title: "Understand Tax Impact",
      description:
        "Superannuation contributions are taxed at 15% before they're invested. We calculate and display this impact clearly, so you understand your net contribution going into your fund.",
      details: [
        "15% contributions tax on employer contributions",
        "Salary sacrifice: pre-tax contributions explained",
        "After-tax contributions: non-concessional limits",
        "Tax offset benefits for low-income earners",
      ],
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      <nav className="border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 sticky top-0 z-50">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2">
            <TrendingUp className="h-6 w-6 text-secondary" />
            <span className="text-xl font-bold text-primary">RetireMate</span>
          </Link>
          <div className="flex items-center gap-4">
            <Link to="/how-it-works">
              <Button variant="ghost">How It Works</Button>
            </Link>
            <Link to="/about">
              <Button variant="ghost">About</Button>
            </Link>
            <Button variant="hero" onClick={() => navigate("/questionnaire")}>
              Get Started
            </Button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="bg-gradient-hero py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold text-primary-foreground mb-6">
              How RetireMate Works
            </h1>
            <p className="text-lg md:text-xl text-primary-foreground/90 leading-relaxed">
              A simple four-step process to help you understand your superannuation options
              and make informed decisions about your retirement savings.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-5xl mx-auto space-y-12">
            {steps.map((step) => (
              <div
                key={step.number}
                className="grid md:grid-cols-[80px_1fr] gap-6 md:gap-8 items-start"
              >
                <div className="flex md:flex-col items-center md:items-center gap-4 md:gap-2">
                  <div className="w-16 h-16 md:w-20 md:h-20 rounded-full bg-gradient-accent flex items-center justify-center flex-shrink-0">
                    <step.icon className="h-8 w-8 md:h-10 md:w-10 text-accent-foreground" />
                  </div>
                  <div className="w-8 md:w-10 h-8 md:h-10 rounded-full bg-secondary text-secondary-foreground flex items-center justify-center font-bold text-sm md:text-base">
                    {step.number}
                  </div>
                </div>

                <Card className="border-2 hover:shadow-lg transition-shadow">
                  <CardContent className="p-6 md:p-8">
                    <h3 className="text-2xl md:text-3xl font-semibold text-primary mb-4">
                      {step.title}
                    </h3>
                    <p className="text-muted-foreground mb-6 leading-relaxed text-base md:text-lg">
                      {step.description}
                    </p>
                    <div className="space-y-3">
                      <h4 className="font-semibold text-primary text-sm uppercase tracking-wide">
                        What We Consider:
                      </h4>
                      <ul className="grid gap-2 sm:grid-cols-2">
                        {step.details.map((detail, idx) => (
                          <li
                            key={idx}
                            className="flex items-start gap-2 text-sm text-muted-foreground"
                          >
                            <BarChart3 className="h-4 w-4 text-secondary mt-0.5 flex-shrink-0" />
                            <span>{detail}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </CardContent>
                </Card>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Key Benefits */}
      <section className="py-16 md:py-20 bg-gradient-subtle">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-primary">
            Why This Matters
          </h2>
          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {[
              {
                icon: Target,
                title: "Personalized Recommendations",
                description:
                  "Unlike generic comparisons, we score each fund based on your unique situation and goals.",
              },
              {
                icon: Percent,
                title: "Transparent Fee Analysis",
                description:
                  "Understand the true cost of each fund: admin fees, investment fees, and indirect costs.",
              },
              {
                icon: Calculator,
                title: "Real Projections",
                description:
                  "See inflation-adjusted projections that account for contributions tax and real-world factors.",
              },
            ].map((benefit, idx) => (
              <Card key={idx} className="hover:shadow-xl transition-all hover:-translate-y-1 border-2">
                <CardContent className="p-6 text-center">
                  <div className="w-14 h-14 rounded-full bg-gradient-accent mx-auto mb-4 flex items-center justify-center">
                    <benefit.icon className="h-7 w-7 text-accent-foreground" />
                  </div>
                  <h3 className="text-xl font-semibold mb-3 text-primary">{benefit.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">{benefit.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 md:py-20 bg-gradient-hero">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-6 text-primary-foreground">
              Ready to See Your Results?
            </h2>
            <p className="text-lg text-primary-foreground/90 mb-8 leading-relaxed">
              Complete the questionnaire in just a few minutes and get your personalized
              superannuation comparison.
            </p>
            <Button
              variant="hero"
              size="lg"
              className="text-base bg-primary-foreground text-primary hover:bg-primary-foreground/90"
              onClick={() => navigate("/questionnaire")}
            >
              Start the Questionnaire <ArrowRight className="ml-2" />
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-primary text-primary-foreground py-12">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-8 mb-8">
            <div>
              <Link to="/" className="flex items-center gap-2 mb-4">
                <TrendingUp className="h-6 w-6 text-secondary" />
                <span className="text-xl font-bold">RetireMate</span>
              </Link>
              <p className="text-primary-foreground/80">
                Your trusted mate for a smarter retirement.
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Quick Links</h4>
              <ul className="space-y-2 text-primary-foreground/80">
                <li>
                  <Link to="/how-it-works" className="hover:text-secondary transition-colors">
                    How It Works
                  </Link>
                </li>
                <li>
                  <Link to="/about" className="hover:text-secondary transition-colors">
                    About Us
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Legal</h4>
              <ul className="space-y-2 text-primary-foreground/80">
                <li>
                  <a href="#" className="hover:text-secondary transition-colors">
                    Privacy Policy
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-secondary transition-colors">
                    Terms of Service
                  </a>
                </li>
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

export default HowItWorks;