import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { motion } from "framer-motion";
import { ArrowRight, Users, Repeat, Sprout, Bot, Code, Palette, Camera, Film } from "lucide-react";
import Footer from "@/components/Footer";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({ opacity: 1, y: 0, transition: { delay: i * 0.1, duration: 0.5 } }),
};

const featuredSkills = [
  { icon: Code, title: "React Developer", name: "Alex Rivera", skills: ["React", "TypeScript", "Node.js"] },
  { icon: Palette, title: "Graphic Designer", name: "Maya Chen", skills: ["Illustration", "Figma", "Branding"] },
  { icon: Camera, title: "Photographer", name: "Jordan Blake", skills: ["Portrait", "Lightroom", "Composition"] },
  { icon: Film, title: "Video Editor", name: "Sam Patel", skills: ["After Effects", "Premiere", "Motion Graphics"] },
];

const steps = [
  { icon: Users, title: "Create Profile", desc: "Sign up and list the skills you can teach and want to learn." },
  { icon: Repeat, title: "Request Swap", desc: "Find someone with complementary skills and send a swap request." },
  { icon: Sprout, title: "Grow Together", desc: "Complete swaps, rate each other, and build your skill garden." },
];

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      {/* Hero */}
      <section className="relative overflow-hidden py-24 md:py-32">
        {/* Blobs */}
        <div className="absolute top-10 left-10 w-64 h-64 rounded-full bg-primary/10 blur-3xl animate-float" />
        <div className="absolute bottom-10 right-10 w-80 h-80 rounded-full bg-secondary/10 blur-3xl animate-float-delayed" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 rounded-full bg-highlight/10 blur-3xl" />

        <div className="container mx-auto px-4 relative z-10 text-center">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="font-heading text-5xl md:text-7xl font-bold mb-6 leading-tight"
          >
            Swap Skills.{" "}
            <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              Grow Together.
            </span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-10"
          >
            A creative community where people teach, learn, and collaborate.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <Link to="/register">
              <Button size="lg" className="rounded-2xl text-base px-8 gap-2">
                Start Swapping <ArrowRight className="w-4 h-4" />
              </Button>
            </Link>
            <Link to="/login">
              <Button size="lg" variant="outline" className="rounded-2xl text-base px-8">
                Explore Skills
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 bg-card">
        <div className="container mx-auto px-4">
          <motion.h2
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            custom={0}
            variants={fadeUp}
            className="font-heading text-3xl md:text-4xl font-bold text-center mb-16"
          >
            How It Works
          </motion.h2>
          <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            {steps.map((step, i) => (
              <motion.div
                key={step.title}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                custom={i + 1}
                variants={fadeUp}
                className="text-center"
              >
                <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto mb-4">
                  <step.icon className="w-8 h-8 text-primary" />
                </div>
                <h3 className="font-heading text-xl font-semibold mb-2">{step.title}</h3>
                <p className="text-muted-foreground text-sm">{step.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Skills */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <motion.h2
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            custom={0}
            variants={fadeUp}
            className="font-heading text-3xl md:text-4xl font-bold text-center mb-16"
          >
            Featured Skills
          </motion.h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredSkills.map((skill, i) => (
              <motion.div
                key={skill.title}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                custom={i + 1}
                variants={fadeUp}
              >
                <Card className="rounded-2xl border-border/50 hover-lift cursor-pointer">
                  <CardContent className="p-6 text-center">
                    <div className="w-14 h-14 rounded-2xl bg-secondary/10 flex items-center justify-center mx-auto mb-4">
                      <skill.icon className="w-7 h-7 text-secondary" />
                    </div>
                    <h3 className="font-heading font-semibold mb-1">{skill.title}</h3>
                    <p className="text-sm text-muted-foreground mb-3">{skill.name}</p>
                    <div className="flex flex-wrap gap-1.5 justify-center">
                      {skill.skills.map((s) => (
                        <span key={s} className="text-xs bg-accent/10 text-accent px-2.5 py-1 rounded-full font-medium">
                          {s}
                        </span>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* AI SkillMentor */}
      <section className="py-20 bg-card">
        <div className="container mx-auto px-4 max-w-3xl text-center">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            custom={0}
            variants={fadeUp}
          >
            <div className="w-16 h-16 rounded-2xl bg-secondary/10 flex items-center justify-center mx-auto mb-6">
              <Bot className="w-8 h-8 text-secondary" />
            </div>
            <h2 className="font-heading text-3xl md:text-4xl font-bold mb-4">Meet SkillMentor</h2>
            <p className="text-muted-foreground mb-8 max-w-lg mx-auto">
              Your AI-powered assistant that helps you find the perfect skill swap and guides your learning journey.
            </p>
            {/* Demo chat bubble */}
            <div className="bg-background rounded-2xl p-6 max-w-md mx-auto text-left space-y-3">
              <div className="bg-muted rounded-2xl px-4 py-2.5 text-sm w-fit">
                Hi 👋 I'm SkillMentor. What skill would you like to learn?
              </div>
              <div className="bg-primary text-primary-foreground rounded-2xl px-4 py-2.5 text-sm w-fit ml-auto">
                I want to learn graphic design!
              </div>
              <div className="bg-muted rounded-2xl px-4 py-2.5 text-sm w-fit">
                Great choice! I found 3 designers looking to learn your skills. Want me to suggest a swap? 🎨
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Index;
