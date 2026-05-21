import { Navbar } from "@/components/Navbar";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Shield, Database, Cookie, Users, Mail } from "lucide-react";

const PrivacyPolicy = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Hero Section */}
      <section className="py-20 bg-gradient-hero text-primary-foreground">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              Privacy Policy
            </h1>
            <p className="text-lg md:text-xl text-primary-foreground/90 mb-4 leading-relaxed">
              Your privacy is important to us. This policy explains how we collect,
              use, and protect your information when you use RetireMate.
            </p>
            <p className="text-sm text-primary-foreground/70">
              Last updated: May 2026
            </p>
          </div>
        </div>
      </section>

      {/* Privacy Sections */}
      <section className="py-20 bg-gradient-subtle">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto space-y-6">
            {/* Information Collection */}
            <Card className="border-2">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-lg">
                  <Shield className="h-5 w-5 text-secondary" />
                  Information Collection
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  RetireMate is designed with privacy as a priority. We collect
                  minimal information to provide our superannuation comparison
                  service. The questionnaire responses you provide (such as age
                  range, salary bracket, and risk preferences) are stored
                  temporarily in your browser's sessionStorage. This data is
                  used solely to generate your personalised fund comparison
                  results and is automatically cleared when you close your
                  browser tab. We do not collect any personally identifiable
                  information through the comparison tool.
                </p>
              </CardContent>
            </Card>

            {/* Use of Information */}
            <Card className="border-2">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-lg">
                  <Users className="h-5 w-5 text-secondary" />
                  Use of Information
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  The information you provide through the questionnaire is used
                  exclusively to operate the comparison tool. Your responses
                  power the suitability algorithm and compound interest
                  projections displayed on your results page. We do not share,
                  sell, or disclose your data to any third parties. No data is
                  transmitted to external servers for the purpose of the
                  comparison tool. All processing occurs within your browser.
                </p>
              </CardContent>
            </Card>

            {/* Data Storage */}
            <Card className="border-2">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-lg">
                  <Database className="h-5 w-5 text-secondary" />
                  Data Storage
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  All data is stored client-side only. We do not operate a
                  backend server for user data. Your sessionStorage data never
                  leaves your device. This means:
                </p>
                <ul className="mt-3 space-y-1 text-sm text-muted-foreground">
                  <li>No accounts or passwords are required</li>
                  <li>No data is persisted between browser sessions</li>
                  <li>No data is sent to any external server</li>
                  <li>Closing the browser tab permanently removes your data</li>
                </ul>
              </CardContent>
            </Card>

            {/* Cookies */}
            <Card className="border-2">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-lg">
                  <Cookie className="h-5 w-5 text-secondary" />
                  Cookies
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  RetireMate uses only essential cookies that are necessary for
                  the application to function correctly. These include cookies
                  for theme preference (light or dark mode) and the disclaimer
                  acknowledgement status. We do not use tracking cookies,
                  advertising cookies, or analytics cookies that identify
                  individual users. Vercel Analytics, which we use for anonymous
                  page view counts, does not set cookies for tracking purposes.
                </p>
              </CardContent>
            </Card>

            {/* Third-Party Services */}
            <Card className="border-2">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-lg">
                  <Users className="h-5 w-5 text-secondary" />
                  Third-Party Services
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  If you choose to subscribe to our newsletter, your email
                  address will be processed by Mailchimp, our email marketing
                  provider. Mailchimp's privacy policy governs how they handle
                  your data. Subscribing is entirely optional and not required
                  to use the superannuation comparison tool. You may unsubscribe
                  at any time via the link provided in each newsletter. We do
                  not share your email address with any other third parties.
                </p>
              </CardContent>
            </Card>

            {/* User Rights */}
            <Card className="border-2">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-lg">
                  <Users className="h-5 w-5 text-secondary" />
                  User Rights
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Under Australian privacy law, you have rights regarding your
                  personal information. Since RetireMate stores data only in
                  your browser session, you have full control at all times.
                  Specifically, you have the right to:
                </p>
                <ul className="mt-3 space-y-1 text-sm text-muted-foreground">
                  <li>Access any data stored in your sessionStorage at any time</li>
                  <li>Clear your data by closing your browser tab or clearing site data</li>
                  <li>Request deletion of any data we may hold (if applicable)</li>
                  <li>Withdraw consent for newsletter subscriptions at any time</li>
                </ul>
              </CardContent>
            </Card>

            {/* Contact */}
            <Card className="border-2">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-lg">
                  <Mail className="h-5 w-5 text-secondary" />
                  Contact
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  If you have any questions or concerns about this Privacy
                  Policy, or if you wish to exercise your privacy rights, please
                  contact us at:
                </p>
                <a
                  href="mailto:privacy@retiremate.com.au"
                  className="mt-2 inline-block text-sm text-secondary hover:underline font-medium"
                >
                  privacy@retiremate.com.au
                </a>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Disclaimer Footer */}
      <section className="py-12 bg-background">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto">
            <Card className="border-amber-200 bg-amber-50 dark:bg-amber-950 dark:border-amber-800">
              <CardContent className="pt-6">
                <h3 className="text-lg font-semibold text-amber-900 dark:text-amber-100 mb-3">
                  Disclaimer
                </h3>
                <p className="text-sm text-amber-900 dark:text-amber-200 leading-relaxed">
                  This privacy policy is a general statement of our practices
                  and is provided for informational purposes only. It does not
                  constitute legal advice. While we strive to comply with
                  Australian privacy principles, you should consult the Office
                  of the Australian Information Commissioner (OAIC) website for
                  authoritative guidance on your privacy rights. This policy may
                  be updated from time to time without prior notice.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </div>
  );
};

export default PrivacyPolicy;
