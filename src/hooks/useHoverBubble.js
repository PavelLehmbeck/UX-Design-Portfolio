import { createElement, useState } from 'react'
import { createPortal } from 'react-dom'
import { AnimatePresence, useMotionValue } from 'framer-motion'
import CursorBubble from '../components/bubble/CursorBubble'

// Returns [handlers, bubble, hovering]: spread the handlers on the hover target and render the bubble.
// The bubble is portalled to <body> so position: fixed isn't thrown off by transformed ancestors.
// Mouse only: touch and pen never show it.
export function useHoverBubble(label) {
  const [hovering, setHovering] = useState(false)
  const x = useMotionValue(0)
  const y = useMotionValue(0)

  const handlers = {
    onPointerMove: e => {
      if (e.pointerType !== 'mouse') return
      x.set(e.clientX)
      y.set(e.clientY)
      if (!hovering) setHovering(true)
    },
    onPointerLeave: () => setHovering(false),
  }

  const bubble = createPortal(
    createElement(AnimatePresence, null, hovering && label ? createElement(CursorBubble, { x, y, label }) : null),
    document.body,
  )

  return [handlers, bubble, hovering]
}
