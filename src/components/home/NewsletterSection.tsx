import { useState } from "react";
import { useMutation } from "@animaapp/playground-react-sdk";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export function NewsletterSection() {
  const { create, isPending, error } = useMutation("NewsletterSubscription");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    if (!email.trim()) return;

    try {
      await create({ email });
      setEmail("");
      setMessage("✨ You are subscribed to fresh roast notes and brewing updates!");
      setTimeout(() => setMessage(""), 5000);
    } catch (err) {
      setMessage("❌ Something went wrong. Please try again.");
    }
  };

  return (
    <section className="section-shell bg-gradient-to-r from-amber-900 to-amber-800">
      <div className="container px-4 py-16 md:px-8 md:py-20">
        <div className="rounded-lg border border-white/20 bg-white/10 px-6 py-10 backdrop-blur-sm md:px-8 md:py-12">
          <div className="grid gap-8 lg:grid-cols-[1fr_420px] lg:items-end">
            {/* Левая колонка с текстом */}
            <div className="space-y-4">
              <p className="font-mono text-small uppercase tracking-[0.2em] text-amber-100">
                Newsletter
              </p>
              <h2 className="font-serif text-3xl text-white md:text-h2">
                Stay close to new roasts and brewing guides
              </h2>
              <p className="max-w-xl text-body text-amber-50">
                Get product launches, café-style brewing tips, and carefully 
                written tasting notes in your inbox.
              </p>
            </div>

            {/* Правая колонка с формой */}
            <form onSubmit={handleSubmit} className="space-y-4">
              <Input
                type="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                placeholder="Your email address"
                className="border-white/20 bg-white/10 text-white placeholder:text-white/50 focus:border-white focus:ring-white"
                aria-label="Email address"
                required
              />
              <Button
                type="submit"
                className="w-full bg-amber-600 text-white hover:bg-amber-700"
                disabled={isPending}
              >
                {isPending ? "Submitting..." : "Join Newsletter"}
              </Button>
              {message && (
                <p className="text-small text-amber-100 text-center">
                  {message}
                </p>
              )}
              {error && (
                <p className="text-small text-red-300 text-center">
                  Failed to subscribe. Please try again.
                </p>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}