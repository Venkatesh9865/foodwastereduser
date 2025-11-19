import * as React from "react"

const Skeleton = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ ...props }, ref) => <div ref={ref} {...props} />
)
Skeleton.displayName = "Skeleton"

export { Skeleton }
