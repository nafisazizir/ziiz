import * as React from "react"
import { mergeProps } from "@base-ui/react/merge-props"
import { useRender } from "@base-ui/react/use-render"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

// A flat, full-width strip for a state that covers the whole app or a
// workspace. Each hue rests on its Color 1 with a Color 4 hairline under it
// and Color 9 text, so the strip reads as a tint, never a filled control.
// From sm up it is one centered row; below, the icon sits beside the first
// line of text, which takes the rest of the row, so the action wraps under
// the text and lines up with it.
const bannerVariants = cva(
  "group/banner flex w-full flex-wrap items-start gap-2 border-b px-4 py-2.5 text-copy-14 sm:items-center sm:justify-center sm:gap-x-3 sm:py-2 sm:text-center",
  {
    variants: {
      variant: {
        default: "border-gray-alpha-400 bg-gray-100 text-gray-1000",
        success: "border-green-400 bg-green-100 text-green-900",
        warning: "border-amber-400 bg-amber-100 text-amber-900",
        error: "border-red-400 bg-red-100 text-red-900",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
)

function Banner({
  className,
  variant = "default",
  ...props
}: React.ComponentProps<"div"> & VariantProps<typeof bannerVariants>) {
  return (
    <div
      data-slot="banner"
      data-variant={variant}
      className={cn(bannerVariants({ variant }), className)}
      {...props}
    />
  )
}

function BannerIcon({ className, ...props }: React.ComponentProps<"span">) {
  return (
    <span
      data-slot="banner-icon"
      aria-hidden="true"
      className={cn(
        "inline-flex h-5 shrink-0 items-center sm:-me-1 [&_svg:not([class*='size-'])]:size-4",
        className
      )}
      {...props}
    />
  )
}

function BannerContent({ className, ...props }: React.ComponentProps<"p">) {
  return (
    <p
      data-slot="banner-content"
      className={cn(
        "min-w-0 flex-1 text-pretty max-sm:basis-full max-sm:group-has-data-[slot=banner-icon]/banner:basis-[calc(100%-1.5rem)] sm:flex-initial [&_a]:underline [&_a]:underline-offset-3",
        className
      )}
      {...props}
    />
  )
}

// The action is an underlined text link, one step stronger than the message:
// Color 10 text on a Color 5 underline, easing to Color 9 on hover. A button
// by default; pass `render={<a href="…" />}` for a link.
function BannerAction({
  className,
  render,
  ...props
}: useRender.ComponentProps<"button">) {
  return useRender({
    defaultTagName: "button",
    props: mergeProps<"button">(
      {
        ...(render ? {} : { type: "button" }),
        className: cn(
          "shrink-0 cursor-pointer rounded-xs text-button-14 underline underline-offset-5 transition-colors outline-none focus-visible:ring-3 focus-visible:ring-gray-600/50 disabled:pointer-events-none disabled:opacity-50 max-sm:group-has-data-[slot=banner-icon]/banner:ms-6",
          "text-gray-1000 decoration-gray-500 hover:text-gray-900",
          "group-data-[variant=success]/banner:text-green-1000 group-data-[variant=success]/banner:decoration-green-500 group-data-[variant=success]/banner:hover:text-green-900",
          "group-data-[variant=warning]/banner:text-amber-1000 group-data-[variant=warning]/banner:decoration-amber-500 group-data-[variant=warning]/banner:hover:text-amber-900",
          "group-data-[variant=error]/banner:text-red-1000 group-data-[variant=error]/banner:decoration-red-500 group-data-[variant=error]/banner:hover:text-red-900",
          className
        ),
      },
      props
    ),
    render,
    state: { slot: "banner-action" },
  })
}

export { Banner, BannerIcon, BannerContent, BannerAction, bannerVariants }
