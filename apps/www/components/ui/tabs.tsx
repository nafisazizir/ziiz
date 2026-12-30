"use client"

import * as React from "react"
import { Tabs as TabsPrimitive } from "@base-ui/react/tabs"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"
import { useGlide } from "@/hooks/use-glide"

function Tabs({
  className,
  orientation = "horizontal",
  ...props
}: TabsPrimitive.Root.Props) {
  return (
    <TabsPrimitive.Root
      data-slot="tabs"
      orientation={orientation}
      className={cn(
        "group/tabs flex gap-2 data-horizontal:flex-col",
        className
      )}
      {...props}
    />
  )
}

// Button sm's corner: the md radius, capped so a 32px pill stays a
// rounded rectangle. Shared by the default and segmented triggers, their
// indicator, and the segmented well.
const smRadius =
  "rounded-[min(var(--radius-md),calc(10px*var(--radius-scale)))]"

const tabsListVariants = cva(
  "group/tabs-list relative isolate inline-flex w-fit items-center justify-center rounded-lg p-[3px] text-gray-900 data-[variant=line]:rounded-none data-horizontal:h-9 data-vertical:h-fit data-vertical:flex-col",
  {
    variants: {
      variant: {
        // No frame: the triggers are ghost buttons and only the active
        // pill shows.
        default: "gap-0.5 bg-transparent p-0 data-horizontal:h-8",
        line: "gap-1 bg-transparent",
        // claude.ai's segmented control: a well the size of Button sm, with
        // the active pill flush to its edges.
        segmented: [
          smRadius,
          "gap-0 bg-gray-alpha-200 p-0 data-[shape=rounded]:rounded-full data-horizontal:h-8",
        ],
      },
      shape: {
        default: "",
        rounded: "",
      },
    },
    defaultVariants: {
      variant: "default",
      shape: "default",
    },
  }
)

const defaultTrigger =
  "h-8 gap-1 px-3 hover:bg-gray-alpha-100 has-data-[icon=inline-end]:pe-2.5 has-data-[icon=inline-start]:ps-2.5 data-vertical:flex-none"

// Trigger sizing lives in cva, keyed by the list's variant through context,
// so a className on a trigger still overrides it.
const tabsTriggerVariants = cva("", {
  variants: {
    variant: {
      // Button's sm size: 32px, text 12px in, the icon side 10px. The hover
      // fill sits over the pill on the active tab too: a hovered active tab
      // reads a step darker, and a clicked tab keeps its fill while the pill
      // slides in under it, so nothing under the pointer dims and returns.
      default: [smRadius, defaultTrigger],
      // The pill marks the selection, so every label keeps full contrast.
      segmented: [smRadius, defaultTrigger, "text-gray-1000"],
      line: "h-[calc(100%-1px)] gap-1.5 px-2 py-1 has-data-[icon=inline-end]:pr-1.5 has-data-[icon=inline-start]:pl-1.5",
    },
    // A trigger holding only an icon is square, like Button icon-sm.
    icon: {
      true: "",
      false: "",
    },
  },
  compoundVariants: [
    {
      variant: ["default", "segmented"],
      icon: true,
      className: "size-8 flex-none px-0",
    },
  ],
  defaultVariants: {
    variant: "default",
    icon: false,
  },
})

// claude.ai's pill, with a hairline in both themes. The page surface is
// black in dark, so the fill lifts to a lighter alpha step there: no one
// token reads as raised on the well in both themes.
const segmentedPill =
  "border border-gray-alpha-500 bg-background-100 dark:bg-gray-alpha-500"

const TabsListContext =
  React.createContext<VariantProps<typeof tabsListVariants>["variant"]>(
    "default"
  )

