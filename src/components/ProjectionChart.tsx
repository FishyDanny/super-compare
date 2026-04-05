import { useMemo } from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
} from "recharts";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ChartContainer, type ChartConfig } from "@/components/ui/chart";
import { TrendingUp } from "lucide-react";
import type { CompoundResult } from "@/utils/compoundReturns";

interface ProjectionChartProps {
  data: CompoundResult;
}

const chartConfig = {
  nominal: {
    label: "Nominal Balance",
    color: "hsl(var(--primary))",
  },
  inflationAdjusted: {
    label: "Inflation-Adjusted (Today's Dollars)",
    color: "hsl(var(--secondary))",
  },
} satisfies ChartConfig;

const ProjectionChart = ({ data }: ProjectionChartProps) => {
  const formatCurrency = (value: number): string => {
    return new Intl.NumberFormat("en-AU", {
      style: "currency",
      currency: "AUD",
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(value);
  };

  const formatYear = (year: number): string => {
    return `Year ${year}`;
  };

  const customTooltipFormatter = (value: number, name: string) => {
    return [formatCurrency(value), name === "nominal" ? "Nominal" : "Inflation-Adjusted"];
  };

  const chartData = useMemo(() => {
    return data.yearlyBalances.map((balance) => ({
      year: balance.year,
      nominal: balance.nominal,
      inflationAdjusted: balance.inflationAdjusted,
    }));
  }, [data.yearlyBalances]);

  return (
    <Card className="border-2 shadow-lg">
      <CardHeader>
        <div className="flex items-center gap-2">
          <TrendingUp className="h-5 w-5 text-primary" />
          <CardTitle className="text-xl text-primary">
            Retirement Savings Projection
          </CardTitle>
        </div>
        <p className="text-sm text-muted-foreground mt-2">
          How your super could grow over time
        </p>
      </CardHeader>
      <CardContent className="p-6 pt-2">
        <div className="space-y-6">
          <div 
            className="w-full" 
            style={{ minHeight: "300px", height: "400px" }}
            role="img"
            aria-label="Line chart showing retirement savings projection with nominal and inflation-adjusted values over time"
          >
            <ChartContainer config={chartConfig} className="h-full w-full">
              <LineChart
                data={chartData}
                margin={{
                  top: 20,
                  right: 30,
                  left: 20,
                  bottom: 20,
                }}
              >
                <CartesianGrid 
                  strokeDasharray="3 3" 
                  stroke="hsl(var(--border))" 
                  opacity={0.5}
                />
                <XAxis
                  dataKey="year"
                  tickFormatter={formatYear}
                  stroke="hsl(var(--muted-foreground))"
                  fontSize={12}
                  tickLine={false}
                  axisLine={{ stroke: "hsl(var(--border))" }}
                  interval="preserveStartEnd"
                  aria-label="Years from now"
                />
                <YAxis
                  tickFormatter={formatCurrency}
                  stroke="hsl(var(--muted-foreground))"
                  fontSize={12}
                  tickLine={false}
                  axisLine={{ stroke: "hsl(var(--border))" }}
                  width={80}
                  aria-label="Balance in Australian dollars"
                />
                <Tooltip
                  formatter={customTooltipFormatter}
                  labelFormatter={(label) => `Year ${label}`}
                  contentStyle={{
                    backgroundColor: "hsl(var(--background))",
                    border: "2px solid hsl(var(--border))",
                    borderRadius: "var(--radius)",
                    padding: "12px",
                    boxShadow: "0 4px 6px -1px rgb(0 0 0 / 0.1)",
                  }}
                  labelStyle={{
                    fontWeight: "600",
                    marginBottom: "8px",
                    color: "hsl(var(--primary))",
                  }}
                  content={({ active, payload, label }) => {
                    if (!active || !payload || !payload.length) {
                      return null;
                    }

                    return (
                      <div 
                        className="min-w-[240px] rounded-lg border-2 border-border/50 bg-background px-3 py-2 shadow-xl"
                        role="tooltip"
                        aria-label={`Year ${label}: Nominal ${formatCurrency(payload[0].value as number)}, Inflation-adjusted ${formatCurrency(payload[1].value as number)}`}
                      >
                        <p className="font-semibold text-primary mb-2">
                          Year {label}
                        </p>
                        {payload.map((entry, index) => (
                          <div 
                            key={index} 
                            className="flex items-center justify-between gap-4 text-sm mb-1"
                          >
                            <div className="flex items-center gap-2">
                              <div 
                                className="w-3 h-0.5 rounded"
                                style={{ 
                                  backgroundColor: entry.color as string,
                                  borderBottom: index === 1 ? "2px dashed" : "none" 
                                }}
                              />
                              <span className="text-muted-foreground">
                                {index === 0 ? "Nominal" : "Inflation-Adjusted"}
                              </span>
                            </div>
                            <span className="font-semibold text-foreground tabular-nums">
                              {formatCurrency(entry.value as number)}
                            </span>
                          </div>
                        ))}
                      </div>
                    );
                  }}
                />
                <Legend
                  verticalAlign="top"
                  height={36}
                  content={({ payload }) => {
                    if (!payload || !payload.length) {
                      return null;
                    }

                    return (
                      <div 
                        className="flex items-center justify-center gap-6 pb-4"
                        role="legend"
                        aria-label="Chart legend"
                      >
                        {payload.map((entry, index) => (
                          <div 
                            key={index}
                            className="flex items-center gap-2"
                          >
                            <div 
                              className="w-6 h-0.5 rounded"
                              style={{ 
                                backgroundColor: entry.color,
                                borderBottom: index === 1 ? "2px dashed" : "none" 
                              }}
                            />
                            <span className="text-sm text-muted-foreground">
                              {index === 0 ? "Nominal Balance" : "Inflation-Adjusted (Today's Dollars)"}
                            </span>
                          </div>
                        ))}
                      </div>
                    );
                  }}
                />
                <Line
                  type="monotone"
                  dataKey="nominal"
                  stroke="hsl(var(--primary))"
                  strokeWidth={2.5}
                  dot={false}
                  activeDot={{ 
                    r: 6, 
                    stroke: "hsl(var(--background))", 
                    strokeWidth: 2,
                    fill: "hsl(var(--primary))"
                  }}
                  name="Nominal Balance"
                  aria-label="Nominal balance line showing projected retirement savings without inflation adjustment"
                  tabIndex={0}
                />
                <Line
                  type="monotone"
                  dataKey="inflationAdjusted"
                  stroke="hsl(var(--secondary))"
                  strokeWidth={2.5}
                  strokeDasharray="8 4"
                  dot={false}
                  activeDot={{ 
                    r: 6, 
                    stroke: "hsl(var(--background))", 
                    strokeWidth: 2,
                    fill: "hsl(var(--secondary))"
                  }}
                  name="Inflation-Adjusted"
                  aria-label="Inflation-adjusted balance line showing retirement savings value in today's dollars"
                  tabIndex={0}
                />
              </LineChart>
            </ChartContainer>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
            <div className="bg-muted/50 rounded-lg p-4 border border-border/50">
              <p className="text-xs text-muted-foreground mb-1">Final Balance</p>
              <p className="text-2xl font-bold text-primary tabular-nums">
                {formatCurrency(data.finalBalance)}
              </p>
              <p className="text-xs text-muted-foreground mt-1">Projected value at retirement</p>
            </div>
            
            <div className="bg-muted/50 rounded-lg p-4 border border-border/50">
              <p className="text-xs text-muted-foreground mb-1">Today's Dollars</p>
              <p className="text-2xl font-bold text-secondary tabular-nums">
                {formatCurrency(data.finalBalanceTodayDollars)}
              </p>
              <p className="text-xs text-muted-foreground mt-1">Inflation-adjusted value</p>
            </div>
            
            <div className="bg-muted/50 rounded-lg p-4 border border-border/50">
              <p className="text-xs text-muted-foreground mb-1">Your Contributions</p>
              <p className="text-2xl font-bold text-foreground tabular-nums">
                {formatCurrency(data.totalContributions)}
              </p>
              <p className="text-xs text-muted-foreground mt-1">Total after-tax contributions</p>
            </div>
          </div>

          <p className="text-xs text-muted-foreground text-center mt-4">
            Projections are estimates based on historical returns and do not guarantee future performance. 
            Actual returns may vary.
          </p>
        </div>
      </CardContent>
    </Card>
  );
};

export default ProjectionChart;