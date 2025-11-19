import * as React from "react"

const Calendar = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ ...props }, ref) => <div ref={ref} {...props} />
)
Calendar.displayName = "Calendar"

export { Calendar }

