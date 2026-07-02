import { Landmark, HeartPulse, ShoppingCart, Factory, GraduationCap, Rocket } from "lucide-react";

const industries = [
  { icon: Landmark, label: "Fintech" },
  { icon: HeartPulse, label: "Healthcare" },
  { icon: ShoppingCart, label: "E-commerce" },
  { icon: Factory, label: "Manufacturing" },
  { icon: GraduationCap, label: "EdTech" },
  { icon: Rocket, label: "SaaS" },
];

export default function Industries() {
  return (
    <section id="industries" className="py-20 lg:py-28 bg-background relative overflow-hidden">
      {/* Background ambient lighting */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 -z-10 h-72 w-[500px] rounded-full bg-tertiary-container/5 blur-[100px]" />
      
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight mb-4">
            Industries We Help to Grow
          </h2>
          <div className="w-16 h-1 bg-gradient-to-r from-primary to-tertiary mx-auto rounded-full mb-6" />
          <p className="text-base sm:text-lg text-text-secondary font-medium max-w-2xl mx-auto">
            Expertise across diverse sectors ensuring tailored approaches for every vertical.
          </p>
        </div>

        {/* Industries Grid */}
        <div className="grid grid-cols-2 md:grid-cols-6 gap-6">
          {industries.map((ind, index) => {
            const IconComponent = ind.icon;
            return (
              <div
                key={index}
                className="col-span-1 rounded-xl bg-surface border border-outline-variant/10 p-6 flex flex-col items-center justify-center text-center hover-glow transition-all duration-300 relative group cursor-default"
              >
                <div className="w-12 h-12 rounded-lg bg-primary-container/10 border border-primary-container/20 flex items-center justify-center mb-4 transition-colors duration-300 group-hover:bg-primary-container/20">
                  <IconComponent className="w-6 h-6 text-primary group-hover:text-tertiary transition-colors duration-300" strokeWidth={2} />
                </div>
                <span className="text-sm font-bold text-white tracking-wide group-hover:text-primary transition-colors duration-300">
                  {ind.label}
                </span>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
