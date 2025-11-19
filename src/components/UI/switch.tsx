import * as React from "react"

const Switch = React.forwardRef<HTMLInputElement, React.InputHTMLAttributes<HTMLInputElement>>(
  ({ ...props }, ref) => <input ref={ref} type="checkbox" {...props} />
)
Switch.displayName = "Switch"

export { Switch }
