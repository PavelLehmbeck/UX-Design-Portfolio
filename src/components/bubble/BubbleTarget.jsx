import { useHoverBubble } from '../../hooks/useHoverBubble'

// Same highlight as the expandable hover frame: green border plus a soft drop shadow.
const liftStyle = {
  borderColor: '#2ecc71',
  boxShadow: '0 10px 28px rgba(0, 0, 0, 0.12), 0 2px 6px rgba(0, 0, 0, 0.06)',
}

// Any clickable element with a hover bubble. `as` can be 'button', 'a', motion.button, etc.
// `lift` adds the green-border + shadow highlight on hover; turn it off for borderless text links.
export default function BubbleTarget({
  as: Tag = 'button',
  bubble,
  lift = true,
  style,
  onPointerMove,
  onPointerLeave,
  ...props
}) {
  const [handlers, bubbleEl, hovering] = useHoverBubble(bubble)

  return (
    <>
      <Tag
        {...props}
        style={{
          ...style,
          transition: 'border-color 0.15s ease, box-shadow 0.15s ease',
          ...(lift && hovering ? liftStyle : null),
        }}
        onPointerMove={e => { handlers.onPointerMove(e); onPointerMove?.(e) }}
        onPointerLeave={e => { handlers.onPointerLeave(e); onPointerLeave?.(e) }}
      />
      {bubbleEl}
    </>
  )
}
