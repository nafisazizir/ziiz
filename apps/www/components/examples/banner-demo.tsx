import { IconRotate } from "@tabler/icons-react"

import {
  Banner,
  BannerAction,
  BannerContent,
  BannerIcon,
} from "@/components/ui/banner"

export default function BannerDemo() {
  return (
    <Banner variant="warning">
      <BannerIcon>
        <IconRotate />
      </BannerIcon>
      <BannerContent>
        Production was rolled back to the previous deployment.
      </BannerContent>
      <BannerAction>Undo Rollback</BannerAction>
    </Banner>
  )
}
