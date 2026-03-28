import { motion } from 'framer-motion'
import type { PropsWithChildren } from 'react'
import { useSettings } from '../app/settings-provider'

export function MotionIn({
  children,
  className,
  delay = 0,
}: PropsWithChildren<{ className?: string; delay?: number }>) {
  const { animationsEnabled } = useSettings()

  if (!animationsEnabled) {
    return <div className={className}>{children}</div>
  }

  return (
    <motion.div
      animate={{ opacity: 1, y: 0 }}
      className={className}
      initial={{ opacity: 0, y: 18 }}
      transition={{ delay, duration: 0.4, ease: 'easeOut' }}
    >
      {children}
    </motion.div>
  )
}
