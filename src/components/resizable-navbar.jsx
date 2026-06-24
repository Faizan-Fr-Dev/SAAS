"use client";;
import { cn } from "../lib/utlis";
import { IconMenu2, IconX } from "@tabler/icons-react";
import {
  motion,
  AnimatePresence,
  useScroll,
  useMotionValueEvent,
} from "motion/react";

import React, { useRef, useState } from "react";


export const Navbar = ({
  children,
  className
}) => {
  const ref = useRef(null);
  const { scrollY } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const [visible, setVisible] = useState(false);

  useMotionValueEvent(scrollY, "change", (latest) => {
    if (latest > 100) {
      setVisible(true);
    } else {
      setVisible(false);
    }
  });

  return (
    <motion.div
      ref={ref}
      // IMPORTANT: Change this to class of `fixed` if you want the navbar to be fixed
      className={cn("sticky inset-x-0 top-20 z-40 w-full bg-black", className)}>
      {React.Children.map(children, (child) =>
        React.isValidElement(child)
          ? React.cloneElement(child, { visible })
          : child)}
    </motion.div>
  );
};

export const NavBody = ({
  children,
  className,
  visible
}) => {
  return (
    <motion.div
      animate={{
        backdropFilter: visible ? "blur(10px)" : "none",
        boxShadow: visible
          ? "0 0 24px rgba(34, 42, 53, 0.06), 0 1px 1px rgba(0, 0, 0, 0.05), 0 0 0 1px rgba(34, 42, 53, 0.04), 0 0 4px rgba(34, 42, 53, 0.08), 0 16px 68px rgba(47, 48, 55, 0.05), 0 1px 0 rgba(255, 255, 255, 0.1) inset"
          : "none",
        width: visible ? "40%" : "100%",
        y: visible ? 20 : 0,
      }}
      transition={{
        type: "spring",
        stiffness: 200,
        damping: 50,
      }}
      style={{
        minWidth: "800px",
      }}
      className={cn(
        "relative z-[60] mx-auto hidden w-full max-w-7xl flex-row items-center justify-between self-start rounded-full bg-transparent px-4 py-2 lg:flex dark:bg-transparent",
        visible && "bg-white/80 dark:bg-neutral-950/80",
        className
      )}>
      {children}
    </motion.div>
  );
};

export const NavItems = ({
  items,
  className,
  onItemClick
}) => {
  const [hovered, setHovered] = useState(null);

  return (
    <motion.div
      onMouseLeave={() => setHovered(null)}
      className={cn(
        "absolute inset-0 hidden flex-1 flex-row items-center justify-center space-x-2 text-sm font-medium text-zinc-600 transition duration-200 hover:text-zinc-800 lg:flex lg:space-x-2",
        className
      )}>
      {items.map((item, idx) => (
        <a
          onMouseEnter={() => setHovered(idx)}
          onClick={onItemClick}
          className="relative px-4 py-2 text-neutral-600 dark:text-neutral-300"
          key={`link-${idx}`}
          href={item.link}>
          {hovered === idx && (
            <motion.div
              layoutId="hovered"
              className="absolute inset-0 h-full w-full rounded-full bg-gray-100 dark:bg-neutral-800" />
          )}
          <span className="relative z-20">{item.name}</span>
        </a>
      ))}
    </motion.div>
  );
};

