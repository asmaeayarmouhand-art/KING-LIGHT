import { motion } from 'motion/react';

const projects = [
  {
    title: "D'Lorenzo Ice Cream Shop",
    description: "Integral electrical and lighting installation and maintenance.",
    image: "https://miletoinstalaciones.com/wp-content/uploads/2022/10/img2.jpg"
  },
  {
    title: "Solar Panels (Residential)",
    description: "Solar panel installation in a private home in Alhaurín de la Torre.",
    image: "https://miletoinstalaciones.com/wp-content/uploads/2022/10/img4.jpg"
  },
  {
    title: "Airport of Málaga",
    description: "Lighting and video surveillance cameras at Málaga Airport.",
    image: "https://miletoinstalaciones.com/wp-content/uploads/2022/10/img1.jpg"
  },
  {
    title: "Construction Company",
    description: "Integral electrical supply installation in a housing block in Málaga.",
    image: "https://miletoinstalaciones.com/wp-content/uploads/2022/11/instalador-electricista-autorizado-malaga.jpeg"
  },
  {
    title: "Industrial Warehouse",
    description: "Lighting upgrade in two industrial warehouses in Marbella.",
    image: "https://miletoinstalaciones.com/wp-content/uploads/2022/11/20221108_083126.jpg"
  },
  {
    title: "Private Residence",
    description: "Low voltage electrical network and supply point assembly in a rural house.",
    image: "https://miletoinstalaciones.com/wp-content/uploads/2022/10/img6.jpg"
  }
];

export default function Portfolio() {
  return (
    <section id="projects" className="py-24 bg-white">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <span className="text-primary font-bold uppercase tracking-widest text-sm mb-4 block">Portfolio</span>
          <h2 className="text-4xl font-display">A Sample of Our Work</h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div 
              key={project.title}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group relative overflow-hidden rounded-3xl aspect-[4/3] shadow-lg"
            >
              <img 
                src={project.image} 
                alt={project.title} 
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/90 via-slate-900/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-8">
                <h4 className="text-white text-xl font-bold mb-2">{project.title}</h4>
                <p className="text-slate-200 text-sm">{project.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
