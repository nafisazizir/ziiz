import { getTheme, themeCss } from "@/themes"

// The Hairline theme worn across its showcase: Business, Money and the
// Help Center, which share one frame.
const css = themeCss(getTheme("hairline")!)

export default function HairlineLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: css }} />
      {children}
    </>
  )
}
