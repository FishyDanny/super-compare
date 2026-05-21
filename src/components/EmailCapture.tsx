import { useState, useCallback, type FormEvent } from "react";
import { z } from "zod";
import { Mail, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

const emailSchema = z.string().email("Please enter a valid email address");

export function EmailCapture() {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [isSuccess, setIsSuccess] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = useCallback(
    async (e: FormEvent<HTMLFormElement>) => {
      e.preventDefault();

      setError("");

      const result = emailSchema.safeParse(email.trim());
      if (!result.success) {
        setError(result.error.issues[0].message);
        return;
      }

      setIsSubmitting(true);

      try {
        const mailchimpUrl = import.meta.env.VITE_MAILCHIMP_URL as
          | string
          | undefined;

        if (mailchimpUrl) {
          const formBody = new URLSearchParams();
          formBody.append("EMAIL", result.data);

          await fetch(mailchimpUrl, {
            method: "POST",
            headers: {
              "Content-Type": "application/x-www-form-urlencoded",
            },
            body: formBody.toString(),
          });
        }

        setIsSuccess(true);
        setEmail("");
      } finally {
        setIsSubmitting(false);
      }
    },
    [email],
  );

  const handleEmailChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      setEmail(e.target.value);
      if (error) {
        setError("");
      }
    },
    [error],
  );

  if (isSuccess) {
    return (
      <div className="rounded-xl border bg-gradient-to-br from-card to-muted/30 p-6 shadow-sm">
        <div className="flex flex-col items-center gap-3 text-center">
          <CheckCircle2 className="h-10 w-10 text-green-500" aria-hidden="true" />
          <p className="text-base font-semibold text-foreground">
            Thanks for subscribing!
          </p>
          <p className="text-sm text-muted-foreground">
            We&apos;ll keep you updated with the latest superannuation insights.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-xl border bg-gradient-to-br from-card to-muted/30 p-6 shadow-sm">
      <div className="mb-4 flex items-center gap-2">
        <Mail className="h-5 w-5 text-secondary" aria-hidden="true" />
        <h3 className="text-base font-semibold">Stay informed</h3>
      </div>

      <p className="mb-4 text-sm text-muted-foreground">
        Get the latest superannuation insights and comparison updates delivered
        to your inbox.
      </p>

      <form onSubmit={handleSubmit} className="space-y-3" noValidate>
        <div>
          <Input
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={handleEmailChange}
            aria-label="Email address"
            aria-invalid={error ? "true" : "false"}
            aria-describedby={error ? "email-error" : undefined}
            className={error ? "border-destructive focus-visible:ring-destructive" : ""}
            disabled={isSubmitting}
          />
          {error && (
            <p id="email-error" className="mt-1.5 text-sm text-destructive" role="alert">
              {error}
            </p>
          )}
        </div>

        <Button
          type="submit"
          className="w-full"
          disabled={isSubmitting}
        >
          {isSubmitting ? "Subscribing..." : "Subscribe"}
        </Button>
      </form>

      <p className="mt-4 text-xs text-muted-foreground text-center">
        We respect your privacy. Unsubscribe anytime.
      </p>
    </div>
  );
}
