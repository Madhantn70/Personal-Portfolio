
import { motion, useReducedMotion } from 'motion/react'

function InfoCard({
  title,
  value,
  description,
  icon: Icon,
  className = '',
  children,
  delay = 0
}) {
  const reduceMotion = useReducedMotion()

  return (
    <motion.article
      className={`info-card ${className}`}

      initial={
        reduceMotion
          ? false
          : { opacity: 0, y: 40, scale: 0.96 }
      }

      whileInView={{
        opacity: 1,
        y: 0,
        scale: 1
      }}

      viewport={{
        once: false,
        amount: 0.2
      }}

      transition={{
        duration: reduceMotion ? 0 : 0.65,
        delay: reduceMotion ? 0 : delay,
        ease: 'easeOut'
      }}

      whileHover={
        reduceMotion ? undefined : { y: -5 }
      }
    >
      {Icon && (
        <div className="info-card-icon">
          <Icon size={24} strokeWidth={1.7} />
        </div>
      )}

      <p className="info-card-label">{title}</p>

      <h3>{value}</h3>

      {description && (
        <p className="info-card-description">
          {description}
        </p>
      )}

      {children}
    </motion.article>
  )
}

export default InfoCard
