import { IconAlertTriangle } from "@tabler/icons-react"

import {
  Banner,
  BannerAction,
  BannerContent,
  BannerIcon,
} from "@/components/ui/banner"

export default function BannerLayout() {
  return (
    <div className="flex h-72 w-full max-w-2xl flex-col overflow-hidden rounded-lg border border-gray-alpha-400 bg-background-100">
      <Banner variant="error" role="alert">
        <BannerIcon>
          <IconAlertTriangle />
        </BannerIcon>
        <BannerContent>Deployments are paused on acme-web.</BannerContent>
        <BannerAction>Resume Deployments</BannerAction>
      </Banner>
      <header className="flex h-12 items-center border-b border-gray-alpha-400 px-4 text-label-14">
        acme-web
      </header>
      <div className="flex flex-1 flex-col gap-3 p-4">
        <div className="h-4 w-2/3 rounded bg-gray-100" />
        <div className="h-4 w-1/2 rounded bg-gray-100" />
        <div className="h-4 w-3/5 rounded bg-gray-100" />
      </div>
    </div>
  )
}
