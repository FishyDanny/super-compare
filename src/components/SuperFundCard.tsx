import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  TrendingUp,
  DollarSign,
  Award,
  ExternalLink,
  Info,
  Leaf,
  Shield,
  Heart,
  Wallet,
  CalendarDays,
} from "lucide-react";
import { track } from "@vercel/analytics";
import { SuperFund } from "@/data/superFunds";
import { ANALYTICS_EVENTS } from "@/analytics/events";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";

interface SuperFundCardProps {
  fund: SuperFund;
  suitability: number;
  rank: number;
}

const SuperFundCard = ({ fund, suitability, rank }: SuperFundCardProps) => {
  const getSuitabilityColor = (score: number) => {
    if (score >= 80) return "bg-green-500";
    if (score >= 60) return "bg-secondary";
    if (score >= 40) return "bg-yellow-500";
    return "bg-orange-500";
  };

  const getSuitabilityLabel = (score: number) => {
    if (score >= 80) return "Excellent Match";
    if (score >= 60) return "Good Match";
    if (score >= 40) return "Fair Match";
    return "Consider Alternatives";
  };

  const getEsgColor = (rating: number) => {
    if (rating >= 80) return "bg-green-100 text-green-700 border-green-300";
    if (rating >= 60) return "bg-yellow-100 text-yellow-700 border-yellow-300";
    if (rating >= 40) return "bg-orange-100 text-orange-700 border-orange-300";
    return "bg-red-100 text-red-700 border-red-300";
  };

  const formatLastUpdated = (date: Date | undefined) => {
    if (!date) return "N/A";
    const d = new Date(date);
    if (isNaN(d.getTime())) return "N/A";
    return d.toLocaleDateString("en-AU", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  };

  const hasInsurance = (details: SuperFund["insuranceDetails"]) => {
    if (!details) return false;
    return (
      details.deathCover !== undefined ||
      details.tpdCover !== undefined ||
      details.incomeProtection !== undefined
    );
  };

  const insuranceItems = [
    { key: "deathCover" as const, label: "Death Cover", icon: Heart, value: fund.insuranceDetails?.deathCover },
    { key: "tpdCover" as const, label: "TPD", icon: Shield, value: fund.insuranceDetails?.tpdCover },
    { key: "incomeProtection" as const, label: "Income Protection", icon: Wallet, value: fund.insuranceDetails?.incomeProtection },
  ];

  const websiteUrl = fund.website
    ? fund.website
    : `https://www.google.com/search?q=${encodeURIComponent(fund.fundName + " superannuation")}`;

  const handleFundClick = () => {
    track(ANALYTICS_EVENTS.FUND_CARD_CLICKED, {
      fund_id: fund.id,
      fund_name: fund.fundName,
      rank,
      suitability_score: suitability,
    });
  };

  return (
    <Card className="border-2 hover:shadow-xl transition-all hover:-translate-y-1 relative overflow-hidden">
      {rank <= 3 && (
        <div className="absolute top-0 right-0 bg-gradient-accent text-accent-foreground px-3 py-1 rounded-bl-lg font-semibold text-sm">
          Top {rank}
        </div>
      )}
      
      <CardHeader>
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-start gap-3 flex-1">
            <div className="text-4xl">{fund.logo}</div>
            <div className="flex-1 min-w-0">
              <CardTitle className="text-xl text-primary mb-1">{fund.fundName}</CardTitle>
              <p className="text-muted-foreground">{fund.productName}</p>
              <div className="flex flex-wrap items-center gap-2 mt-2">
                <Badge variant="outline">
                  {fund.riskProfile}
                </Badge>
                {fund.esgRating !== undefined && (
                  <TooltipProvider>
                    <Tooltip>
                      <TooltipTrigger asChild>
                        <Badge
                          variant="outline"
                          className={`${getEsgColor(fund.esgRating)} flex items-center gap-1`}
                        >
                          <Leaf className="h-3 w-3" />
                          ESG {fund.esgRating}
                        </Badge>
                      </TooltipTrigger>
                      <TooltipContent className="max-w-xs">
                        <p>Environmental, Social & Governance rating (0-100)</p>
                      </TooltipContent>
                    </Tooltip>
                  </TooltipProvider>
                )}
              </div>
            </div>
          </div>
        </div>
      </CardHeader>

      <CardContent className="space-y-4">
        {/* Suitability Score */}
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Award className="h-4 w-4 text-primary" />
              <span className="font-semibold text-primary">Suitability Score</span>
              <TooltipProvider>
                <Tooltip>
                  <TooltipTrigger asChild>
                    <Info className="h-4 w-4 text-muted-foreground cursor-help" />
                  </TooltipTrigger>
                  <TooltipContent className="max-w-xs">
                    <p>Based on your risk profile, balance, fees, returns, and preferences</p>
                  </TooltipContent>
                </Tooltip>
              </TooltipProvider>
            </div>
            <span className="text-2xl font-bold text-primary">{suitability}%</span>
          </div>
          <div className="w-full bg-muted rounded-full h-3 overflow-hidden">
            <div
              className={`h-full ${getSuitabilityColor(suitability)} transition-all duration-500`}
              style={{ width: `${suitability}%` }}
            />
          </div>
          <p className="text-sm font-medium" style={{ color: `hsl(var(--${suitability >= 60 ? 'primary' : 'muted-foreground'}))` }}>
            {getSuitabilityLabel(suitability)}
          </p>
        </div>

        {/* Fees */}
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <DollarSign className="h-4 w-4 text-primary" />
            <span className="font-semibold text-primary">Annual Fees</span>
          </div>
          <div className="grid grid-cols-2 gap-2 text-sm">
            <div className="bg-muted/50 p-2 rounded">
              <p className="text-muted-foreground text-xs">Admin Fee</p>
              <p className="font-semibold text-foreground">${fund.fees.admin}</p>
            </div>
            <div className="bg-muted/50 p-2 rounded">
              <p className="text-muted-foreground text-xs">Investment Fee</p>
              <p className="font-semibold text-foreground">{fund.fees.investment}%</p>
            </div>
          </div>
          <div className="bg-primary/5 p-2 rounded border border-primary/20">
            <p className="text-xs text-muted-foreground">Total Fee (on $50k)</p>
            <p className="font-bold text-primary">{fund.fees.total}% p.a.</p>
          </div>
        </div>

        {/* Returns */}
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <TrendingUp className="h-4 w-4 text-primary" />
            <span className="font-semibold text-primary">Historical Returns</span>
          </div>
          <div className="grid grid-cols-3 gap-2 text-sm">
            <div className="bg-muted/50 p-2 rounded text-center">
              <p className="text-muted-foreground text-xs">1 Year</p>
              <p className="font-semibold text-secondary text-lg">{fund.returns.oneYear}%</p>
            </div>
            <div className="bg-muted/50 p-2 rounded text-center">
              <p className="text-muted-foreground text-xs">3 Year</p>
              <p className="font-semibold text-secondary text-lg">{fund.returns.threeYear}%</p>
            </div>
            <div className="bg-muted/50 p-2 rounded text-center">
              <p className="text-muted-foreground text-xs">5 Year</p>
              <p className="font-semibold text-secondary text-lg">{fund.returns.fiveYear}%</p>
            </div>
          </div>
        </div>

        {/* Features */}
        <div className="space-y-2">
          <span className="font-semibold text-primary text-sm">Key Features</span>
          <div className="flex flex-wrap gap-2">
            {fund.features.map((feature, idx) => (
              <Badge key={idx} variant="secondary" className="text-xs">
                {feature}
              </Badge>
            ))}
          </div>
        </div>

        {/* Insurance */
        }
        {hasInsurance(fund.insuranceDetails) && (
          <div className="space-y-2">
            <span className="font-semibold text-primary text-sm flex items-center gap-2">
              <Shield className="h-4 w-4" />
              Insurance Included
            </span>
            <div className="grid grid-cols-3 gap-2 text-sm">
              {insuranceItems.map((item) => (
                <div
                  key={item.key}
                  className={`p-2 rounded text-center border ${item.value !== undefined ? "bg-green-50 border-green-200 text-green-700" : "bg-muted/30 border-muted/50 text-muted-foreground"}`}
                >
                  <item.icon className="h-4 w-4 mx-auto mb-1" />
                  <p className="text-xs font-medium">{item.label}</p>
                  {item.value !== undefined ? (
                    <p className="text-xs font-semibold">
                      {typeof item.value === "number" && item.value > 1000
                        ? `$${item.value.toLocaleString()}`
                        : String(item.value)}
                    </p>
                  ) : (
                    <p className="text-xs text-muted-foreground">Not included</p>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Last Updated */}
        <div className="flex items-center gap-2 text-xs text-muted-foreground">
          <CalendarDays className="h-3 w-3" />
          <span>Last updated: {formatLastUpdated(fund.lastUpdated)}</span>
        </div>

        {/* Action Button */}
        <Button variant="hero" className="w-full" asChild>
          <a href={websiteUrl} target="_blank" rel="noopener noreferrer" onClick={handleFundClick}>
            Visit Fund Website
            <ExternalLink className="ml-2 h-4 w-4" />
          </a>
        </Button>

        <p className="text-xs text-center text-muted-foreground">
          Past performance is not an indicator of future performance
        </p>
      </CardContent>
    </Card>
  );
};

export default SuperFundCard;
