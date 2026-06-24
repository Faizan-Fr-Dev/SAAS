import { cn } from "../lib/utlis";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { useNavigate } from "react-router-dom"; // ✅ import navigation

export const HoverEffect = ({ className }) => {
  const [hoveredIndex, setHoveredIndex] = useState(null);
  const navigate = useNavigate();

  // Pricing content
  const items = [
    {
      id: "basic", // ✅ unique id for URL
      title: "Basic Plan",
      price: "$19/month",
      features: [
        "1 Website",
        "Basic SEO Optimization",
        "Standard Support",
        "Free SSL Certificate",
      ],
    },
    {
      id: "pro",
      title: "Pro Plan",
      price: "$49/month",
      features: [
        "Up to 5 Websites",
        "Advanced SEO & Speed Optimization",
        "Priority Support",
        "Monthly Reports",
      ],
    },
    {
      id: "enterprise",
      title: "Enterprise Plan",
      price: "$99/month",
      features: [
        "Unlimited Websites",
        "Custom Integrations",
        "24/7 Premium Support",
        "Dedicated Account Manager",
      ],
    },
  ];

  // ✅ Function to handle navigation with plan id in URL
  const handleChoosePlan = (planId) => {
    navigate(`/checkout/${planId}`);
  };

  return (
    <section className="relative min-h-screen w-full bg-transparent flex flex-col justify-center items-center px-6 py-20 text-white overflow-hidden">
      <div className="text-center mb-16 z-20">
        <h2 className="text-4xl md:text-5xl font-bold mb-3">Our Pricing Plans</h2>
        <p className="text-zinc-400 text-base md:text-lg">
          Choose the perfect plan for your website needs
        </p>
      </div>

      <div
        className={cn(
          "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl w-full z-20",
          className
        )}
      >
        {items.map((item, idx) => (
          <a
            key={idx}
            className="relative group block p-2 h-full w-full"
            onMouseEnter={() => setHoveredIndex(idx)}
            onMouseLeave={() => setHoveredIndex(null)}
          >
            <AnimatePresence>
              {hoveredIndex === idx && (
                <motion.span
                  className="absolute inset-0 h-full w-full bg-neutral-200/10 dark:bg-white/10 block rounded-3xl"
                  layoutId="hoverBackground"
                  initial={{ opacity: 0 }}
                  animate={{
                    opacity: 1,
                    transition: { duration: 0.2 },
                  }}
                  exit={{
                    opacity: 0,
                    transition: { duration: 0.2 },
                  }}
                />
              )}
            </AnimatePresence>

            <Card>
              <CardTitle>{item.title}</CardTitle>
              <CardPrice>{item.price}</CardPrice>

              <ul className="text-zinc-400 text-sm mt-6 space-y-3 text-center">
                {item.features.map((feature, fIdx) => (
                  <li
                    key={fIdx}
                    className="hover:text-orange-400 transition-all duration-200"
                  >
                    • {feature}
                  </li>
                ))}
              </ul>

              <div className="mt-8 text-center">
                <button
                  className="bg-orange-500 text-white font-semibold px-6 py-2 rounded-xl hover:bg-orange-600 transition-all"
                  onClick={() => handleChoosePlan(item.id)} // ✅ navigate with plan id
                >
                  Choose Plan
                </button>
              </div>
            </Card>
          </a>
        ))}
      </div>
    </section>
  );
};

export const Card = ({ className, children }) => {
  return (
    <div
      className={cn(
        "rounded-3xl h-[460px] w-full p-6 overflow-hidden bg-zinc-900 border border-neutral-700 hover:border-orange-500 transition-all relative shadow-lg",
        className
      )}
    >
      <div className="flex flex-col justify-between h-full">{children}</div>
    </div>
  );
};

export const CardTitle = ({ className, children }) => {
  return (
    <h4
      className={cn(
        "text-white text-2xl font-bold tracking-wide text-center mt-4",
        className
      )}
    >
      {children}
    </h4>
  );
};

export const CardPrice = ({ className, children }) => {
  return (
    <p
      className={cn(
        "text-orange-400 text-3xl font-extrabold text-center mt-4",
        className
      )}
    >
      {children}
    </p>
  );
};
