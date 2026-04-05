import { useState, useMemo } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Slider } from "@/components/ui/slider";
import { DollarSign, TrendingUp, Info } from "lucide-react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";
import {
  SUPER_GUARANTEE_RATE,
  CONTRIBUTIONS_TAX_RATE,
} from "@/constants/financial.constants";
import {
  Tooltip as TooltipPrimitive,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";

interface TaxCalculatorProps {
  defaultSalary?: number;
}

const TaxCalculator = ({ defaultSalary = 80000 }: TaxCalculatorProps) => {
  const [salary, setSalary] = useState(defaultSalary);

  const calculations = useMemo(() => {
    const annualGross = salary * SUPER_GUARANTEE_RATE;
    const annualTax = annualGross * CONTRIBUTIONS_TAX_RATE;
    const annualNet = annualGross - annualTax;
    const thirtyYearTax = annualTax * 30;
    const thirtyYearContributions = annualGross * 30;

    return {
      annualGross,
      annualTax,
      annualNet,
      thirtyYearTax,
      thirtyYearContributions,
    };
  }, [salary]);

  const projectionData = useMemo(() => {
    const years = Array.from({ length: 31 }, (_, i) => i);
    return years.map((year) => {
      const cumulativeContributions = calculations.annualGross * year;
      const cumulativeTax = calculations.annualTax * year;
      const cumulativeNet = calculations.annualNet * year;

      return {
        year,
        contributions: Math.round(cumulativeContributions),
        tax: Math.round(cumulativeTax),
        net: Math.round(cumulativeNet),
      };
    });
  }, [calculations]);

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat("en-AU", {
      style: "currency",
      currency: "AUD",
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(value);
  };

  const handleSliderChange = (value: number[]) => {
    setSalary(value[0]);
  };

  return (
    <Card className="border-2 shadow-lg">
      <CardHeader className="border-b bg-gradient-hero text-primary-foreground">
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <CardTitle className="text-2xl mb-2">
              Super Contributions Tax Calculator
            </CardTitle>
            <p className="text-sm opacity-90">
              Understand how the 15% contributions tax impacts your retirement savings
            </p>
          </div>
          <TooltipProvider>
            <TooltipPrimitive>
              <TooltipTrigger asChild>
                <Info className="h-5 w-5 opacity-70 cursor-help" />
              </TooltipTrigger>
              <TooltipContent className="max-w-xs">
                <p>
                  Employer contributions (SG) are taxed at 15% before entering your fund. 
                  This calculator shows the real impact on your retirement savings.
                </p>
              </TooltipContent>
            </TooltipPrimitive>
          </TooltipProvider>
        </div>
      </CardHeader>

      <CardContent className="p-6 space-y-6">
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <label className="font-semibold text-primary">Your Annual Salary</label>
            <span className="text-2xl font-bold text-primary">
              {formatCurrency(salary)}
            </span>
          </div>
          <Slider
            value={[salary]}
            onValueChange={handleSliderChange}
            min={30000}
            max={300000}
            step={1000}
            className="w-full"
          />
          <div className="flex justify-between text-sm text-muted-foreground">
            <span>$30,000</span>
            <span>$300,000</span>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-4">
          <Card className="bg-muted/30 border-primary/20">
            <CardContent className="p-4 space-y-2">
              <div className="flex items-center gap-2">
                <DollarSign className="h-5 w-5 text-primary" />
                <span className="font-semibold text-primary text-sm">
                  Your Contributions
                </span>
              </div>
              <div className="space-y-1">
                <p className="text-3xl font-bold text-primary">
                  {formatCurrency(calculations.annualGross)}
                </p>
                <p className="text-xs text-muted-foreground">
                  {SUPER_GUARANTEE_RATE * 100}% of salary (SG)
                </p>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-accent/10 border-secondary/30">
            <CardContent className="p-4 space-y-2">
              <div className="flex items-center gap-2">
                <TrendingUp className="h-5 w-5 text-secondary" />
                <span className="font-semibold text-secondary text-sm">
                  Tax Paid (15%)
                </span>
              </div>
              <div className="space-y-1">
                <p className="text-3xl font-bold text-secondary">
                  {formatCurrency(calculations.annualTax)}
                </p>
                <p className="text-xs text-muted-foreground">
                  Taxed before entering fund
                </p>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-muted/30 border-primary/20">
            <CardContent className="p-4 space-y-2">
              <div className="flex items-center gap-2">
                <DollarSign className="h-5 w-5 text-primary" />
                <span className="font-semibold text-primary text-sm">
                  Net to Super
                </span>
              </div>
              <div className="space-y-1">
                <p className="text-3xl font-bold text-primary">
                  {formatCurrency(calculations.annualNet)}
                </p>
                <p className="text-xs text-muted-foreground">
                  Actual amount invested
                </p>
              </div>
            </CardContent>
          </Card>
        </div>

        <Card className="bg-muted/20 border-secondary/20">
          <CardContent className="p-4">
            <h3 className="font-semibold text-primary mb-2">
              30-Year Cumulative Impact
            </h3>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-sm text-muted-foreground">Total Tax Paid</p>
                <p className="text-xl font-bold text-secondary">
                  {formatCurrency(calculations.thirtyYearTax)}
                </p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">
                  Total Contributions
                </p>
                <p className="text-xl font-bold text-primary">
                  {formatCurrency(calculations.thirtyYearContributions)}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="space-y-2">
          <h3 className="font-semibold text-primary">
            30-Year Projection: Cumulative Impact
          </h3>
          <p className="text-sm text-muted-foreground">
            See how contributions and tax accumulate over time
          </p>
          <div className="h-80 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={projectionData}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis
                  dataKey="year"
                  stroke="hsl(var(--muted-foreground))"
                  fontSize={12}
                  tickLine={false}
                  axisLine={false}
                />
                <YAxis
                  stroke="hsl(var(--muted-foreground))"
                  fontSize={12}
                  tickLine={false}
                  axisLine={false}
                  tickFormatter={(value) => `$${(value / 1000).toFixed(0)}k`}
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "hsl(var(--background))",
                    border: "1px solid hsl(var(--border))",
                    borderRadius: "var(--radius)",
                  }}
                  labelStyle={{ color: "hsl(var(--primary))", fontWeight: "600" }}
                  formatter={(value: number, name: string) => [
                    formatCurrency(value),
                    name.charAt(0).toUpperCase() + name.slice(1),
                  ]}
                  labelFormatter={(label) => `Year ${label}`}
                />
                <Legend
                  formatter={(value) =>
                    value.charAt(0).toUpperCase() + value.slice(1)
                  }
                />
                <Line
                  type="monotone"
                  dataKey="contributions"
                  stroke="hsl(var(--primary))"
                  strokeWidth={2}
                  dot={false}
                  name="Gross Contributions"
                />
                <Line
                  type="monotone"
                  dataKey="net"
                  stroke="hsl(var(--navy))"
                  strokeWidth={2}
                  dot={false}
                  strokeDasharray="5 5"
                  name="Net to Fund"
                />
                <Line
                  type="monotone"
                  dataKey="tax"
                  stroke="hsl(var(--secondary))"
                  strokeWidth={2}
                  dot={false}
                  name="Tax Paid"
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        <Card className="bg-muted/30 border-2 border-secondary/20">
          <CardContent className="p-4 space-y-2">
            <h3 className="font-semibold text-primary">
              💡 Understanding Your Super Tax
            </h3>
            <ul className="space-y-1 text-sm text-muted-foreground">
              <li>
                • Employers must contribute {SUPER_GUARANTEE_RATE * 100}% of your
                earnings to super
              </li>
              <li>
                • These contributions are taxed at{" "}
                {CONTRIBUTIONS_TAX_RATE * 100}% before entering your fund
              </li>
              <li>• The tax is deducted before the money reaches your account</li>
              <li>
                • Over 30 years, this could mean{" "}
                {formatCurrency(calculations.thirtyYearTax)} in total contributions
                tax
              </li>
              <li>
                • Your employer pays the SG on top of your salary (not deducted from
                your pay)
              </li>
            </ul>
          </CardContent>
        </Card>
      </CardContent>
    </Card>
  );
};

export default TaxCalculator;