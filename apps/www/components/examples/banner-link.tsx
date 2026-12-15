import { IconClock } from "@tabler/icons-react"

import {
  Banner,
  BannerAction,
  BannerContent,
  BannerIcon,
} from "@/components/ui/banner"

export default function BannerLink() {
  return (
    <Banner>
      <BannerIcon>
        <IconClock />
      </BannerIcon>
      <BannerContent>Your Pro trial ends in 3 days.</BannerContent>
      <BannerAction render={<a href="#" />}>Choose a Plan</BannerAction>
    </Banner>
  )
}
