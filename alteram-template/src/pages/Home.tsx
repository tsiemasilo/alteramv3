import { motion } from "framer-motion";
import { ArrowRight, Users, Target, Lightbulb, Heart, CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";

const Home = () => {
  const values = [
    {
      icon: <Target className="h-8 w-8" />,
      title: "Customer Focused",
      description: "We prioritize your needs and work closely with you to deliver tailored solutions that drive real business value."
    },
    {
      icon: <CheckCircle className="h-8 w-8" />,
      title: "Quality",
      description: "Excellence is our standard. We deliver high-quality solutions that meet and exceed expectations."
    },
    {
      icon: <Lightbulb className="h-8 w-8" />,
      title: "Innovation",
      description: "We embrace cutting-edge technologies and creative approaches to solve complex business challenges."
    },
    {
      icon: <Heart className="h-8 w-8" />,
      title: "People Centric",
      description: "With 1000+ employees, our team is our greatest asset. We invest in people to deliver exceptional results."
    }
  ];

  const whyAlteram = [
    "SAP Competency Centre for enterprise solutions",
    "Proactive services approach that anticipates your needs",
    "Domain agnostic solutions that adapt to any industry",
    "Flexible operating model for scalable partnerships"
  ];

  const benefits = [
    {
      title: "Strategic Decisions",
      description: "Make informed choices backed by data and expert insights"
    },
    {
      title: "Cutting-Edge Technology",
      description: "Access the latest innovations in ICT and digital transformation"
    },
    {
      title: "Streamlined Operations",
      description: "Optimize your processes for maximum efficiency and productivity"
    },
    {
      title: "Data-Driven Decisions",
      description: "Leverage analytics to guide your business strategy"
    }
  ];

  return (
    <div className="min-h-screen">
      <Navigation />
      
      <section className="relative min-h-screen flex items-center justify-center bg-gradient-moving-dark overflow-hidden pt-16">
        <div className="container mx-auto px-4 text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-display font-bold text-white mb-6">
              <span className="gradient-text animate-gradient-wave">
                Alteram Solutions
              </span>
            </h1>
            <p className="text-2xl md:text-3xl text-gray-300 max-w-3xl mx-auto mb-4 font-display">
              Your vision <span className="text-primary font-bold">DELIVERED</span>
            </p>
            <p className="text-lg md:text-xl text-gray-400 max-w-2xl mx-auto mb-8">
              Your strategic partner for ICT services, managed services, omni-channel CRM solutions, and data management & analytics.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                asChild
                size="lg"
                className="bg-gradient-moving text-white hover:opacity-90 shimmer-effect"
              >
                <Link to="/contact">
                  Get Started <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
              <Button
                asChild
                variant="outline"
                size="lg"
                className="border-white/30 text-white hover:bg-white/10"
              >
                <Link to="/about">Learn More</Link>
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-display font-bold mb-4">
              Our Core Values
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              The principles that guide everything we do at Alteram Solutions.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="p-6 rounded-xl bg-card border border-border hover-lift text-center"
              >
                <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4 text-primary">
                  {value.icon}
                </div>
                <h3 className="text-xl font-display font-semibold mb-2">
                  {value.title}
                </h3>
                <p className="text-muted-foreground text-sm">
                  {value.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-muted">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl md:text-4xl font-display font-bold mb-6">
                Why Choose Alteram?
              </h2>
              <p className="text-muted-foreground mb-8">
                We are your strategic partner in digital transformation. Our expertise spans across industries, delivering customized ICT solutions that drive growth and efficiency.
              </p>
              <ul className="space-y-4">
                {whyAlteram.map((item, index) => (
                  <motion.li
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.4, delay: index * 0.1 }}
                    viewport={{ once: true }}
                    className="flex items-start gap-3"
                  >
                    <CheckCircle className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                    <span className="text-foreground">{item}</span>
                  </motion.li>
                ))}
              </ul>
              <Button asChild className="mt-8 bg-gradient-moving shimmer-effect">
                <Link to="/services">
                  Explore Our Services <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="grid grid-cols-2 gap-4"
            >
              {benefits.map((benefit, index) => (
                <div
                  key={index}
                  className="p-6 rounded-xl bg-card border border-border hover-lift"
                >
                  <h4 className="font-display font-semibold mb-2">{benefit.title}</h4>
                  <p className="text-sm text-muted-foreground">{benefit.description}</p>
                </div>
              ))}
            </motion.div>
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
            <div className="flex items-center justify-center gap-2 mb-4">
              <Users className="h-8 w-8 text-primary" />
              <span className="text-4xl font-display font-bold text-white">1000+</span>
            </div>
            <p className="text-gray-300 text-xl mb-8">
              Dedicated professionals ready to deliver your vision
            </p>
            <h2 className="text-3xl md:text-4xl font-display font-bold text-white mb-4">
              Ready to Transform Your Business?
            </h2>
            <p className="text-gray-400 max-w-2xl mx-auto mb-8">
              Partner with Alteram Solutions and unlock the full potential of your digital transformation journey.
            </p>
            <Button asChild size="lg" className="bg-gradient-moving shimmer-effect">
              <Link to="/contact">
                Contact Us Today <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Home;
