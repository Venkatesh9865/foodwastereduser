import * as React from "react"

const Slider = React.forwardRef<HTMLInputElement, React.InputHTMLAttributes<HTMLInputElement>>(
  ({ ...props }, ref) => <input ref={ref} type="range" {...props} />
)
Slider.displayName = "Slider"

export { Slider }
