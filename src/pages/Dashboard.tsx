import { Header } from "@/components/Header";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Trophy, Target, Clock, TrendingUp } from "lucide-react";
import { Link } from "react-router-dom";

const Dashboard = () => {
  const stats = [
    { icon: Target, label: "Languages Learning", value: "4", color: "text-accent" },
    { icon: Trophy, label: "Completed Lessons", value: "23", color: "text-accent" },
    { icon: Clock, label: "Hours Learned", value: "12", color: "text-accent" },
    { icon: TrendingUp, label: "Current Streak", value: "7 days", color: "text-accent" },
  ];

  const currentCourses = [
    { id: 1, name: "JavaScript", progress: 45, nextLesson: "Arrays and Objects" },
    { id: 2, name: "Python", progress: 30, nextLesson: "File Handling" },
    { id: 3, name: "React", progress: 20, nextLesson: "State Management" },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <div className="container mx-auto px-4 py-12">
        <div className="mb-8">
          <h1 className="mb-2 text-4xl font-bold">Welcome back, Learner!</h1>
          <p className="text-lg text-muted-foreground">
            Continue your programming journey where you left off
          </p>
        </div>

        {/* Stats Grid */}
        <div className="mb-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat) => (
            <Card key={stat.label} className="border-border bg-card p-6">
              <div className="flex items-start justify-between">
                <div>
                  <p className="mb-1 text-sm text-muted-foreground">{stat.label}</p>
                  <p className="text-3xl font-bold">{stat.value}</p>
                </div>
                <div className={`rounded-lg bg-accent/10 p-3 ${stat.color}`}>
                  <stat.icon className="h-6 w-6" />
                </div>
              </div>
            </Card>
          ))}
        </div>

        {/* Continue Learning Section */}
        <div className="mb-12">
          <h2 className="mb-6 text-2xl font-bold">Continue Learning</h2>
          <div className="grid gap-6 lg:grid-cols-3">
            {currentCourses.map((course) => (
              <Card
                key={course.id}
                className="border-border bg-card p-6 transition-all hover:border-accent/50 hover:shadow-card-hover"
              >
                <div className="mb-4 flex items-center justify-between">
                  <h3 className="text-xl font-bold">{course.name}</h3>
                  <Badge variant="secondary" className="bg-accent/10 text-accent">
                    {course.progress}%
                  </Badge>
                </div>
                
                <Progress value={course.progress} className="mb-4" />
                
                <p className="mb-4 text-sm text-muted-foreground">
                  Next: <span className="text-foreground">{course.nextLesson}</span>
                </p>
                
                <Button
                  asChild
                  className="w-full bg-accent text-accent-foreground hover:bg-accent/90"
                >
                  <Link to={`/lesson/${course.id}`}>Continue Lesson</Link>
                </Button>
              </Card>
            ))}
          </div>
        </div>

        {/* Upgrade CTA */}
        <Card className="overflow-hidden border-accent/20 bg-gradient-to-br from-primary/20 to-accent/20 p-8">
          <div className="flex flex-col items-center justify-between gap-6 md:flex-row">
            <div>
              <h3 className="mb-2 text-2xl font-bold">Unlock All 40+ Languages</h3>
              <p className="text-muted-foreground">
                Get unlimited access to advanced courses, AI tutoring, and certificates
              </p>
            </div>
            <Button
              size="lg"
              asChild
              className="bg-accent text-accent-foreground hover:bg-accent/90"
            >
              <Link to="/subscribe">Upgrade to Premium</Link>
            </Button>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default Dashboard;
