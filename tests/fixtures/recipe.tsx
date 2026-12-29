import { useRecipe } from "@/hooks/use-recipe"
import { cascade, duration, ease, move, press } from "@/lib/motion"

// Type-checked by `npm run check`, so the React API can't break quietly.
export function Example() {
  return (
    <ul ref={useRecipe(cascade())}>
      <li ref={useRecipe(press)} onClick={(e) => move(e.currentTarget, { y: -4, duration: duration.fast, ease: ease.spring })} />
    </ul>
  )
}
