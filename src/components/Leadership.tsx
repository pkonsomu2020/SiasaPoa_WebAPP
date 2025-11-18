import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Shield, Target, Eye, Heart, Award, Scale as ScaleIcon, AlertTriangle } from "lucide-react";

const Leadership = () => {
  const goodLeaderTraits = [
    { icon: Shield, trait: "Integrity", description: "Acts honestly and upholds public trust" },
    { icon: Target, trait: "Accountability", description: "Takes responsibility for actions and decisions" },
    { icon: Eye, trait: "Transparency", description: "Makes decisions openly, allowing scrutiny" },
    { icon: Heart, trait: "Selflessness", description: "Serves others before personal interests" },
    { icon: Award, trait: "Competence", description: "Has skills and experience to perform duties" },
    { icon: ScaleIcon, trait: "Fairness", description: "Treats everyone equally without discrimination" },
  ];

  const badFactors = [
    { factor: "Tribalism/Ethnicity", description: "Voting based on tribe rather than merit" },
    { factor: "Voter Bribery", description: "Accepting money or gifts to influence voting" },
    { factor: "Nepotism", description: "Supporting friends, relatives, or powerful families" },
    { factor: "Low Civic Education", description: "Lack of understanding of leaders' roles" },
    { factor: "Fear & Intimidation", description: "Threats or manipulation by political leaders" },
    { factor: "False Promises", description: "Leaders lying about what they plan to achieve" },
  ];

  return (
    <section id="leaders" className="py-20 bg-muted/50">
      <div className="container px-4">
        <div className="max-w-3xl mx-auto text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Leadership & Integrity</h2>
          <p className="text-lg text-muted-foreground">
            Understanding what makes a good leader and avoiding common pitfalls
          </p>
        </div>

        <div className="max-w-6xl mx-auto space-y-12">
          {/* Good Leader Characteristics */}
          <div>
            <h3 className="text-2xl font-bold mb-6 text-center">
              Characteristics of a Good Leader
              <span className="block text-sm font-normal text-muted-foreground mt-2">
                Based on Chapter 6 – Leadership and Integrity, Constitution of Kenya
              </span>
            </h3>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {goodLeaderTraits.map((item, index) => (
                <Card key={index} className="border-2 hover:border-primary transition-colors">
                  <CardHeader>
                    <div className="mb-4 inline-flex p-3 rounded-lg bg-primary/10">
                      <item.icon className="h-6 w-6 text-primary" />
                    </div>
                    <CardTitle className="text-lg">{item.trait}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground">{item.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* Bad Factors */}
          <div>
            <h3 className="text-2xl font-bold mb-6 text-center">
              Factors That Lead to Electing Bad Leaders
              <span className="block text-sm font-normal text-muted-foreground mt-2">
                Avoid these common mistakes when choosing your leaders
              </span>
            </h3>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {badFactors.map((item, index) => (
                <Card key={index} className="border-2 hover:border-secondary transition-colors">
                  <CardHeader>
                    <div className="mb-4 inline-flex p-3 rounded-lg bg-secondary/10">
                      <AlertTriangle className="h-6 w-6 text-secondary" />
                    </div>
                    <CardTitle className="text-lg">{item.factor}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground">{item.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* Patriotism Section */}
          <Card className="border-2 border-primary">
            <CardHeader>
              <CardTitle className="text-2xl text-center">Voting and Patriotism</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-center text-muted-foreground mb-6">
                When you vote, you demonstrate your love for Kenya in many ways:
              </p>
              <div className="grid md:grid-cols-2 gap-4">
                <div className="p-4 bg-primary/5 rounded-lg">
                  <p className="font-medium mb-2">🇰🇪 Show Love for Kenya</p>
                  <p className="text-sm text-muted-foreground">Voting proves you care about Kenya's future</p>
                </div>
                <div className="p-4 bg-primary/5 rounded-lg">
                  <p className="font-medium mb-2">✊ Honour Freedom Fighters</p>
                  <p className="text-sm text-muted-foreground">Protect the democracy they fought for</p>
                </div>
                <div className="p-4 bg-primary/5 rounded-lg">
                  <p className="font-medium mb-2">🤝 Promote Unity and Peace</p>
                  <p className="text-sm text-muted-foreground">Elections unite citizens in choosing leaders peacefully</p>
                </div>
                <div className="p-4 bg-primary/5 rounded-lg">
                  <p className="font-medium mb-2">📊 Ensure Accountability</p>
                  <p className="text-sm text-muted-foreground">Choose honest leaders and demand good governance</p>
                </div>
                <div className="p-4 bg-primary/5 rounded-lg">
                  <p className="font-medium mb-2">🏗️ Support Development</p>
                  <p className="text-sm text-muted-foreground">Voting influences policies that improve lives</p>
                </div>
                <div className="p-4 bg-primary/5 rounded-lg">
                  <p className="font-medium mb-2">⚖️ Civic Responsibility</p>
                  <p className="text-sm text-muted-foreground">Like paying taxes, voting is your duty</p>
                </div>
              </div>
              <div className="mt-6 p-4 bg-secondary/10 rounded-lg text-center">
                <p className="font-medium">
                  Make the right choice: Review past leaders' performance and new leaders' manifestos. 
                  Hold them accountable once they assume their positions.
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default Leadership;
