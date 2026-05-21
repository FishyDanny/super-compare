import { Navbar } from "@/components/Navbar";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const FAQ = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="container mx-auto px-4 py-12">
        <h1 className="text-3xl md:text-4xl font-bold text-center mb-4 text-primary">
          Frequently Asked Questions
        </h1>
        <p className="text-lg text-center text-muted-foreground mb-12">
          Find answers to common questions about superannuation and RetireMate.
        </p>

        {/* Getting Started */}
        <section className="mb-8">
          <h2 className="text-2xl font-semibold mb-4 text-primary">Getting Started</h2>
          <Accordion type="single" collapsible>
            <AccordionItem value="getting-started-1">
              <AccordionTrigger>What is RetireMate?</AccordionTrigger>
              <AccordionContent>
                RetireMate is a free comparison tool that helps Australians understand their superannuation options. We break down complex financial information into plain language so you can make informed decisions about your retirement savings.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="getting-started-2">
              <AccordionTrigger>How does RetireMate work?</AccordionTrigger>
              <AccordionContent>
                Answer a few simple questions about your age, income, and risk tolerance. Our comparison engine then matches you with super funds that suit your profile, showing you fees, returns, and projected outcomes side by side.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="getting-started-3">
              <AccordionTrigger>Is RetireMate free to use?</AccordionTrigger>
              <AccordionContent>
                Yes, RetireMate is completely free. We don't charge fees, we don't sell your data, and we don't require an account to use the tool.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="getting-started-4">
              <AccordionTrigger>Is this financial advice?</AccordionTrigger>
              <AccordionContent>
                No. RetireMate provides general information and comparisons only. It does not constitute financial advice. We always recommend speaking with a licensed financial adviser before making decisions about your superannuation.
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </section>

        {/* Superannuation Basics */}
        <section className="mb-8">
          <h2 className="text-2xl font-semibold mb-4 text-primary">Superannuation Basics</h2>
          <Accordion type="single" collapsible>
            <AccordionItem value="super-basics-1">
              <AccordionTrigger>What is superannuation?</AccordionTrigger>
              <AccordionContent>
                Superannuation (super) is Australia's mandatory retirement savings system. Your employer contributes a percentage of your salary into a super fund, which invests the money to grow your retirement savings over time.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="super-basics-2">
              <AccordionTrigger>What are the main types of super funds?</AccordionTrigger>
              <AccordionContent>
                The main types are industry funds (run for members, typically lower fees), retail funds (run by financial institutions, more investment options), and self-managed super funds (SMSFs, for those who want full control). RetireMate focuses on industry and retail funds that suit most Australians.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="super-basics-3">
              <AccordionTrigger>What does risk profile mean?</AccordionTrigger>
              <AccordionContent>
                Your risk profile describes how comfortable you are with investment fluctuations. Conservative investors prefer stable, lower returns. Balanced investors accept some volatility for moderate growth. Growth investors are comfortable with larger fluctuations for potentially higher long-term returns.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="super-basics-4">
              <AccordionTrigger>How are super funds regulated in Australia?</AccordionTrigger>
              <AccordionContent>
                Super funds in Australia are regulated by APRA (Australian Prudential Regulation Authority) and must meet strict reporting and performance standards. Fund data on RetireMate comes from publicly available APRA and ASIC sources.
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </section>

        {/* Your Results */}
        <section className="mb-8">
          <h2 className="text-2xl font-semibold mb-4 text-primary">Your Results</h2>
          <Accordion type="single" collapsible>
            <AccordionItem value="your-results-1">
              <AccordionTrigger>How are fund recommendations calculated?</AccordionTrigger>
              <AccordionContent>
                We consider your age, income, balance, and risk tolerance to calculate a suitability score for each fund. This score factors in fees, historical returns, and how well the fund's investment options match your profile.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="your-results-2">
              <AccordionTrigger>Is my data kept private?</AccordionTrigger>
              <AccordionContent>
                Yes. RetireMate stores your questionnaire answers in your browser's session storage only. We don't send your data to any server, and the data is automatically cleared when you close your browser.
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </section>

        {/* Contact CTA */}
        <div className="text-center mt-12">
          <p className="text-muted-foreground">
            Still have questions? Reach out to us at{" "}
            <a href="mailto:support@retiremate.com.au" className="text-secondary hover:underline">
              support@retiremate.com.au
            </a>
          </p>
        </div>
      </div>
    </div>
  );
};

export default FAQ;
