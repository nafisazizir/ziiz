import { IconDeviceDesktop, IconMoon, IconSun } from "@tabler/icons-react"

import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"

function TabsSegmented() {
  return (
    <div className="flex flex-wrap items-center gap-8">
      <Tabs defaultValue="all">
        <TabsList variant="segmented">
          <TabsTrigger value="all">All</TabsTrigger>
          <TabsTrigger value="connectors">Connectors</TabsTrigger>
          <TabsTrigger value="skills">Skills</TabsTrigger>
        </TabsList>
      </Tabs>
      <Tabs defaultValue="system">
        <TabsList variant="segmented">
          <TabsTrigger value="system" aria-label="System">
            <IconDeviceDesktop />
          </TabsTrigger>
          <TabsTrigger value="light" aria-label="Light">
            <IconSun />
          </TabsTrigger>
          <TabsTrigger value="dark" aria-label="Dark">
            <IconMoon />
          </TabsTrigger>
        </TabsList>
      </Tabs>
    </div>
  )
}

export default TabsSegmented