export const MobileNav = ({
  children,
  className,
  visible
}) => {
  return (
    <motion.div
      animate={{
        backdropFilter: visible ? "blur(10px)" : "none",
        boxShadow: visible
          ? "0 0 24px rgba(34, 42, 53, 0.06), 0 1px 1px rgba(0, 0, 0, 0.05), 0 0 0 1px rgba(34, 42, 53, 0.04), 0 0 4px rgba(34, 42, 53, 0.08), 0 16px 68px rgba(47, 48, 55, 0.05), 0 1px 0 rgba(255, 255, 255, 0.1) inset"
          : "none",
        width: visible ? "90%" : "100%",
        paddingRight: visible ? "12px" : "0px",
        paddingLeft: visible ? "12px" : "0px",
        borderRadius: visible ? "4px" : "2rem",
        y: visible ? 20 : 0,
      }}
      transition={{
        type: "spring",
        stiffness: 200,
        damping: 50,
      }}
      className={cn(
        "relative z-50 mx-auto flex w-full max-w-[calc(100vw-2rem)] flex-col items-center justify-between bg-transparent px-0 py-2 lg:hidden",
        visible && "bg-white/80 dark:bg-neutral-950/80",
        className
      )}>
      {children}
    </motion.div>
  );
};

export const MobileNavHeader = ({
  children,
  className
}) => {
  return (
    <div
      className={cn("flex w-full flex-row items-center justify-between", className)}>
      {children}
    </div>
  );
};

export const MobileNavMenu = ({
  children,
  className,
  isOpen,
  onClose
}) => {
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className={cn(
            "absolute inset-x-0 top-16 z-50 flex w-full flex-col items-start justify-start gap-4 rounded-lg bg-white px-4 py-8 shadow-[0_0_24px_rgba(34,_42,_53,_0.06),_0_1px_1px_rgba(0,_0,_0,_0.05),_0_0_0_1px_rgba(34,_42,_53,_0.04),_0_0_4px_rgba(34,_42,_53,_0.08),_0_16px_68px_rgba(47,_48,_55,_0.05),_0_1px_0_rgba(255,_255,_255,_0.1)_inset] dark:bg-neutral-950",
            className
          )}>
          {children}
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export const MobileNavToggle = ({
  isOpen,
  onClick
}) => {
  return isOpen ? (
    <IconX className="text-black dark:text-white" onClick={onClick} />
  ) : (
    <IconMenu2 className="text-black dark:text-white" onClick={onClick} />
  );
};

export const NavbarLogo = () => {
  return (
    <a
      href="http://localhost:5174"
      className="relative z-20 mr-4 flex items-center space-x-2 px-2 py-1 text-sm font-normal text-black">
       <img
        src="data:image/png;base64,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"
        alt="logo"
        width={30}
        height={30} />
      <span className="font-medium text-xl text-black dark:text-white">FaiDev</span>
    </a>
  );
};

export const NavbarButton = ({
  href,
  as: Tag = "a",
  children,
  className,
  variant = "primary",
  ...props
}) => {
  const baseStyles =
    "px-4 py-2 rounded-md bg-white button bg-white text-black text-sm font-bold relative cursor-pointer hover:-translate-y-0.5 transition duration-200 inline-block text-center";

  const variantStyles = {
    primary:
      "shadow-[0_0_24px_rgba(34,_42,_53,_0.06),_0_1px_1px_rgba(0,_0,_0,_0.05),_0_0_0_1px_rgba(34,_42,_53,_0.04),_0_0_4px_rgba(34,_42,_53,_0.08),_0_16px_68px_rgba(47,_48,_55,_0.05),_0_1px_0_rgba(255,_255,_255,_0.1)_inset]",
    secondary: "bg-transparent shadow-none dark:text-white",
    dark: "bg-black text-white shadow-[0_0_24px_rgba(34,_42,_53,_0.06),_0_1px_1px_rgba(0,_0,_0,_0.05),_0_0_0_1px_rgba(34,_42,_53,_0.04),_0_0_4px_rgba(34,_42,_53,_0.08),_0_16px_68px_rgba(47,_48,_55,_0.05),_0_1px_0_rgba(255,_255,_255,_0.1)_inset]",
    gradient:
      "bg-gradient-to-b from-blue-500 to-blue-700 text-white shadow-[0px_2px_0px_0px_rgba(255,255,255,0.3)_inset]",
  };

  return (
    <Tag
      href={href || undefined}
      className={cn(baseStyles, variantStyles[variant], className)}
      {...props}>
      {children}
    </Tag>
  );
};
