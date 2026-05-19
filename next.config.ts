import type { NextConfig } from "next";
import { loadEnvConfig } from "@next/env";

// Ensure .env.local is loaded before the app starts (helps on Windows / OneDrive paths).
loadEnvConfig(process.cwd());

const nextConfig: NextConfig = {};

export default nextConfig;
