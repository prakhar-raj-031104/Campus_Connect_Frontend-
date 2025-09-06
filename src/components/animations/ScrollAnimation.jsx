import React from 'react';
import { motion } from 'framer-motion';
import useInView from '../../hooks/useInView';

const ScrollAnimation = ({ children, animation = 'fadeUp', delay = 0 }) => {
  const [ref, isInView] = useInView(0.1);

  const variants = {
    fadeUp: {
      hidden: { opacity: 0, y: 20 },
      visible: { 
        opacity: 1, 
        y: 0,
        transition: {
          duration: 0.4,
          ease: "easeOut"
        }
      }
    },
    fadeIn: {
      hidden: { opacity: 0 },
      visible: { 
        opacity: 1,
        transition: {
          duration: 0.3,
          ease: "easeOut"
        }
      }
    },
    scaleUp: {
      hidden: { opacity: 0, scale: 0.95 },
      visible: { 
        opacity: 1, 
        scale: 1,
        transition: {
          duration: 0.4,
          ease: "easeOut"
        }
      }
    },
    slideIn: {
      hidden: { opacity: 0, x: -20 },
      visible: { 
        opacity: 1, 
        x: 0,
        transition: {
          duration: 0.4,
          ease: "easeOut"
        }
      }
    }
  };

  return (
    <motion.div
      ref={ref}
      initial="hidden"
      animate={isInView ? "visible" : "hidden"}
      variants={variants[animation]}
      transition={{ delay }}
    >
      {children}
    </motion.div>
  );
};

export default ScrollAnimation; 