import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { track } from "@vercel/analytics";
import { Navbar } from "@/components/Navbar";
import { Button } from "@/components/ui/button";
import { TrendingUp, ArrowLeft, Filter, RefreshCw } from "lucide-react";
import { superFunds, calculateSuitability, UserProfile } from "@/data/superFunds";
import SuperFundCard from "@/components/SuperFundCard";
import TaxCalculator from "@/components/TaxCalculator";
import ProjectionChart from "@/components/ProjectionChart";
import { calculateCompoundReturns } from "@/utils/compoundReturns";
import { Card, CardContent } from "@/components/ui/card";
import { DisclaimerModal, hasSeenDisclaimer } from "@/components/DisclaimerModal";
import { ANALYTICS_EVENTS } from "@/analytics/events";

interface FundWithScore {
  fund: typeof superFunds[0];
  suitability: number;
}

const Results = () => {
  const navigate = useNavigate();
  const [userProfile, setUserProfile] = useState<UserProfile | null>(null);
  const [rankedFunds, setRankedFunds] = useState<FundWithScore[]>([]);
  const [showDisclaimer, setShowDisclaimer] = useState(false);

  const getAgeRange = (age: number): string => {
    if (age < 25) return "18-24";
    if (age < 35) return "25-34";
    if (age < 45) return "35-44";
    if (age < 55) return "45-54";
    if (age < 65) return "55-64";
    return "65+";
  };

  useEffect(() => {
    const profileData = sessionStorage.getItem("userProfile");
    
    if (!profileData) {
      navigate("/questionnaire");
      return;
    }

    const profile: UserProfile = JSON.parse(profileData);
    setUserProfile(profile);

    const fundsWithScores = superFunds.map((fund) => ({
      fund,
      suitability: calculateSuitability(fund, profile),
    }));

    fundsWithScores.sort((a, b) => b.suitability - a.suitability);
    
    setRankedFunds(fundsWithScores);

    track(ANALYTICS_EVENTS.RESULTS_VIEWED, {
      age_range: getAgeRange(profile.age),
      risk_profile: profile.riskTolerance,
      funds_count: fundsWithScores.length,
    });

    if (!hasSeenDisclaimer()) {
      setShowDisclaimer(true);
    }
  }, [navigate]);

  const handleDisclaimerAccept = () => {
    setShowDisclaimer(false);
  };

  if (showDisclaimer) {
    return <DisclaimerModal open={showDisclaimer} onAccept={handleDisclaimerAccept} />;
  }

  const handleRetakeQuestionnaire = () => {
    sessionStorage.removeItem("userProfile");
    navigate("/questionnaire");
  };

  if (!userProfile) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-background">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-muted-foreground">Calculating your results...</p>
        </div>
      </div>
    );
  }

  const getRiskLabel = (risk: string) => {
    const labels = {
      low: "Conservative",
      medium: "Balanced",
      high: "Growth",
    };
    return labels[risk as keyof typeof labels] || risk;
  };

  const topFund = rankedFunds[0]?.fund;
  const projectionData = topFund && userProfile ? calculateCompoundReturns({
    principal: userProfile.currentBalance,
    years: Math.max(0, userProfile.retirementAge - userProfile.age),
    rate: topFund.returns.fiveYear / 100,
    inflation: 0.025,
    salary: userProfile.salary
  }) : null;

  return (
    <div className="min-h-screen bg-gradient-subtle">
      <Navbar />
      {/* Results Header */}
      <div className="bg-gradient-hero py-12">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <div className="flex justify-between items-start mb-4">
              <Button variant="ghost" onClick={() => navigate("/")}>
                <ArrowLeft className="mr-2 h-4 w-4" />
                Home
              </Button>
              <Button variant="outline" onClick={handleRetakeQuestionnaire}>
                <RefreshCw className="mr-2 h-4 w-4" />
                Retake Quiz
              </Button>
            </div>
            <h1 className="text-3xl md:text-4xl font-bold text-primary-foreground mb-4">
              Your Personalized Super Fund Recommendations
            </h1>
            <p className="text-lg text-primary-foreground/90 mb-6">
              We've analyzed {superFunds.length} super funds based on your profile and ranked them by suitability.
            </p>
            
            {/* User Profile Summary */}
            <Card className="inline-block bg-background/95 backdrop-blur">
              <CardContent className="p-4">
                <div className="flex items-center gap-2 mb-2">
                  <Filter className="h-4 w-4 text-secondary" />
                  <span className="font-semibold text-primary">Your Profile</span>
                </div>
                <div className="flex flex-wrap gap-4 text-sm justify-center">
                  <div>
                    <span className="text-muted-foreground">Age:</span>{" "}
                    <span className="font-semibold text-foreground">{userProfile.age}</span>
                  </div>
                  <div>
                    <span className="text-muted-foreground">Balance:</span>{" "}
                    <span className="font-semibold text-foreground">
                      ${userProfile.currentBalance.toLocaleString()}
                    </span>
                  </div>
                  <div>
                    <span className="text-muted-foreground">Risk:</span>{" "}
                    <span className="font-semibold text-foreground">
                      {getRiskLabel(userProfile.riskTolerance)}
                    </span>
                  </div>
                  {userProfile.ethicalInvesting && (
                    <div>
                      <span className="font-semibold text-foreground">🌱 Ethical</span>
                    </div>
                  )}
                  {userProfile.insuranceNeeded && (
                    <div>
                      <span className="font-semibold text-foreground">🛡️ Insurance</span>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>

      {/* Results Grid */}
      <div className="container mx-auto px-4 py-12">
        <div className="max-w-7xl mx-auto">
          <div className="mb-8">
            <h2 className="text-2xl font-bold text-primary mb-2">
              Top Matches for You
            </h2>
            <p className="text-muted-foreground">
              Funds are ranked by suitability score based on your goals, risk profile, fees, and returns.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {rankedFunds.map((item, index) => (
              <SuperFundCard
                key={item.fund.id}
                fund={item.fund}
                suitability={item.suitability}
                rank={index + 1}
              />
            ))}
          </div>

          {projectionData && (
            <div className="mt-12">
              <ProjectionChart data={projectionData} />
            </div>
          )}

          <div className="mt-12">
            <h2 className="text-2xl font-bold text-primary mb-2">
              Understanding Super Contributions Tax
            </h2>
            <p className="text-muted-foreground mb-6">
              See how the 15% contributions tax affects your retirement savings over time
            </p>
            <TaxCalculator defaultSalary={userProfile.salary} />
          </div>

          {/* Disclaimer */}
          <Card className="mt-12 border-2 border-secondary/20 bg-muted/30">
            <CardContent className="p-6">
              <h3 className="font-semibold text-primary mb-2">Important Information</h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>• This tool provides educational information only and is not financial advice.</li>
                <li>• Suitability scores are indicative and based on limited information.</li>
                <li>• Past performance is not an indicator of future performance.</li>
                <li>• Fees and returns shown are approximate and may vary.</li>
                <li>• Please verify all information directly with the super fund before making decisions.</li>
                <li>• Consider consulting a licensed financial advisor for personalized recommendations.</li>
              </ul>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default Results;
