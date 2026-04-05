import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Checkbox } from "@/components/ui/checkbox";
import { TrendingUp, ArrowLeft } from "lucide-react";
import { z } from "zod";
import { useToast } from "@/hooks/use-toast";

const questionnaireSchema = z.object({
  age: z.number().min(18, "Age must be at least 18").max(100, "Age must be less than 100"),
  currentBalance: z.number().min(0, "Balance cannot be negative").max(10000000, "Balance seems too high"),
  salary: z.number().min(0, "Salary cannot be negative").max(10000000, "Salary seems too high"),
  riskTolerance: z.enum(["low", "medium", "high"], {
    errorMap: () => ({ message: "Please select a risk tolerance" }),
  }),
  retirementAge: z.number().min(55, "Retirement age must be at least 55").max(75, "Retirement age must be less than 75"),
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

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    try {
      // Validate the form data
      const validatedData = questionnaireSchema.parse({
        ...formData,
        age: Number(formData.age),
        currentBalance: Number(formData.currentBalance),
        salary: Number(formData.salary),
        retirementAge: Number(formData.retirementAge),
      });
      
      // Store in sessionStorage for the results page
      sessionStorage.setItem("userProfile", JSON.stringify(validatedData));
      
      // Navigate to results
      navigate("/results");
    } catch (error) {
      if (error instanceof z.ZodError) {
        const firstError = error.errors[0];
        toast({
          title: "Validation Error",
          description: firstError.message,
          variant: "destructive",
        });
      }
    }
  };

  return (
    <div className="min-h-screen bg-gradient-subtle">
      {/* Navigation */}
      <nav className="border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 sticky top-0 z-50">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <TrendingUp className="h-6 w-6 text-secondary" />
            <span className="text-xl font-bold text-primary">RetireMate</span>
          </div>
          <Button variant="ghost" onClick={() => navigate("/")}>
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Home
          </Button>
        </div>
      </nav>

      {/* Questionnaire Form */}
      <div className="container mx-auto px-4 py-12">
        <div className="max-w-2xl mx-auto">
          <Card className="border-2">
            <CardHeader>
              <CardTitle className="text-3xl text-primary">Find Your Perfect Super Fund</CardTitle>
              <CardDescription className="text-base">
                Answer a few questions to get personalized recommendations based on your retirement goals.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Age */}
                <div className="space-y-2">
                  <Label htmlFor="age" className="text-base font-semibold text-primary">
                    What is your age?
                  </Label>
                  <Input
                    id="age"
                    type="number"
                    placeholder="e.g., 35"
                    value={formData.age || ""}
                    onChange={(e) => setFormData({ ...formData, age: Number(e.target.value) })}
                    required
                    min="18"
                    max="100"
                  />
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
                    value={formData.currentBalance || ""}
                    onChange={(e) => setFormData({ ...formData, currentBalance: Number(e.target.value) })}
                    required
                    min="0"
                  />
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
                    value={formData.salary || ""}
                    onChange={(e) => setFormData({ ...formData, salary: Number(e.target.value) })}
                    required
                    min="0"
                  />
                </div>

                {/* Risk Tolerance */}
                <div className="space-y-3">
                  <Label className="text-base font-semibold text-primary">
                    What is your investment risk tolerance?
                  </Label>
                  <RadioGroup
                    value={formData.riskTolerance}
                    onValueChange={(value) => setFormData({ ...formData, riskTolerance: value as "low" | "medium" | "high" })}
                    required
                  >
                    <div className="flex items-center space-x-2 p-3 rounded-lg border hover:bg-muted/50 transition-colors">
                      <RadioGroupItem value="low" id="low" />
                      <Label htmlFor="low" className="flex-1 cursor-pointer font-normal">
                        <span className="font-semibold text-primary">Conservative</span>
                        <p className="text-sm text-muted-foreground">I prefer stable, lower-risk investments even if returns are lower</p>
                      </Label>
                    </div>
                    <div className="flex items-center space-x-2 p-3 rounded-lg border hover:bg-muted/50 transition-colors">
                      <RadioGroupItem value="medium" id="medium" />
                      <Label htmlFor="medium" className="flex-1 cursor-pointer font-normal">
                        <span className="font-semibold text-primary">Balanced</span>
                        <p className="text-sm text-muted-foreground">I want a mix of growth and stability</p>
                      </Label>
                    </div>
                    <div className="flex items-center space-x-2 p-3 rounded-lg border hover:bg-muted/50 transition-colors">
                      <RadioGroupItem value="high" id="high" />
                      <Label htmlFor="high" className="flex-1 cursor-pointer font-normal">
                        <span className="font-semibold text-primary">Growth</span>
                        <p className="text-sm text-muted-foreground">I'm comfortable with higher risk for potentially higher returns</p>
                      </Label>
                    </div>
                  </RadioGroup>
                </div>

                {/* Retirement Age */}
                <div className="space-y-2">
                  <Label htmlFor="retirement" className="text-base font-semibold text-primary">
                    Expected retirement age
                  </Label>
                  <Input
                    id="retirement"
                    type="number"
                    value={formData.retirementAge}
                    onChange={(e) => setFormData({ ...formData, retirementAge: Number(e.target.value) })}
                    required
                    min="55"
                    max="75"
                  />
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
                  <Button type="submit" variant="hero" size="lg" className="w-full text-base">
                    Find My Super Funds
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
