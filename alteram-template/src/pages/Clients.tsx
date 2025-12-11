import { motion } from "framer-motion";
import { ArrowRight, Building2, Truck, Landmark, Briefcase, Quote, Handshake, CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";

const Clients = () => {
  const clientCategories = [
    {
      icon: <Landmark className="h-8 w-8" />,
      title: "Government Agencies",
      description: "Trusted by multiple government departments and public sector organizations to deliver secure, compliant ICT solutions."
    },
    {
      icon: <Truck className="h-8 w-8" />,
      title: "Logistics & Transport",
      description: "Partnering with industry leaders like DHL to optimize operations through innovative technology solutions."
    },
    {
      icon: <Building2 className="h-8 w-8" />,
      title: "Enterprise Organizations",
      description: "Supporting large enterprises across various industries with comprehensive ICT services and digital transformation."
    },
    {
      icon: <Briefcase className="h-8 w-8" />,
      title: "Private Sector",
      description: "Empowering businesses of all sizes with scalable technology solutions that drive growth and efficiency."
    }
  ];

  const testimonials = [
    {
      quote: "Alteram Solutions has been instrumental in our digital transformation journey. Their expertise and dedication to quality have helped us achieve remarkable results.",
      author: "Enterprise Client",
      role: "Chief Technology Officer"
    },
    {
      quote: "The team at Alteram truly understands our business needs. Their proactive approach and domain expertise have made them an invaluable partner.",
      author: "Government Agency",
      role: "IT Director"
    },
    {
      quote: "Working with Alteram has streamlined our operations significantly. Their managed services ensure our systems run smoothly 24/7.",
      author: "Logistics Company",
      role: "Operations Manager"
    }
  ];

  const partnershipApproach = [
    {
      title: "Strategic Alignment",
      description: "We align our solutions with your business goals to ensure maximum value and impact."
    },
    {
      title: "Dedicated Teams",
      description: "Experienced professionals assigned to your account for personalized service and support."
    },
    {
      title: "Continuous Innovation",
      description: "We continuously evolve our solutions to keep you ahead of the technology curve."
    },
    {
      title: "Transparent Communication",
      description: "Regular updates and open dialogue to ensure we meet your expectations."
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
              Our Clients
            </h1>
            <p className="text-lg md:text-xl text-gray-300 max-w-2xl mx-auto">
              Trusted by leading organizations across industries to deliver transformative ICT solutions.
            </p>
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
            className="text-center mb-12"
          >
            <h2 className="text-3xl font-display font-bold mb-4">Industries We Serve</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Our domain-agnostic approach allows us to deliver exceptional solutions across diverse industries.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {clientCategories.map((category, index) => (
              <motion.div
                key={category.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="p-6 rounded-xl bg-card border border-border hover-lift text-center"
              >
                <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4 text-primary">
                  {category.icon}
                </div>
                <h3 className="text-xl font-display font-semibold mb-2">{category.title}</h3>
                <p className="text-muted-foreground text-sm">{category.description}</p>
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
            <h2 className="text-3xl font-display font-bold mb-4">What Our Clients Say</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Hear from organizations that have partnered with Alteram Solutions.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="p-8 rounded-xl bg-card border border-border"
              >
                <Quote className="h-8 w-8 text-primary/30 mb-4" />
                <p className="text-muted-foreground mb-6 italic">"{testimonial.quote}"</p>
                <div>
                  <p className="font-semibold">{testimonial.author}</p>
                  <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center max-w-6xl mx-auto">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mb-6">
                <Handshake className="h-8 w-8 text-primary" />
              </div>
              <h2 className="text-3xl font-display font-bold mb-4">Our Partnership Approach</h2>
              <p className="text-muted-foreground mb-8">
                We believe in building long-term partnerships based on trust, transparency, and mutual success. Our flexible operating model adapts to your needs, ensuring we deliver value at every stage of our engagement.
              </p>
              <ul className="space-y-4">
                {partnershipApproach.map((item, index) => (
                  <motion.li
                    key={item.title}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.4, delay: index * 0.1 }}
                    viewport={{ once: true }}
                    className="flex items-start gap-3"
                  >
                    <CheckCircle className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                    <div>
                      <span className="font-semibold">{item.title}:</span>{" "}
                      <span className="text-muted-foreground">{item.description}</span>
                    </div>
                  </motion.li>
                ))}
              </ul>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="p-8 rounded-2xl bg-gradient-moving-light"
            >
              <div className="text-center">
                <div className="text-5xl font-display font-bold text-primary mb-2">100+</div>
                <p className="text-muted-foreground mb-8">Enterprise Clients Served</p>
                <div className="grid grid-cols-2 gap-6">
                  <div className="p-4 rounded-xl bg-card border border-border">
                    <div className="text-2xl font-display font-bold text-foreground">98%</div>
                    <p className="text-sm text-muted-foreground">Client Retention</p>
                  </div>
                  <div className="p-4 rounded-xl bg-card border border-border">
                    <div className="text-2xl font-display font-bold text-foreground">4.9/5</div>
                    <p className="text-sm text-muted-foreground">Satisfaction Score</p>
                  </div>
                </div>
              </div>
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
            <h2 className="text-3xl md:text-4xl font-display font-bold text-white mb-4">
              Become Our Next Success Story
            </h2>
            <p className="text-gray-400 max-w-2xl mx-auto mb-8">
              Join the growing list of organizations that trust Alteram Solutions for their ICT needs.
            </p>
            <Button asChild size="lg" className="bg-gradient-moving shimmer-effect">
              <Link to="/contact">
                Partner With Us <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Clients;
