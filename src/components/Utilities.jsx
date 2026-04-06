import {
  GlassWaterIcon,
  Waves,
  PlugZap,
  Wifi,
  Road,
  Lightbulb,
  Flame,
  CheckCircle2
} from "lucide-react";

const utilities = [
  { name: "Water Supply", icon: GlassWaterIcon },
  { name: "Underground Sewerage", icon: Waves },
  { name: "Electricity", icon: PlugZap },
  { name: "High Speed Internet", icon: Wifi },
  { name: "Wide Roads", icon: Road },
  { name: "Street Lighting", icon: Lightbulb },
  { name: "Gas Pipeline", icon: Flame },
  { name: "Storm Water Drainage", icon: CheckCircle2 }
];

const Utilities = () => {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">

      <div className="text-center mb-12">
        <h2 className="text-3xl md:text-4xl font-bold">
          Project Utilities
        </h2>
        <p className="text-gray-600 mt-2">
          Modern infrastructure and utilities available in the project
        </p>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6">

        {utilities.map((item, index) => {
          const Icon = item.icon;

          return (
            <div
              key={index}
              className="flex flex-col items-center justify-center
              bg-white rounded-xl p-6 shadow-sm border
              hover:shadow-lg hover:-translate-y-2
              transition-all duration-300 group"
            >
              <Icon
                className="h-12 w-12 text-emerald-500 mb-3
                group-hover:scale-110 transition"
              />

              <span className="text-gray-700 font-medium text-center">
                {item.name}
              </span>
            </div>
          );
        })}

      </div>
    </section>
  );
};

export default Utilities;