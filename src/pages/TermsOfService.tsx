import { useNavigate } from "react-router-dom";
import { Navbar } from "@/components/Navbar";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowRight, Scale } from "lucide-react";

const TermsOfService = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Hero Section */}
      <section className="py-20 bg-gradient-hero text-primary-foreground">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              Terms of Service
            </h1>
            <p className="text-lg md:text-xl text-primary-foreground/90 mb-8 leading-relaxed">
              Please read these terms carefully before using RetireMate. By accessing
              or using our platform, you agree to be bound by these terms.
            </p>
          </div>
        </div>
      </section>

      {/* Terms Sections */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto space-y-8">

            {/* 1. Acceptance of Terms */}
            <Card>
              <CardHeader>
                <CardTitle className="text-xl">1. Acceptance of Terms</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <p className="text-muted-foreground leading-relaxed">
                  By accessing or using RetireMate (the "Service"), you acknowledge that you
                  have read, understood, and agree to be bound by these Terms of Service. If you
                  do not agree with any part of these terms, you should not use the Service.
                </p>
                <p className="text-muted-foreground leading-relaxed">
                  Your continued use of the Service constitutes acceptance of these terms and any
                  future modifications. These terms apply to all visitors, users, and others who
                  access the Service.
                </p>
              </CardContent>
            </Card>

            {/* 2. Use of Service */}
            <Card>
              <CardHeader>
                <CardTitle className="text-xl">2. Use of Service</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <p className="text-muted-foreground leading-relaxed">
                  RetireMate is an educational tool designed to help Australians understand
                  their superannuation options. The Service is intended for informational
                  and educational purposes only.
                </p>
                <p className="text-muted-foreground leading-relaxed">
                  You agree to use the Service only for lawful purposes and in accordance
                  with these terms. You are responsible for ensuring that your use of the
                  Service complies with applicable laws and regulations.
                </p>
              </CardContent>
            </Card>

            {/* 3. Educational Disclaimer - PROMINENT */}
            <Card className="border-amber-200 bg-amber-50 dark:bg-amber-950 dark:border-amber-800">
              <CardContent className="pt-6">
                <h3 className="text-lg font-semibold text-amber-900 dark:text-amber-100 mb-3">
                  Educational Disclaimer
                </h3>
                <p className="text-sm text-amber-900 dark:text-amber-200 leading-relaxed">
                  RetireMate is an <strong>educational tool</strong>, not a financial advisor.
                  The information provided is general in nature and does not take into account
                  your personal circumstances, financial goals, or needs.
                </p>
                <p className="mt-3 text-sm text-amber-900 dark:text-amber-200 leading-relaxed font-semibold">
                  This product is purely for educational purposes and <strong>not financial advice</strong>.
                  Before making any decisions about your superannuation, you should consult
                  a licensed financial advisor.
                </p>
              </CardContent>
            </Card>

            {/* 4. Limitation of Liability */}
            <Card>
              <CardHeader>
                <CardTitle className="text-xl">4. Limitation of Liability</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <p className="text-muted-foreground leading-relaxed">
                  To the maximum extent permitted by law, RetireMate and its creators shall
                  not be liable for any direct, indirect, incidental, special, consequential,
                  or exemplary damages arising from your use of the Service.
                </p>
                <p className="text-muted-foreground leading-relaxed">
                  You acknowledge that any decisions made based on information provided by
                  the Service are made at your own risk. RetireMate does not guarantee the
                  accuracy, completeness, or timeliness of fund data, projections, or
                  comparison results displayed on the platform.
                </p>
                <p className="text-muted-foreground leading-relaxed">
                  Past performance data is not indicative of future results. Superannuation
                  fund returns can vary and are subject to market conditions.
                </p>
              </CardContent>
            </Card>

            {/* 5. Governing Law */}
            <Card>
              <CardHeader>
                <CardTitle className="text-xl">5. Governing Law</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <p className="text-muted-foreground leading-relaxed">
                  These Terms of Service are governed by and construed in accordance with the
                  laws of Australia. You agree to submit to the exclusive jurisdiction of the
                  courts of Australia for any disputes arising from these terms or your use
                  of the Service.
                </p>
                <p className="text-muted-foreground leading-relaxed">
                  Nothing in these terms excludes, restricts, or modifies any rights or
                  remedies you may have under the Australian Consumer Law (ACL) or any
                  other applicable legislation that cannot be excluded, restricted, or
                  modified by agreement.
                </p>
              </CardContent>
            </Card>

            {/* 6. Changes to Terms */}
            <Card>
              <CardHeader>
                <CardTitle className="text-xl">6. Changes to Terms</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <p className="text-muted-foreground leading-relaxed">
                  We reserve the right to update or modify these Terms of Service at any time
                  without prior notice. Changes will be effective immediately upon posting to
                  the Service.
                </p>
                <p className="text-muted-foreground leading-relaxed">
                  It is your responsibility to review these terms periodically for any changes.
                  Your continued use of the Service following the posting of revised terms
                  constitutes your acceptance of those changes.
                </p>
              </CardContent>
            </Card>

            {/* 7. Contact */}
            <Card>
              <CardHeader>
                <CardTitle className="text-xl">7. Contact</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <p className="text-muted-foreground leading-relaxed">
                  If you have any questions or concerns about these Terms of Service, please
                  reach out to us. While RetireMate does not offer direct customer support,
                  feedback and inquiries are always welcome.
                </p>
                <p className="text-muted-foreground leading-relaxed">
                  For questions regarding superannuation, we recommend visiting{" "}
                  <a
                    href="https://moneysmart.gov.au"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline font-medium text-primary hover:text-primary/80"
                  >
                    moneysmart.gov.au
                  </a>{" "}
                  for independent guidance from the Australian Securities and Investments
                  Commission (ASIC).
                </p>
              </CardContent>
            </Card>

          </div>
        </div>
      </section>

      {/* Legal Disclaimer Section */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <div className="flex items-center justify-center gap-2 mb-4 text-muted-foreground">
              <Scale className="h-5 w-5" />
              <span className="text-sm font-medium uppercase tracking-wide">Legal</span>
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed">
              <strong>Legal Disclaimer:</strong> This product is purely for educational
              purposes and not financial advice. Always consult a licensed financial
              adviser before making decisions about your superannuation.
            </p>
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
            Take control of your retirement savings today. No account needed - start now.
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

export default TermsOfService;
