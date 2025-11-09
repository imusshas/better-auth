import type { NextConfig } from "next";

const nextConfig: NextConfig = {
	/* config options here */
	experimental: {
		authInterrupts: true,
	},
	images: {
		remotePatterns: [
			// Google
			{ 
				protocol: "https", 
				hostname: "lh3.googleusercontent.com" 
			},
			// Facebook
			{
				protocol: "https",
				hostname: "scontent-*.xx.fbcdn.net", // Wildcard for dynamic subdomains
			},
			{
				protocol: "https",
				hostname: "facebook.com",
			},
			{
				protocol: "https",
				hostname: "profile.fcdn.co", // Another potential CDN hostname
			},
		],
	},
};

export default nextConfig;
