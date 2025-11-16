import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Header } from "@/components/Header";
import { Code2, Sparkles, Zap, Trophy, ArrowRight } from "lucide-react";

const Home = () => {
  const features = [
    {
      icon: Code2,
      title: "40+ Languages",
      description: "Master JavaScript, Python, Rust, Go, and 36 more programming languages",
    },
    {
      icon: Sparkles,
      title: "AI-Powered Tutor",
      description: "Get personalized help, code reviews, and explanations from your AI assistant",
    },
    {
      icon: Zap,
      title: "Interactive Learning",
      description: "Write real code in the browser with instant feedback and execution",
    },
    {
      icon: Trophy,
      title: "Track Progress",
      description: "Earn achievements and certificates as you complete courses and challenges",
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-background via-background to-card">
      <Header />
      
      {/* Hero Section */}
      <section className="container mx-auto px-4 py-20 md:py-32">
        <div className="mx-auto max-w-4xl text-center">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-accent/20 bg-accent/10 px-4 py-2 text-sm text-accent">
            <Sparkles className="h-4 w-4" />
            <span>AI-Powered Interactive Learning</span>
          </div>
          
          <h1 className="mb-6 bg-gradient-to-r from-foreground via-accent to-foreground bg-clip-text text-5xl font-bold leading-tight tracking-tight text-transparent md:text-7xl">
            Master Programming
            <br />
            <span className="text-accent">One Lesson at a Time</span>
          </h1>
          
          <p className="mb-10 text-lg text-muted-foreground md:text-xl">
            Learn 40+ programming languages with interactive lessons, real-time code execution,
            and an AI tutor that adapts to your learning style.
          </p>
          
          <div className="flex flex-col gap-4 sm:flex-row sm:justify-center">
            <Button size="lg" asChild className="bg-accent text-accent-foreground hover:bg-accent/90 hover:shadow-glow">
              <Link to="/languages">
                Start Learning Free
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
            <Button size="lg" variant="outline" asChild>
              <Link to="/subscribe">View Plans</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="container mx-auto px-4 py-20">
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {features.map((feature) => (
            <Card
              key={feature.title}
              className="group border-border bg-card p-6 transition-all hover:border-accent/50 hover:shadow-card-hover"
            >
              <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-lg bg-accent/10 text-accent transition-transform group-hover:scale-110">
                <feature.icon className="h-6 w-6" />
              </div>
              <h3 className="mb-2 text-lg font-semibold">{feature.title}</h3>
              <p className="text-sm text-muted-foreground">{feature.description}</p>
            </Card>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="container mx-auto px-4 py-20">
        <Card className="overflow-hidden border-accent/20 bg-gradient-to-br from-primary/20 to-accent/20 p-12 text-center">
          <h2 className="mb-4 text-3xl font-bold md:text-4xl">
            Ready to Start Your Coding Journey?
          </h2>
          <p className="mb-8 text-lg text-muted-foreground">
            Join thousands of learners mastering programming with CodeMaster.
          </p>
          <Button size="lg" asChild className="bg-accent text-accent-foreground hover:bg-accent/90">
            <Link to="/auth">
              Get Started Now
              <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </Button>
        </Card>
      </section>
    </div>
  );
};

export default Home;
