import { BookOpen, Users, Vote, Scale } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { motion } from "framer-motion";

const collageImages = [
  { src: "./Town_hall-img.jpg", label: "Town halls" },
  { src: "./policy_labs-img.jpg", label: "Policy labs" },
];

const About = () => {
  const features = [
    {
      icon: BookOpen,
      title: "Constitution Education",
      description: "Understanding Kenya's supreme law and how it protects your rights as a citizen.",
    },
    {
      icon: Users,
      title: "Election Cycle",
      description: "Learn about the continuous 5-year election process from registration to results.",
    },
    {
      icon: Vote,
      title: "Voter Rights",
      description: "Know your eligibility, registration process, and the power of your vote.",
    },
    {
      icon: Scale,
      title: "Good Governance",
      description: "Understanding leadership qualities and holding elected officials accountable.",
    },
  ];

  return (
    <section id="about" className="bg-muted/50 py-20">
      <div className="container px-4">
        <div className="mb-12 grid gap-10 lg:grid-cols-[1.7fr,1fr] lg:items-center">
          <div className="max-w-3xl">
            <h2 className="mb-4 text-3xl font-bold md:text-4xl">What is SIASA POA?</h2>
            <p className="text-lg text-muted-foreground">
              SIASA POA is a civic education campaign dedicated to empowering Kenyans with knowledge about their democratic
              rights, the electoral process, and responsible citizenship.
            </p>
            <p className="mt-4 text-muted-foreground">
              We collaborate with Chanuka Association to embed constitutional literacy and peaceful participation into everyday
              community life.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {collageImages.map((image, index) => (
              <motion.div
                key={image.src}
                className="relative rounded-2xl border border-border/60 bg-background shadow-lg"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <img src={image.src} alt={image.label} className="h-48 w-full rounded-2xl object-cover" loading="lazy" />
                <span className="absolute bottom-4 left-4 rounded-full bg-background/90 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-primary">
                  {image.label}
                </span>
              </motion.div>
            ))}
          </div>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {features.map((feature, index) => (
            <motion.div key={feature.title} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.05 }}>
              <Card className="border-2 transition-colors hover:-translate-y-1 hover:border-primary">
                <CardHeader>
                  <div className="mb-4 inline-flex rounded-lg bg-primary/10 p-3">
                    <feature.icon className="h-6 w-6 text-primary" />
                  </div>
                  <CardTitle className="text-xl">{feature.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">{feature.description}</p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;
