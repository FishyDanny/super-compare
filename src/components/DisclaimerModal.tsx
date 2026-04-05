import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { AlertTriangle, ExternalLink } from "lucide-react";

interface DisclaimerModalProps {
  open: boolean;
  onAccept: () => void;
}

const DISCLAIMER_SESSION_KEY = "super-compare-disclaimer";

export const hasSeenDisclaimer = (): boolean => {
  return sessionStorage.getItem(DISCLAIMER_SESSION_KEY) === "true";
};

export const DisclaimerModal = ({ open, onAccept }: DisclaimerModalProps) => {
  const handleAccept = () => {
    sessionStorage.setItem(DISCLAIMER_SESSION_KEY, "true");
    onAccept();
  };

  const handleLearnMore = () => {
    window.open("https://moneysmart.gov.au", "_blank", "noopener,noreferrer");
  };

  return (
    <Dialog open={open}>
      <DialogContent 
        className="max-w-2xl max-h-[90vh] overflow-y-auto"
        onPointerDownOutside={(e) => e.preventDefault()}
        onEscapeKeyDown={(e) => e.preventDefault()}
      >
        <DialogHeader>
          <div className="flex items-center gap-3 mb-2">
            <div className="flex-shrink-0 w-12 h-12 bg-secondary/10 rounded-full flex items-center justify-center">
              <AlertTriangle className="h-6 w-6 text-secondary" aria-hidden="true" />
            </div>
            <DialogTitle className="text-2xl text-primary">
              Educational Tool Disclaimer
            </DialogTitle>
          </div>
          <DialogDescription className="sr-only">
            Legal disclaimer about the educational nature of this superannuation comparison tool
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-6 py-4" role="region" aria-label="Disclaimer content">
          {/* Educational Purpose */}
          <div className="space-y-2">
            <p className="text-foreground">
              This superannuation comparison tool is for{" "}
              <span className="font-semibold text-primary">educational purposes only</span>. It provides general information to help you understand Australian superannuation options.
            </p>
          </div>

          {/* Not Financial Advice */}
          <div className="space-y-3">
            <h3 className="font-semibold text-primary text-lg flex items-center gap-2">
              <span className="text-secondary">⚠️</span>
              NOT FINANCIAL ADVICE
            </h3>
            <ul className="space-y-2 text-sm text-muted-foreground ml-6 list-disc">
              <li>This is NOT personal financial advice</li>
              <li>Projections are estimates based on assumptions</li>
              <li>Past performance does not guarantee future returns</li>
              <li>Your actual super balance may differ significantly</li>
            </ul>
          </div>

          {/* Independent Advice */}
          <div className="space-y-3">
            <h3 className="font-semibold text-primary text-lg flex items-center gap-2">
              <span className="text-secondary">💡</span>
              INDEPENDENT ADVICE
            </h3>
            <ul className="space-y-2 text-sm text-muted-foreground ml-6 list-disc">
              <li>Consult a licensed financial adviser for personal advice</li>
              <li>Consider your individual circumstances</li>
              <li>Read the Product Disclosure Statement (PDS) for each fund</li>
              <li>Compare funds at moneysmart.gov.au</li>
            </ul>
          </div>

          {/* Acknowledgment */}
          <div className="bg-muted/50 border border-border rounded-lg p-4">
            <p className="text-sm text-foreground">
              By continuing, you acknowledge this tool is educational only.
            </p>
          </div>
        </div>

        <DialogFooter className="gap-2 sm:gap-0 flex-col sm:flex-row">
          <Button
            variant="outline"
            onClick={handleLearnMore}
            className="w-full sm:w-auto order-2 sm:order-1"
          >
            <ExternalLink className="mr-2 h-4 w-4" />
            Learn More at ASIC Moneysmart
          </Button>
          <Button
            variant="secondary"
            onClick={handleAccept}
            className="w-full sm:w-auto order-1 sm:order-2"
            aria-label="I understand the disclaimer and wish to proceed"
          >
            I Understand
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};