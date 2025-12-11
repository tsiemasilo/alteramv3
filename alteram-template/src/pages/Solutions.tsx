import { motion } from "framer-motion";
import { ArrowRight, Layers, RefreshCw, LineChart, Shield, Cpu, GitBranch, CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";

const Solutions = () => {
  const solutions = [
    {
      icon: <Layers className="h-10 w-10" />,
      title: "End-to-End ICT Solutions",
      description: "Comprehensive technology solutions that cover your entire IT ecosystem. From infrastructure to applications, we provide seamless integration across all layers.",
      benefits: [
        "Complete technology stack management",
        "Unified vendor management",
        "Reduced complexity and costs",
        "Improved system reliability"
      ]
    },
    {
      icon: <GitBranch className="h-10 w-10" />,
      title: "Technology Integration",
      description: "Connect disparate systems and applications to create a unified, efficient technology environment. Our integration solutions enable seamless data flow and process automation.",
      benefits: [
        "API development and management",
        "Legacy system modernization",
        "Real-time data synchronization",
        "Third-party integrations"
      ]
    },
    {
      icon: <RefreshCw className="h-10 w-10" />,
      title: "Digital Transformation Planning",
      description: "Strategic roadmaps for your digital transformation journey. We help you navigate change, adopt new technologies, and achieve sustainable growth.",
      benefits: [
        "Digital maturity assessment",
        "Technology roadmap development",
        "Change management support",
        "Innovation workshops"
      ]
    }
  ];

  const additionalSolutions = [
    {
      icon: <LineChart className="h-6 w-6" />,
      title: "Business Process Optimization",
      description: "Streamline operations and improve efficiency with process automation and optimization."
    },
    {
      icon: <Shield className="h-6 w-6" />,
      title: "Cybersecurity Solutions",
      description: "Protect your business with comprehensive security solutions and risk management."
    },
    {
      icon: <Cpu className="h-6 w-6" />,
      title: "AI & Automation",
      description: "Leverage artificial intelligence and automation to drive innovation and efficiency."
    }
  ];

  return (
    <div className="min-h-screen">
      <Navigation />
      
      <section className="py-20 pt-32 bg-gradient-moving-dark">
        <div className="container mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold text-white mb-6">
              Our Solutions
            </h1>
            <p className="text-lg md:text-xl text-gray-300 max-w-2xl mx-auto">
              Innovative technology solutions designed to transform your business and drive sustainable growth.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="space-y-16">
            {solutions.map((solution, index) => (
              <motion.div
                key={solution.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                viewport={{ once: true }}
                className={`grid lg:grid-cols-2 gap-12 items-center ${
                  index % 2 === 1 ? "lg:flex-row-reverse" : ""
                }`}
              >
                <div className={index % 2 === 1 ? "lg:order-2" : ""}>
                  <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mb-6 text-primary">
                    {solution.icon}
                  </div>
                  <h2 className="text-3xl font-display font-bold mb-4">{solution.title}</h2>
                  <p className="text-muted-foreground mb-6">{solution.description}</p>
                  <ul className="space-y-3">
                    {solution.benefits.map((benefit) => (
                      <li key={benefit} className="flex items-start gap-3">
                        <CheckCircle className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                        <span>{benefit}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className={`p-8 rounded-2xl bg-gradient-moving-light ${index % 2 === 1 ? "lg:order-1" : ""}`}>
                  <div className="aspect-video rounded-xl bg-card border border-border flex items-center justify-center">
                    <div className="text-primary opacity-50">
                      {solution.icon}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-muted">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl font-display font-bold mb-4">Additional Solutions</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Complementary solutions to enhance your digital capabilities.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {additionalSolutions.map((solution, index) => (
              <motion.div
                key={solution.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="p-6 rounded-xl bg-card border border-border hover-lift text-center"
              >
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4 text-primary">
                  {solution.icon}
                </div>
                <h3 className="text-lg font-display font-semibold mb-2">{solution.title}</h3>
                <p className="text-muted-foreground text-sm">{solution.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-gradient-moving-dark">
        <div className="container mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl font-display font-bold text-white mb-4">
              Let's Build Your Solution
            </h2>
            <p className="text-gray-400 max-w-2xl mx-auto mb-8">
              Every business is unique. Contact us to discuss how we can create a customized solution for your specific needs.
            </p>
            <Button asChild size="lg" className="bg-gradient-moving shimmer-effect">
              <Link to="/contact">
                Get in Touch <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Solutions;
