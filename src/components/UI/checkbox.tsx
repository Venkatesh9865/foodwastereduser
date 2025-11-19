import * as React from "react"

const Checkbox = React.forwardRef<HTMLInputElement, React.InputHTMLAttributes<HTMLInputElement>>(
  ({ ...props }, ref) => <input ref={ref} type="checkbox" {...props} />
)
Checkbox.displayName = "Checkbox"

export { Checkbox }
