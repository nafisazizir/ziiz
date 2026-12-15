import {
  IconAlertTriangle,
  IconInfoCircle,
  IconRotate,
  IconShieldCheck,
} from "@tabler/icons-react"

import {
  Banner,
  BannerAction,
  BannerContent,
  BannerIcon,
} from "@/components/ui/banner"

export default function BannerVariants() {
  return (
    <div className="flex w-full flex-col gap-4">
      <Banner>
        <BannerIcon>
          <IconInfoCircle />
        </BannerIcon>
        <BannerContent>
          Scheduled maintenance on Sunday from 02:00 to 04:00 UTC.
        </BannerContent>
        <BannerAction>View Details</BannerAction>
      </Banner>
      <Banner variant="success">
        <BannerIcon>
          <IconShieldCheck />
        </BannerIcon>
        <BannerContent>
          Attack challenge mode is on for this project.
        </BannerContent>
        <BannerAction>Turn Off</BannerAction>
      </Banner>
      <Banner variant="warning">
        <BannerIcon>
          <IconRotate />
        </BannerIcon>
        <BannerContent>
          Production was rolled back to the previous deployment.
        </BannerContent>
        <BannerAction>Undo Rollback</BannerAction>
      </Banner>
      <Banner variant="error">
        <BannerIcon>
          <IconAlertTriangle />
        </BannerIcon>
        <BannerContent>
          Payment failed. Update your card before your account is paused.
        </BannerContent>
        <BannerAction>Update Payment Method</BannerAction>
      </Banner>
    </div>
  )
}
