import React from 'react'
import { motion } from 'framer-motion'

/**
 * Reusable SlideIn animation wrapper using Framer Motion.
 * Animates from a directional offset to original position when entering viewport.
 */
export const SlideIn = ({
  children,
  direction = 'up',
  delay = 0,
  duration = 0.5,
  distance = 30,
  className,
  viewportOnce = true,
  ...props
}) => {
  const getDirections = () => {
    switch (direction) {
      case 'up':
        return { x: 0, y: distance }
      case 'down':
        return { x: 0, y: -distance }
      case 'left':
        return { x: distance, y: 0 }
      case 'right':
        return { x: -distance, y: 0 }
      default:
        return { x: 0, y: distance }
    }
  }

  const offset = getDirections()

  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, ...offset }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: viewportOnce, margin: '-40px' }}
      transition={{
        duration: duration,
        delay: delay,
        ease: [0.16, 1, 0.3, 1], // Industrial custom spring ease-out
      }}
      {...props}
    >
      {children}
    </motion.div>
  )
}
