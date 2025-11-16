import { Header } from "@/components/Header";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Play, RotateCcw, BookOpen, MessageSquare } from "lucide-react";
import { useState } from "react";
import { useParams } from "react-router-dom";

const Lesson = () => {
  const { id } = useParams();
  const [code, setCode] = useState(`function greet(name) {\n  console.log("Hello, " + name + "!");\n}\n\ngreet("World");`);
  const [output, setOutput] = useState("");

  const runCode = () => {
    try {
      const logs: string[] = [];
      const originalLog = console.log;
      console.log = (...args) => {
        logs.push(args.join(" "));
      };
      
      eval(code);
      console.log = originalLog;
      setOutput(logs.join("\n") || "Code executed successfully!");
    } catch (error) {
      setOutput(`Error: ${error instanceof Error ? error.message : "Unknown error"}`);
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <div className="container mx-auto px-4 py-8">
        <div className="mb-6 flex items-center justify-between">
          <div>
            <Badge variant="outline" className="mb-2">Lesson {id}</Badge>
            <h1 className="text-3xl font-bold">Introduction to Functions</h1>
          </div>
          <Button variant="outline">
            <BookOpen className="mr-2 h-4 w-4" />
            Course Outline
          </Button>
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          {/* Left Panel - Content & AI Chat */}
          <div className="space-y-6">
            <Card className="border-border bg-card p-6">
              <Tabs defaultValue="lesson">
                <TabsList className="mb-4">
                  <TabsTrigger value="lesson">Lesson</TabsTrigger>
                  <TabsTrigger value="ai">
                    <MessageSquare className="mr-2 h-4 w-4" />
                    AI Tutor
                  </TabsTrigger>
                </TabsList>
                
                <TabsContent value="lesson" className="space-y-4">
                  <div className="prose prose-invert max-w-none">
                    <h2 className="text-xl font-semibold text-foreground">What are Functions?</h2>
                    <p className="text-muted-foreground">
                      Functions are reusable blocks of code that perform specific tasks. They help you
                      organize your code and avoid repetition.
                    </p>
                    
                    <h3 className="mt-6 text-lg font-semibold text-foreground">Key Concepts:</h3>
                    <ul className="space-y-2 text-muted-foreground">
                      <li>Functions are declared using the <code className="rounded bg-muted px-1.5 py-0.5 text-accent">function</code> keyword</li>
                      <li>They can accept parameters (inputs)</li>
                      <li>They can return values (outputs)</li>
                      <li>Call functions by using their name followed by <code className="rounded bg-muted px-1.5 py-0.5 text-accent">()</code></li>
                    </ul>

                    <div className="mt-6 rounded-lg border border-accent/20 bg-accent/5 p-4">
                      <p className="text-sm text-foreground">
                        💡 <strong>Try it yourself:</strong> Modify the function in the code editor to greet
                        yourself by name!
                      </p>
                    </div>
                  </div>
                </TabsContent>

                <TabsContent value="ai" className="space-y-4">
                  <div className="flex min-h-[400px] flex-col">
                    <div className="mb-4 flex-1 space-y-4">
                      <div className="rounded-lg bg-accent/10 p-4">
                        <p className="text-sm">
                          <strong className="text-accent">AI Tutor:</strong> Hi! I'm here to help you learn.
                          Ask me anything about functions or this lesson!
                        </p>
                      </div>
                    </div>
                    
                    <div className="flex gap-2">
                      <input
                        type="text"
                        placeholder="Ask the AI tutor..."
                        className="flex-1 rounded-lg border border-input bg-background px-4 py-2 text-sm"
                      />
                      <Button size="sm" className="bg-accent text-accent-foreground hover:bg-accent/90">
                        Send
                      </Button>
                    </div>
                  </div>
                </TabsContent>
              </Tabs>
            </Card>
          </div>

          {/* Right Panel - Code Editor */}
          <div className="space-y-6">
            <Card className="border-border bg-card p-6">
              <div className="mb-4 flex items-center justify-between">
                <h3 className="font-semibold">Code Editor</h3>
                <div className="flex gap-2">
                  <Button size="sm" variant="outline" onClick={() => setCode("")}>
                    <RotateCcw className="mr-2 h-4 w-4" />
                    Reset
                  </Button>
                  <Button size="sm" onClick={runCode} className="bg-accent text-accent-foreground hover:bg-accent/90">
                    <Play className="mr-2 h-4 w-4" />
                    Run Code
                  </Button>
                </div>
              </div>
              
              <textarea
                value={code}
                onChange={(e) => setCode(e.target.value)}
                className="mb-4 h-64 w-full resize-none rounded-lg border border-input bg-muted p-4 font-mono text-sm"
                spellCheck={false}
              />

              <div className="rounded-lg border border-border bg-background p-4">
                <div className="mb-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                  Output
                </div>
                <pre className="font-mono text-sm text-foreground">
                  {output || "Click 'Run Code' to see output here..."}
                </pre>
              </div>
            </Card>

            <Card className="border-border bg-card p-6">
              <h3 className="mb-4 font-semibold">Your Progress</h3>
              <div className="space-y-4">
                <div>
                  <div className="mb-2 flex items-center justify-between text-sm">
                    <span>Lesson Completion</span>
                    <span className="font-medium text-accent">25%</span>
                  </div>
                  <div className="h-2 overflow-hidden rounded-full bg-muted">
                    <div className="h-full w-1/4 bg-accent" />
                  </div>
                </div>
                <Button className="w-full">Continue to Quiz</Button>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Lesson;
