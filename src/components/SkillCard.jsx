
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  useReducedMotion
} from 'motion/react'

function SkillCard({
  name,
  description,
  icon: Icon,
  color,
  learning = false,
  delay = 0
}) {
  const reduceMotion = useReducedMotion()

  const x = useMotionValue(0)
  const y = useMotionValue(0)

  const mouseX = useSpring(x, {
    stiffness: 180,
    damping: 20
  })

  const mouseY = useSpring(y, {
    stiffness: 180,
    damping: 20
  })

  const rotateX = useTransform(
    mouseY,
    [-0.5, 0.5],
    [10, -10]
  )

  const rotateY = useTransform(
    mouseX,
    [-0.5, 0.5],
    [-10, 10]
  )

  function handlePointerMove(event) {
    if (reduceMotion || event.pointerType !== 'mouse') {
      return
    }

    const rect =
      event.currentTarget.getBoundingClientRect()

    x.set(
      (event.clientX - rect.left) / rect.width - 0.5
    )

    y.set(
      (event.clientY - rect.top) / rect.height - 0.5
    )
  }

  function handlePointerLeave() {
    x.set(0)
    y.set(0)
  }

  return (
    <motion.div
      className="skill-card-wrapper"

      initial={
        reduceMotion
          ? false
          : {
              opacity: 0,
              y: 40,
              scale: 0.96
            }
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

      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
    >
      <motion.article
        className="skill-card"

        style={{
          rotateX: reduceMotion ? 0 : rotateX,
          rotateY: reduceMotion ? 0 : rotateY,
          '--skill-color': color
        }}

        whileHover={
          reduceMotion
            ? undefined
            : { scale: 1.04 }
        }
      >
        <div className="skill-icon">
          <Icon
  size={36}
  aria-hidden="true"
  focusable="false"
/>
        </div>

        <h4>{name}</h4>

        <p>{description}</p>

        {learning && (
          <span className="skill-learning-status">
            <span />
            Learning
          </span>
        )}
      </motion.article>
    </motion.div>
  )
}

export default SkillCard
