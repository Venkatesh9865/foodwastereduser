import * as React from "react"

const AspectRatio = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ ...props }, ref) => <div ref={ref} {...props} />
)
AspectRatio.displayName = "AspectRatio"

export { AspectRatio }

