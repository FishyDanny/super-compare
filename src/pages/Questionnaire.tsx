import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { track } from '@vercel/analytics';
import { Navbar } from "@/components/Navbar";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Checkbox } from "@/components/ui/checkbox";
import { ArrowLeft } from "lucide-react";
import { z } from "zod";
import { useToast } from "@/hooks/use-toast";
import { ANALYTICS_EVENTS } from "@/analytics/events";

const toAgeRange = (age: number): string => {
  if (age <= 25) return '18-25';
  if (age <= 35) return '26-35';
  if (age <= 45) return '36-45';
  if (age <= 55) return '46-55';
  return '56+';
};

const toInvestmentRange = (amount: number): string => {
  if (amount <= 50000) return '0-50k';
  if (amount <= 100000) return '50k-100k';
  if (amount <= 250000) return '100k-250k';
  if (amount <= 500000) return '250k-500k';
  return '500k+';
};

const toRetirementDurationRange = (years: number): string => {
  if (years <= 5) return '0-5';
  if (years <= 10) return '5-10';
  if (years <= 20) return '10-20';
  return '20+';
};

const questionnaireSchema = z.object({
  age: z.number().min(18, "Age must be at least 18").max(80, "Age must be 80 or under"),
  currentBalance: z.number().min(0, "Balance cannot be negative").max(10000000, "Balance cannot exceed $10 million"),
  salary: z.number().min(0, "Salary cannot be negative").max(1000000, "Salary cannot exceed $1 million"),
  riskTolerance: z.enum(["low", "medium", "high"], {
    errorMap: () => ({ message: "Please select a risk tolerance" }),
  }),
  retirementAge: z.number().min(55, "Retirement age must be at least 55").max(75, "Retirement age must be 75 or under"),
  ethicalInvesting: z.boolean(),
  insuranceNeeded: z.boolean(),
});

type QuestionnaireData = z.infer<typeof questionnaireSchema>;

