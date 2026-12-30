import type { NextConfig } from "next"
import { createMDX } from "fumadocs-mdx/next"

const withMDX = createMDX()

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "github.com" },
      { protocol: "https", hostname: "images.unsplash.com" },
      { protocol: "https", hostname: "avatars.githubusercontent.com" },
      { protocol: "https", hostname: "avatar.vercel.sh" },
    ],
  },
  // The showcases moved under /showcases when the playground became the
  // theme gallery; old links land on the same page.
  async redirects() {
    return [
      ["/claude-ai", "/showcases/claude"],
      ["/business-x", "/showcases/hairline"],
      ["/money-x", "/showcases/hairline/money"],
      ["/help-x", "/showcases/hairline/help-center"],
    ].flatMap(([from, to]) => [
      { source: from, destination: to, permanent: true },
      {
        source: `${from}/:path*`,
        destination: `${to}/:path*`,
        permanent: true,
      },
    ])
  },
}

export default withMDX(nextConfig)
