import { motion } from "framer-motion";
import { ArrowRight, Monitor, Headphones, MessageSquare, BarChart3, Settings, Cloud } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";

const Services = () => {
  const services = [
    {
      icon: <Monitor className="h-8 w-8" />,
      title: "ICT Consulting",
      description: "Strategic technology consulting to align your IT infrastructure with business objectives. We analyze, plan, and implement solutions that drive digital transformation.",
      features: [
        "Technology Strategy Development",
        "Digital Transformation Roadmap",
        "IT Infrastructure Assessment",
        "System Architecture Design"
      ]
    },
    {
      icon: <Headphones className="h-8 w-8" />,
      title: "Managed Services",
      description: "Comprehensive IT management and support services that ensure your systems run smoothly, securely, and efficiently around the clock.",
      features: [
        "24/7 IT Support & Monitoring",
        "Infrastructure Management",
        "Security Operations",
        "Performance Optimization"
      ]
    },
    {
      icon: <MessageSquare className="h-8 w-8" />,
      title: "Omni-Channel CRM Solutions",
      description: "Unified customer relationship management across all touchpoints. Create seamless customer experiences with our integrated CRM platforms.",
      features: [
        "Multi-Channel Integration",
        "Customer Journey Mapping",
        "Sales Automation",
        "Customer Service Excellence"
      ]
    },
    {
      icon: <BarChart3 className="h-8 w-8" />,
      title: "Data Management & Analytics",
      description: "Transform raw data into actionable insights. Our data solutions help you make informed decisions and uncover new business opportunities.",
      features: [
        "Business Intelligence",
        "Data Warehousing",
        "Predictive Analytics",
        "Real-time Reporting"
      ]
    },
    {
      icon: <Cloud className="h-8 w-8" />,
      title: "Cloud Solutions",
      description: "Modernize your infrastructure with secure, scalable cloud solutions. We help you migrate, manage, and optimize cloud environments.",
      features: [
        "Cloud Migration",
        "Hybrid Cloud Solutions",
        "Cloud Security",
        "Cost Optimization"
      ]
    },
    {
      icon: <Settings className="h-8 w-8" />,
      title: "SAP Services",
      description: "Expert SAP implementation and support from our dedicated competency centre. End-to-end SAP solutions for enterprise-grade operations.",
      features: [
        "SAP Implementation",
        "SAP Support & Maintenance",
        "SAP Integration",
        "SAP Training"
      ]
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
              Our Services
            </h1>
            <p className="text-lg md:text-xl text-gray-300 max-w-2xl mx-auto">
              Comprehensive ICT solutions tailored to meet your unique business needs and drive digital transformation.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="p-8 rounded-xl bg-card border border-border hover-lift"
              >
                <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center mb-6 text-primary">
                  {service.icon}
                </div>
                <h3 className="text-xl font-display font-semibold mb-4">
                  {service.title}
                </h3>
                <p className="text-muted-foreground mb-6">
                  {service.description}
                </p>
                <ul className="space-y-2">
                  {service.features.map((feature) => (
                    <li key={feature} className="flex items-center gap-2 text-sm">
                      <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                      <span className="text-muted-foreground">{feature}</span>
                    </li>
                  ))}
                </ul>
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
            <h2 className="text-3xl font-display font-bold mb-4">Our Approach</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              We follow a proven methodology to ensure successful delivery of every project.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-4 gap-8 max-w-5xl mx-auto">
            {[
              { step: "01", title: "Discover", description: "Understanding your business needs and challenges" },
              { step: "02", title: "Design", description: "Creating tailored solutions that address your requirements" },
              { step: "03", title: "Deliver", description: "Implementing solutions with precision and efficiency" },
              { step: "04", title: "Support", description: "Ongoing maintenance and continuous improvement" }
            ].map((item, index) => (
              <motion.div
                key={item.step}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="text-center"
              >
                <div className="text-4xl font-display font-bold text-primary mb-4">{item.step}</div>
                <h3 className="text-lg font-display font-semibold mb-2">{item.title}</h3>
                <p className="text-muted-foreground text-sm">{item.description}</p>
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
              Ready to Get Started?
            </h2>
            <p className="text-gray-400 max-w-2xl mx-auto mb-8">
              Contact us today to discuss how our services can help transform your business.
            </p>
            <Button asChild size="lg" className="bg-gradient-moving shimmer-effect">
              <Link to="/contact">
                Contact Us <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Services;
