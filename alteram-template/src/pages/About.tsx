import { motion } from "framer-motion";
import { Target, Eye, Zap, Shield, Users, Globe } from "lucide-react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";

const About = () => {
  const differentiators = [
    {
      icon: <Zap className="h-6 w-6" />,
      title: "SAP Competency Centre",
      description: "Expert SAP solutions and implementation services for enterprise-grade systems."
    },
    {
      icon: <Shield className="h-6 w-6" />,
      title: "Proactive Services Approach",
      description: "We anticipate challenges and address them before they impact your business."
    },
    {
      icon: <Globe className="h-6 w-6" />,
      title: "Domain Agnostic Solutions",
      description: "Our solutions adapt to any industry, bringing versatility to every project."
    },
    {
      icon: <Users className="h-6 w-6" />,
      title: "Flexible Operating Model",
      description: "Scalable partnerships that grow and evolve with your business needs."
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
              About Alteram Solutions
            </h1>
            <p className="text-lg md:text-xl text-gray-300 max-w-2xl mx-auto">
              Your strategic partner for ICT services, delivering innovative solutions that transform businesses.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <h2 className="text-3xl font-display font-bold mb-6">Who We Are</h2>
              <p className="text-muted-foreground mb-4 text-lg">
                Alteram Solutions is a leading strategic partner for ICT services, specializing in managed services, omni-channel CRM solutions, and data management & analytics. With over 1000 dedicated professionals, we are committed to delivering your vision with excellence and innovation.
              </p>
              <p className="text-muted-foreground text-lg">
                We bridge the gap between business challenges and technology solutions, empowering organizations to achieve their goals through cutting-edge digital transformation strategies.
              </p>
            </motion.div>

            <div className="grid md:grid-cols-2 gap-8 mb-16">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6 }}
                viewport={{ once: true }}
                className="p-8 rounded-xl bg-card border border-border"
              >
                <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center mb-4">
                  <Target className="h-7 w-7 text-primary" />
                </div>
                <h3 className="text-2xl font-display font-bold mb-4">Our Mission</h3>
                <p className="text-muted-foreground">
                  To empower businesses through innovative ICT solutions, enabling them to make strategic decisions, access cutting-edge technology, streamline operations, and leverage data-driven insights for sustainable growth.
                </p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6 }}
                viewport={{ once: true }}
                className="p-8 rounded-xl bg-card border border-border"
              >
                <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center mb-4">
                  <Eye className="h-7 w-7 text-primary" />
                </div>
                <h3 className="text-2xl font-display font-bold mb-4">Our Vision</h3>
                <p className="text-muted-foreground">
                  To be the preferred ICT partner for organizations seeking transformative technology solutions, recognized for our commitment to quality, innovation, and customer success across all industries.
                </p>
              </motion.div>
            </div>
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
            <h2 className="text-3xl font-display font-bold mb-4">What Sets Us Apart</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Our unique approach and capabilities make us the ideal partner for your digital transformation journey.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto">
            {differentiators.map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="text-center p-6 bg-card rounded-xl border border-border hover-lift"
              >
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4 text-primary">
                  {item.icon}
                </div>
                <h3 className="text-lg font-display font-semibold mb-2">{item.title}</h3>
                <p className="text-muted-foreground text-sm">
                  {item.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-gradient-moving-dark">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8 text-center">
            {[
              { number: "1000+", label: "Employees" },
              { number: "500+", label: "Projects Completed" },
              { number: "100+", label: "Enterprise Clients" },
              { number: "15+", label: "Years of Experience" }
            ].map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <div className="text-4xl md:text-5xl font-display font-bold text-white mb-2">
                  {stat.number}
                </div>
                <p className="text-gray-400">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default About;
