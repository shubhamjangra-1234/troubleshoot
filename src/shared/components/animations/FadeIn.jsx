import React from 'react'
import { motion } from 'framer-motion'

/**
 * Reusable FadeIn animation wrapper using Framer Motion.
 * Animates opacity when entering viewport.
 */
export const FadeIn = ({
  children,
  delay = 0,
  duration = 0.4,
  className,
  viewportOnce = true,
  ...props
}) => {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: viewportOnce, margin: '-40px' }}
      transition={{
        duration: duration,
        delay: delay,
        ease: [0.16, 1, 0.3, 1], // Custom industrial ease-out
      }}
      {...props}
    >
      {children}
    </motion.div>
  )
}
