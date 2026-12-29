import { gsap } from "gsap"

export function Bad({ open }: { open: boolean }) {
  return (
    <a href="#facade" className={`p-[13px] ${open ? "text-white" : ""}`} style={{ color: "#ff5500" }} onClick={(e) => gsap.to(e.currentTarget, { duration: 0.35 })}>
      <span className="bg-primary p-4 duration-fast">Fine</span>
    </a>
  )
}