function TabsList({
  className,
  variant = "default",
  shape = "default",
  children,
  ...props
}: TabsPrimitive.List.Props & VariantProps<typeof tabsListVariants>) {
  const active = useGlide("[data-slot=tabs-trigger][data-active]")
  return (
    <TabsPrimitive.List
      data-slot="tabs-list"
      data-variant={variant}
      data-shape={shape}
      className={cn(tabsListVariants({ variant, shape }), className)}
      {...props}
    >
      <TabsListContext.Provider value={variant}>
        {children}
      </TabsListContext.Provider>
      <span
        ref={active}
        aria-hidden
        data-hidden=""
        data-slot="tabs-indicator"
        className={cn(
          "pointer-events-none absolute top-0 left-0 -z-1 rounded-md bg-gray-alpha-200 transition-[translate,width,height,opacity] duration-200 ease-[cubic-bezier(0.4,0,0.2,1)] group-data-[shape=rounded]/tabs-list:rounded-full group-data-[variant=line]/tabs-list:bg-transparent group-data-[variant=line]/tabs-list:after:absolute group-data-[variant=line]/tabs-list:after:bg-gray-1000 group-data-horizontal/tabs-list:after:inset-x-px group-data-horizontal/tabs-list:after:-bottom-1 group-data-horizontal/tabs-list:after:h-0.5 group-data-vertical/tabs-list:after:inset-y-px group-data-vertical/tabs-list:after:-right-[3px] group-data-vertical/tabs-list:after:w-0.5 data-hidden:opacity-0 data-hidden:delay-50 motion-reduce:transition-[opacity]",
          variant !== "line" && smRadius,
          variant === "segmented" && segmentedPill
        )}
      />
    </TabsPrimitive.List>
  )
}

function TabsTrigger({
  className,
  children,
  ...props
}: TabsPrimitive.Tab.Props) {
  const variant = React.useContext(TabsListContext)
  const items = React.Children.toArray(children)
  // A lone component or <svg> child is an icon; a lone <span> is a label.
  const icon =
    items.length === 1 &&
    React.isValidElement(items[0]) &&
    (typeof items[0].type !== "string" || items[0].type === "svg")
  return (
    <TabsPrimitive.Tab
      data-slot="tabs-trigger"
      className={cn(
        "relative inline-flex flex-1 items-center justify-center rounded-md border border-transparent text-button-14 whitespace-nowrap text-gray-900 transition-colors group-data-[shape=rounded]/tabs-list:rounded-full hover:text-gray-1000 focus-visible:border-gray-600 focus-visible:ring-3 focus-visible:ring-gray-600/50 focus-visible:outline-1 focus-visible:outline-gray-600 disabled:pointer-events-none disabled:opacity-50 aria-disabled:pointer-events-none aria-disabled:opacity-50 data-vertical:w-full data-vertical:justify-start [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
        tabsTriggerVariants({ variant, icon }),
        "group-data-[variant=line]/tabs-list:bg-transparent group-data-[variant=line]/tabs-list:data-active:bg-transparent",
        "data-active:text-gray-1000",
        // Before the indicator mounts, the active trigger paints the pill.
        variant === "segmented"
          ? "not-group-data-glide/tabs-list:data-active:border-gray-alpha-500 not-group-data-glide/tabs-list:data-active:bg-background-100 dark:not-group-data-glide/tabs-list:data-active:bg-gray-alpha-500"
          : "not-group-data-glide/tabs-list:data-active:bg-gray-alpha-200",
        "after:absolute after:bg-gray-1000 after:opacity-0 after:transition-opacity group-data-glide/tabs-list:after:hidden group-data-[variant=line]/tabs-list:data-active:after:opacity-100 data-horizontal:after:inset-x-0 data-horizontal:after:bottom-[-5px] data-horizontal:after:h-0.5 data-vertical:after:inset-y-0 data-vertical:after:-right-1 data-vertical:after:w-0.5",
        className
      )}
      {...props}
    >
      {children}
    </TabsPrimitive.Tab>
  )
}

function TabsContent({ className, ...props }: TabsPrimitive.Panel.Props) {
  return (
    <TabsPrimitive.Panel
      data-slot="tabs-content"
      className={cn("flex-1 text-copy-14 outline-none", className)}
      {...props}
    />
  )
}

export { Tabs, TabsList, TabsTrigger, TabsContent, tabsListVariants }
