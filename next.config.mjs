/** @type {import('next').NextConfig} */
const nextConfig = {
  async redirects() {
    return [
      { source: '/179', destination: '/#deal', permanent: false },
      { source: '/service-areas/seattle', destination: '/service-areas', permanent: true },
      { source: '/service-areas/bellevue', destination: '/service-areas', permanent: true },
      { source: '/service-areas/tacoma', destination: '/service-areas', permanent: true },
      { source: '/service-areas/renton', destination: '/service-areas', permanent: true },
      { source: '/service-areas/kent', destination: '/service-areas', permanent: true },
      { source: '/service-areas/kirkland', destination: '/service-areas', permanent: true },
      { source: '/service-areas/redmond', destination: '/service-areas', permanent: true },
      { source: '/service-areas/everett', destination: '/service-areas', permanent: true },
      { source: '/service-areas/lynnwood', destination: '/service-areas', permanent: true },
      { source: '/service-areas/issaquah', destination: '/service-areas', permanent: true },
      { source: '/service-areas/sammamish', destination: '/service-areas', permanent: true },
      { source: '/service-areas/bothell', destination: '/service-areas', permanent: true },
      { source: '/service-areas/federal-way', destination: '/service-areas', permanent: true },
      { source: '/service-areas/auburn', destination: '/service-areas', permanent: true },
      { source: '/service-areas/puyallup', destination: '/service-areas', permanent: true },
      { source: '/service-areas/olympia', destination: '/service-areas', permanent: true },
      { source: '/chimney-cleaning', destination: '/', permanent: true },
      { source: '/guides/heat-pump-rebates-seattle', destination: '/guides/heat-pump-rebates-new-jersey', permanent: true },
      { source: '/guides/heat-pump-vs-gas-furnace-seattle', destination: '/guides/heat-pump-vs-gas-furnace-new-jersey', permanent: true },
    ];
  },
  reactStrictMode: true,
  poweredByHeader: false,
};

export default nextConfig;
