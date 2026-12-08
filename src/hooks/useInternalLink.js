import { useTransition } from '../components/TransitionProvider'

// Props for a real <a href> to another page of the site: a plain click plays the
// page transition, while ctrl/cmd/middle-click still opens it in a new tab.
export function useInternalLink() {
  const { navigateTo } = useTransition()
  return path => ({
    href: path,
    onClick: e => {
      if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return
      e.preventDefault()
      navigateTo(path)
    },
  })
}
