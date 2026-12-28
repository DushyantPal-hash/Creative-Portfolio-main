import { motion } from "framer-motion";
import React, { useEffect } from "react";
import "./arrow.css";

const Footer = () => {
  useEffect(() => {
    const jet = document.getElementById("jetTakeOff-arrow");
    if (!jet) return;

    // Show / Hide jet based on scroll position
    const handleScroll = () => {
      if (window.scrollY > window.innerHeight / 2) {
        jet.classList.add("visible");
      } else {
        jet.classList.remove("visible");
      }
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll();

    // On click → trigger takeoff
    const handleClick = (e: MouseEvent) => {
      e.preventDefault();

      // Prevent multiple triggers
      if (jet.classList.contains("taking-off")) return;

      jet.classList.add("taking-off");

      // Sync scroll animation slightly after lift-off
      setTimeout(() => {
        window.scrollTo({ top: 0, behavior: "smooth" });
      }, 600);

      // Remove jet after animation & re-enable later
      setTimeout(() => {
        jet.classList.remove("taking-off");
        jet.classList.remove("visible");
      }, 1600);
    };

    jet.addEventListener("click", handleClick);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      jet.removeEventListener("click", handleClick);
    };
  }, []);

  return (
    <div>
      {/* Jet Arrow */}
      <a id="jetTakeOff-arrow" href="#" className="view-car"></a>

      {/* Footer Bottom */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 0.8 }}
        className="flex flex-col md:flex-row justify-between items-center gap-4 border-t border-white/10 p-6 text-xs font-mono text-muted-foreground uppercase tracking-widest"
      >
        <motion.div
          whileHover={{ color: "#ffffff" }}
          className="transition-colors"
        >
          © 2025 Portfolio
        </motion.div>

        <motion.div
          whileHover={{ color: "#D1F608" }}
          className="transition-colors"
        >
          Designed & Built with Passion By Dushyant Pal
        </motion.div>
      </motion.div>
    </div>
  );
};

export default Footer;
