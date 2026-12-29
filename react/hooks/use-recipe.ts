import { useState, type RefCallback } from "react"

type Recipe = (node: Element) => void | (() => void)

/**
 * Run a motion recipe when an element mounts, and clean up when it leaves.
 * <ul ref={useRecipe(cascade())}>
 */
export function useRecipe(recipe: Recipe): RefCallback<Element> {
  // Keep the first recipe, so a re-render doesn't replay the motion.
  const [ref] = useState(() => (node: Element | null) => (node ? recipe(node) : undefined))
  return ref
}