const Questionnaire = () => {
  const navigate = useNavigate();
  const { toast } = useToast();

  const [formData, setFormData] = useState<Partial<QuestionnaireData>>({
    age: undefined,
    currentBalance: undefined,
    salary: 90000,
    riskTolerance: undefined,
    retirementAge: 67,
    ethicalInvesting: false,
    insuranceNeeded: true,
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    track(ANALYTICS_EVENTS.QUESTIONNAIRE_STARTED, { entry_point: 'direct' });
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setErrors({});

    try {
      // Validate the form data
      const validatedData = questionnaireSchema.parse({
        ...formData,
        age: Number(formData.age),
        currentBalance: Number(formData.currentBalance),
        salary: Number(formData.salary),
        retirementAge: Number(formData.retirementAge),
      });

      track(ANALYTICS_EVENTS.QUESTIONNAIRE_COMPLETED, {
        risk_profile: validatedData.riskTolerance,
        age_range: toAgeRange(validatedData.age),
        investment_amount_range: toInvestmentRange(validatedData.currentBalance),
        retirement_duration_range: toRetirementDurationRange(validatedData.retirementAge - validatedData.age),
      });

      sessionStorage.setItem("userProfile", JSON.stringify(validatedData));

      // Navigate to results
      navigate("/results");
    } catch (error) {
      setIsSubmitting(false);
      if (error instanceof z.ZodError) {
        const fieldErrors: Record<string, string> = {};
        for (const issue of error.errors) {
          const fieldName = issue.path[0] as string;
          // Only set the first error per field to avoid duplicates
          if (!fieldErrors[fieldName]) {
            fieldErrors[fieldName] = issue.message;
          }
        }
        setErrors(fieldErrors);
      }
    }
  };

  // Derive selected radio value for conditional styling
  const selectedRisk = formData.riskTolerance;

  return (
    <div className="min-h-screen bg-gradient-subtle">
      <Navbar />

      {/* Questionnaire Form */}
      <div className="container mx-auto px-4 py-12">
        <div className="max-w-2xl mx-auto">
          <Button
            variant="ghost"
            className="mb-4"
            onClick={() => navigate("/")}
          >
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Home
          </Button>
          <Card className="border-2">
            <CardHeader>
              <CardTitle className="text-3xl text-primary">Find Your Perfect Super Fund</CardTitle>
              <CardDescription className="text-base">
                Answer a few questions to get personalized recommendations based on your retirement goals.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6" noValidate>
                {/* Age */}
                <div className="space-y-2">
                  <Label htmlFor="age" className="text-base font-semibold text-primary">
                    What is your age?
                  </Label>
                  <Input
                    id="age"
                    type="number"
                    placeholder="e.g., 35"
                    value={formData.age ?? ""}
                    onChange={(e) => setFormData({ ...formData, age: Number(e.target.value) })}
                    required
                    min="18"
                    max="80"
                  />
                  {errors.age && (
                    <p className="text-sm text-destructive">{errors.age}</p>
                  )}
                </div>

                {/* Current Balance */}
                <div className="space-y-2">
                  <Label htmlFor="balance" className="text-base font-semibold text-primary">
                    Current super balance (AUD)
                  </Label>
                  <Input
                    id="balance"
                    type="number"
                    placeholder="e.g., 50000"
                    value={formData.currentBalance ?? ""}
                    onChange={(e) => setFormData({ ...formData, currentBalance: Number(e.target.value) })}
                    required
                    min="0"
                  />
                  {errors.currentBalance && (
                    <p className="text-sm text-destructive">{errors.currentBalance}</p>
                  )}
                </div>

                {/* Salary */}
                <div className="space-y-2">
                  <Label htmlFor="salary" className="text-base font-semibold text-primary">
                    Annual salary before tax (AUD)
                  </Label>
                  <Input
                    id="salary"
                    type="number"
                    placeholder="e.g., 90000"
                    value={formData.salary ?? ""}
                    onChange={(e) => setFormData({ ...formData, salary: Number(e.target.value) })}
                    required
                    min="0"
                  />
                  {errors.salary && (
                    <p className="text-sm text-destructive">{errors.salary}</p>
                  )}
                </div>

                {/* Risk Tolerance */}
                <div className="space-y-3">
                  <Label className="text-base font-semibold text-primary">
                    What is your investment risk tolerance?{" "}
                    <span className="text-sm text-muted-foreground">(Required)</span>
                  </Label>
                  <RadioGroup
                    value={formData.riskTolerance}
                    onValueChange={(value) => setFormData({ ...formData, riskTolerance: value as "low" | "medium" | "high" })}
                    required
                  >
                    <div
                      className={`flex items-center space-x-2 p-3 rounded-lg border transition-colors ${
                        selectedRisk === "low"
                          ? "border-secondary bg-secondary/5"
                          : "hover:bg-muted/50"
                      }`}
                    >
                      <RadioGroupItem value="low" id="low" />
                      <Label htmlFor="low" className="flex-1 cursor-pointer font-normal">
                        <span className="font-semibold text-primary">Conservative</span>
                        <p className="text-sm text-muted-foreground">I prefer stable, lower-risk investments even if returns are lower</p>
                      </Label>
                    </div>
                    <div
                      className={`flex items-center space-x-2 p-3 rounded-lg border transition-colors ${
                        selectedRisk === "medium"
                          ? "border-secondary bg-secondary/5"
                          : "hover:bg-muted/50"
                      }`}
                    >
                      <RadioGroupItem value="medium" id="medium" />
                      <Label htmlFor="medium" className="flex-1 cursor-pointer font-normal">
                        <span className="font-semibold text-primary">Balanced</span>
                        <p className="text-sm text-muted-foreground">I want a mix of growth and stability</p>
                      </Label>
                    </div>
                    <div
                      className={`flex items-center space-x-2 p-3 rounded-lg border transition-colors ${
                        selectedRisk === "high"
                          ? "border-secondary bg-secondary/5"
                          : "hover:bg-muted/50"
                      }`}
                    >
                      <RadioGroupItem value="high" id="high" />
                      <Label htmlFor="high" className="flex-1 cursor-pointer font-normal">
                        <span className="font-semibold text-primary">Growth</span>
                        <p className="text-sm text-muted-foreground">I'm comfortable with higher risk for potentially higher returns</p>
                      </Label>
                    </div>
                  </RadioGroup>
                  {errors.riskTolerance && (
                    <p className="text-sm text-destructive">{errors.riskTolerance}</p>
                  )}
                </div>

                {/* Retirement Age */}
                <div className="space-y-2">
                  <Label htmlFor="retirement" className="text-base font-semibold text-primary">
                    Expected retirement age
                  </Label>
                  <Input
                    id="retirement"
                    type="number"
                    value={formData.retirementAge ?? ""}
                    onChange={(e) => setFormData({ ...formData, retirementAge: Number(e.target.value) })}
                    required
                    min="55"
                    max="75"
                  />
                  {errors.retirementAge && (
                    <p className="text-sm text-destructive">{errors.retirementAge}</p>
                  )}
                </div>

                {/* Additional Preferences */}
                <div className="space-y-4 pt-2">
                  <Label className="text-base font-semibold text-primary">Additional preferences</Label>

                  <div className="flex items-start space-x-3 p-3 rounded-lg border">
                    <Checkbox
                      id="ethical"
                      checked={formData.ethicalInvesting}
                      onCheckedChange={(checked) =>
                        setFormData({ ...formData, ethicalInvesting: checked as boolean })
                      }
                    />
                    <Label htmlFor="ethical" className="cursor-pointer font-normal leading-relaxed">
                      <span className="font-semibold text-primary">Ethical investing</span>
                      <p className="text-sm text-muted-foreground">I prefer funds that avoid fossil fuels, weapons, and other harmful industries</p>
                    </Label>
                  </div>

                  <div className="flex items-start space-x-3 p-3 rounded-lg border">
                    <Checkbox
                      id="insurance"
                      checked={formData.insuranceNeeded}
                      onCheckedChange={(checked) =>
                        setFormData({ ...formData, insuranceNeeded: checked as boolean })
                      }
                    />
                    <Label htmlFor="insurance" className="cursor-pointer font-normal leading-relaxed">
                      <span className="font-semibold text-primary">Insurance coverage</span>
                      <p className="text-sm text-muted-foreground">I need life and/or income protection insurance</p>
                    </Label>
                  </div>
                </div>

                {/* Submit Button */}
                <div className="pt-4">
                  <Button type="submit" variant="hero" size="lg" className="w-full text-base" disabled={isSubmitting}>
                    {isSubmitting ? "Finding..." : "Find My Super Funds"}
                  </Button>
                </div>

                <p className="text-xs text-center text-muted-foreground pt-2">
                  This tool provides educational information only and is not financial advice.
                  Please consult a licensed financial advisor for personalized recommendations.
                </p>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default Questionnaire;
