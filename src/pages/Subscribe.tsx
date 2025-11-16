import { Header } from "@/components/Header";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Check, Sparkles } from "lucide-react";

const Subscribe = () => {
  const plans = [
    {
      id: "free",
      name: "Free",
      price: 0,
      period: "forever",
      description: "Perfect for getting started",
      features: [
        "10 programming languages",
        "Basic lessons and quizzes",
        "Limited AI tutor (10 questions/day)",
        "Community support",
      ],
      cta: "Current Plan",
      variant: "outline" as const,
    },
    {
      id: "premium",
      name: "Premium",
      price: 9,
      period: "month",
      description: "Best for serious learners",
      popular: true,
      features: [
        "30 programming languages",
        "Unlimited lessons and quizzes",
        "Unlimited AI tutor access",
        "Priority support",
        "Downloadable resources",
      ],
      cta: "Upgrade to Premium",
      variant: "default" as const,
    },
    {
      id: "pro",
      name: "Pro",
      price: 19,
      period: "month",
      description: "For professionals and teams",
      features: [
        "All 40+ programming languages",
        "Everything in Premium",
        "Official certificates",
        "Advanced AI features",
        "1-on-1 mentorship sessions",
        "Team collaboration tools",
      ],
      cta: "Upgrade to Pro",
      variant: "default" as const,
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <div className="container mx-auto px-4 py-12">
        <div className="mb-12 text-center">
          <Badge variant="secondary" className="mb-4 bg-accent/10 text-accent">
            <Sparkles className="mr-1 h-3 w-3" />
            Pricing Plans
          </Badge>
          <h1 className="mb-4 text-4xl font-bold md:text-5xl">
            Choose Your Learning Path
          </h1>
          <p className="text-lg text-muted-foreground">
            Start free and upgrade anytime. No hidden fees.
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-3">
          {plans.map((plan) => (
            <Card
              key={plan.id}
              className={`relative overflow-hidden border-border bg-card p-8 transition-all ${
                plan.popular
                  ? "scale-105 border-accent/50 shadow-card-hover"
                  : "hover:border-accent/30"
              }`}
            >
              {plan.popular && (
                <div className="absolute right-4 top-4">
                  <Badge className="bg-accent text-accent-foreground">Most Popular</Badge>
                </div>
              )}

              <div className="mb-6">
                <h3 className="mb-2 text-2xl font-bold">{plan.name}</h3>
                <p className="text-sm text-muted-foreground">{plan.description}</p>
              </div>

              <div className="mb-6">
                <div className="flex items-baseline gap-2">
                  <span className="text-4xl font-bold">${plan.price}</span>
                  <span className="text-muted-foreground">/ {plan.period}</span>
                </div>
              </div>

              <ul className="mb-8 space-y-3">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-3">
                    <Check className="mt-0.5 h-5 w-5 flex-shrink-0 text-accent" />
                    <span className="text-sm">{feature}</span>
                  </li>
                ))}
              </ul>

              <Button
                variant={plan.variant}
                className={`w-full ${
                  plan.variant === "default"
                    ? "bg-accent text-accent-foreground hover:bg-accent/90"
                    : ""
                }`}
              >
                {plan.cta}
              </Button>
            </Card>
          ))}
        </div>

        <div className="mt-12 text-center">
          <p className="text-sm text-muted-foreground">
            All plans include a 7-day money-back guarantee. Cancel anytime.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Subscribe;
