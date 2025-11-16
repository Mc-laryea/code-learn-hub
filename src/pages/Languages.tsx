import { Header } from "@/components/Header";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Lock, ChevronRight } from "lucide-react";
import { Link } from "react-router-dom";

const Languages = () => {
  const languages = [
    { id: 1, name: "JavaScript", level: "Beginner", isPremium: false, progress: 45 },
    { id: 2, name: "Python", level: "Beginner", isPremium: false, progress: 30 },
    { id: 3, name: "TypeScript", level: "Intermediate", isPremium: false, progress: 0 },
    { id: 4, name: "React", level: "Intermediate", isPremium: false, progress: 20 },
    { id: 5, name: "Rust", level: "Advanced", isPremium: true, progress: 0 },
    { id: 6, name: "Go", level: "Intermediate", isPremium: true, progress: 0 },
    { id: 7, name: "Java", level: "Beginner", isPremium: false, progress: 0 },
    { id: 8, name: "C++", level: "Advanced", isPremium: true, progress: 0 },
    { id: 9, name: "Swift", level: "Intermediate", isPremium: true, progress: 0 },
    { id: 10, name: "Kotlin", level: "Intermediate", isPremium: true, progress: 0 },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <div className="container mx-auto px-4 py-12">
        <div className="mb-12">
          <h1 className="mb-4 text-4xl font-bold">Programming Languages</h1>
          <p className="text-lg text-muted-foreground">
            Choose from 40+ languages to start your learning journey
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {languages.map((language) => (
            <Card
              key={language.id}
              className="group relative overflow-hidden border-border bg-card p-6 transition-all hover:border-accent/50 hover:shadow-card-hover"
            >
              {language.isPremium && (
                <div className="absolute right-4 top-4">
                  <Badge variant="secondary" className="bg-accent/10 text-accent">
                    <Lock className="mr-1 h-3 w-3" />
                    Premium
                  </Badge>
                </div>
              )}

              <div className="mb-4">
                <h3 className="mb-2 text-2xl font-bold">{language.name}</h3>
                <Badge variant="outline" className="border-muted-foreground/30">
                  {language.level}
                </Badge>
              </div>

              {language.progress > 0 && (
                <div className="mb-4">
                  <div className="mb-1 flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">Progress</span>
                    <span className="font-medium text-accent">{language.progress}%</span>
                  </div>
                  <div className="h-2 overflow-hidden rounded-full bg-muted">
                    <div
                      className="h-full bg-accent transition-all"
                      style={{ width: `${language.progress}%` }}
                    />
                  </div>
                </div>
              )}

              <Button
                variant={language.isPremium ? "outline" : "default"}
                className="w-full group-hover:bg-accent group-hover:text-accent-foreground"
                asChild
              >
                <Link to={language.isPremium ? "/subscribe" : `/lesson/${language.id}`}>
                  {language.isPremium ? "Unlock with Premium" : "Start Learning"}
                  <ChevronRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </Card>
          ))}
        </div>

        <div className="mt-12 text-center">
          <p className="mb-4 text-muted-foreground">
            Want access to all 40+ languages and advanced features?
          </p>
          <Button size="lg" asChild className="bg-accent text-accent-foreground hover:bg-accent/90">
            <Link to="/subscribe">Upgrade to Premium</Link>
          </Button>
        </div>
      </div>
    </div>
  );
};

export default Languages;
