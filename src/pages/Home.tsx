import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Mic, MessageSquare, Scale, BookOpen, Users, FileText } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import heroImage from "@/assets/hero-legal.jpg";

const Home = () => {
  const features = [
    {
      icon: MessageSquare,
      title: "AI Legal Chatbot",
      description: "Get instant answers to your legal questions through our intelligent AI assistant.",
      link: "/chatbot",
    },
    {
      icon: Users,
      title: "Find a Lawyer",
      description: "Connect with qualified lawyers across Pakistan for professional consultation.",
      link: "/find-lawyer",
    },
    {
      icon: BookOpen,
      title: "Law Library",
      description: "Access comprehensive Pakistan legal codes with AI-powered explanations.",
      link: "/law-library",
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-28">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
              className="space-y-8"
            >
              <h1 className="text-5xl lg:text-6xl font-bold leading-tight">
                Your Voice.
                <br />
                <span className="text-primary">Your Rights.</span>
                <br />
                Answered.
              </h1>

              <p className="text-lg text-muted-foreground max-w-xl">
                Access instant legal assistance through AI-powered voice and text. Connect with
                lawyers, explore Pakistan's law library, and manage your legal matters—all in one place.
              </p>

              <div className="flex flex-col sm:flex-row gap-4">
                <Link to="/chatbot">
                  <Button className="btn-primary text-base px-8 py-6 rounded-xl flex items-center gap-2">
                    <Mic className="h-5 w-5" />
                    Speak Now
                  </Button>
                </Link>
                <Link to="/chatbot">
                  <Button
                    variant="outline"
                    className="text-base px-8 py-6 rounded-xl border-primary text-primary hover:bg-accent flex items-center gap-2"
                  >
                    <MessageSquare className="h-5 w-5" />
                    Type Your Question
                  </Button>
                </Link>
              </div>

              <div className="flex items-center gap-6 text-sm text-muted-foreground pt-4">
                <div className="flex items-center gap-2">
                  <div className="h-2 w-2 bg-primary rounded-full" />
                  <span>Free to Start</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="h-2 w-2 bg-primary rounded-full" />
                  <span>AI-Powered</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="h-2 w-2 bg-primary rounded-full" />
                  <span>Secure & Private</span>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="relative"
            >
              <img
                src={heroImage}
                alt="Legal assistance illustration"
                className="rounded-2xl shadow-lg w-full"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold mb-4">How We Help You</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Access comprehensive legal services through our modern platform designed for Pakistan's legal system.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <Link to={feature.link}>
                  <div className="bg-card p-8 rounded-2xl shadow-sm hover:shadow-md transition-all duration-300 hover:-translate-y-1 h-full border border-border">
                    <div className="h-14 w-14 rounded-xl bg-primary/10 flex items-center justify-center mb-6">
                      <feature.icon className="h-7 w-7 text-primary" />
                    </div>
                    <h3 className="text-xl font-semibold mb-3">{feature.title}</h3>
                    <p className="text-muted-foreground">{feature.description}</p>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-primary rounded-3xl p-12 text-center"
          >
            <Scale className="h-16 w-16 text-primary-foreground mx-auto mb-6" />
            <h2 className="text-3xl lg:text-4xl font-bold text-primary-foreground mb-4">
              Ready to Get Started?
            </h2>
            <p className="text-lg text-primary-foreground/90 mb-8 max-w-2xl mx-auto">
              Join thousands of users who trust Voice to Law for their legal needs.
            </p>
            <Link to="/signup">
              <Button
                size="lg"
                className="bg-background text-primary hover:bg-background/90 text-base px-8 py-6 rounded-xl"
              >
                Create Free Account
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Home;
