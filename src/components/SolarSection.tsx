import { motion } from 'motion/react';
import { CheckCircle } from 'lucide-react';

export default function SolarSection() {
  return (
    <section id="solar" className="py-24 bg-white overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center gap-16">
          <div className="flex-1 relative">
            <motion.div 
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="rounded-3xl overflow-hidden shadow-2xl"
            >
              <img 
                src="https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&q=80&w=1200" 
                alt="Solar panels on roof" 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </motion.div>
            <div className="absolute -bottom-6 -right-6 bg-secondary text-white p-8 rounded-2xl shadow-xl hidden lg:block">
              <p className="text-4xl font-bold mb-1">30%</p>
              <p className="text-sm font-semibold uppercase tracking-wider">Average Savings</p>
            </div>
          </div>

          <div className="flex-1">
            <h2 className="text-4xl mb-6">Switch to Clean, Renewable Energy</h2>
            <p className="text-lg text-slate-600 mb-8 leading-relaxed">
              Investing in solar panels is not just about the environment—it's a smart financial decision. 
              Our experts provide a full assessment to ensure you get the best return on investment.
            </p>

            <ul className="space-y-4 mb-10">
              {[
                'Custom system design for maximum efficiency',
                'High-quality Tier 1 solar panels and inverters',
                'Professional installation by certified technicians',
                'Full assistance with grants and incentives',
                'Real-time monitoring via mobile app'
              ].map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <CheckCircle className="w-6 h-6 text-secondary shrink-0" />
                  <span className="text-slate-700 font-medium">{item}</span>
                </li>
              ))}
            </ul>

            <a 
              href="#contact" 
              className="inline-block bg-primary text-white px-8 py-4 rounded-full font-bold hover:bg-blue-800 transition-all"
            >
              Get a Free Solar Quote
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
