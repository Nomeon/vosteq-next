/** @type {import('next').NextConfig} */
const nextConfig = {
	outputFileTracingIncludes: {
		"/api/whitepaper": ["./src/app/api/whitepaper/*.pdf"]
	},
	images: {
		remotePatterns: [
			{
				protocol: "https",
				hostname: "www.datocms-assets.com"
			}
		]
	}
};

export default nextConfig;
