import { cn } from "../lib/utlis";
import {
  IconAdjustmentsBolt,
  IconCloud,
  IconCurrencyDollar,
  IconEaseInOut,
  IconHeart,
  IconHelp,
  IconRouteAltLeft,
  IconTerminal2,
} from "@tabler/icons-react";

export function FeaturesSectionDemo() {
  const features = [
    {
      title: "Built for developers",
      description:
        "Built for engineers, developers, dreamers, thinkers and doers.",
      icon: <IconTerminal2 size={32} />,
    },
    {
      title: "Ease of use",
      description:
        "It's as easy as using an Apple, and as expensive as buying one.",
      icon: <IconEaseInOut size={32} />,
    },
    {
      title: "Pricing like no other",
      description:
        "Our prices are best in the market. No cap, no lock, no credit card required.",
      icon: <IconCurrencyDollar size={32} />,
    },
    {
      title: "100% Uptime guarantee",
      description: "We just cannot be taken down by anyone.",
      icon: <IconCloud size={32} />,
    },
    {
      title: "Multi-tenant Architecture",
      description: "You can simply share passwords instead of buying new seats.",
      icon: <IconRouteAltLeft size={32} />,
    },
    {
      title: "24/7 Customer Support",
      description:
        "We are available a 100% of the time. At least our AI Agents are.",
      icon: <IconHelp size={32} />,
    },
    {
      title: "Money back guarantee",
      description:
        "If you don’t like FaiDev, we will convince you to like us.",
      icon: <IconAdjustmentsBolt size={32} />,
    },
    {
      title: "And everything else",
      description: "I just ran out of copy ideas. Accept my sincere apologies.",
      icon: <IconHeart size={32} />,
    },
  ];

  return (
    <section className="relative z-10 py-16 bg-white dark:bg-neutral-950">
      <h2 className="text-3xl md:text-4xl font-bold text-center text-neutral-800 dark:text-neutral-100 mb-12">
        Powerful Features You’ll Love
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto px-6">
        {features.map((feature, index) => (
          <Feature key={feature.title} {...feature} index={index} />
        ))}
      </div>
    </section>
  );
}

const Feature = ({ title, description, icon, index }) => {
  return (
    <div
      className={cn(
        "flex flex-col items-center text-center border border-neutral-200 dark:border-neutral-800 rounded-2xl p-8 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg group bg-white dark:bg-neutral-900"
      )}
    >
      <div className="mb-4 text-orange-500">{icon}</div>

      <h3 className="text-lg md:text-xl font-semibold text-neutral-800 dark:text-neutral-100 mb-2">
        {title}
      </h3>

      <p className="text-sm md:text-base text-neutral-600 dark:text-neutral-400 leading-relaxed">
        {description}
      </p>

      <div className="w-16 h-1 bg-orange-500 mt-4 opacity-0 group-hover:opacity-100 transition-all duration-300 rounded-full"></div>
    </div>
  );
};
