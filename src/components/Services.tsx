import { motion } from 'motion/react';
import { Zap, Sun, Wrench, ShieldCheck, Clock, Lightbulb } from 'lucide-react';

const services = [
  {
    title: 'Electrical Installations',
    description: 'From new builds to complete rewiring, we handle all aspects of electrical installation with precision and safety.',
    icon: Zap,
  },
  {
    title: 'Solar Panel Systems',
    description: 'Harness the power of the sun. We design and install high-efficiency solar systems to reduce your energy bills.',
    icon: Sun,
  },
  {
    title: 'Emergency Repairs',
    description: 'Electrical fault? Our 24/7 emergency team is ready to diagnose and fix any issues quickly and safely.',
    icon: Wrench,
  },
  {
    title: 'Maintenance & Safety',
    description: 'Regular inspections and maintenance to ensure your systems are running efficiently and meet all safety standards.',
    icon: ShieldCheck,
  },
  {
    title: 'Smart Home Integration',
    description: 'Modernize your space with smart lighting, climate control, and energy management systems.',
    icon: Clock,
  },
  {
    title: 'Lighting Design',
    description: 'Custom lighting solutions that enhance the aesthetic and functionality of your residential or commercial space.',
    icon: Lightbulb,
  }
];

export default function Services() {
  return (
    <section id="services" className="py-24 bg-slate-50">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-4xl mb-4">Our Core Services</h2>
          <p className="text-slate-600">
            We offer a comprehensive range of electrical services tailored to meet the specific needs of residential and commercial clients.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div 
              key={service.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group p-8 bg-white rounded-2xl shadow-sm hover:shadow-xl transition-all border border-slate-100 hover:-translate-y-2"
            >
              <div className="w-14 h-14 bg-primary/10 rounded-xl flex items-center justify-center mb-6 group-hover:bg-primary group-hover:text-white transition-colors">
                <service.icon className="w-7 h-7" />
              </div>
              <h3 className="text-2xl mb-4 group-hover:text-primary transition-colors">{service.title}</h3>
              <p className="text-slate-600 leading-relaxed">
                {service.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
