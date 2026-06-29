/** @type {import('next').NextConfig} */

const isNeocities = process.env.NEOCITIES || false;

let ASSET_PREFIX = "";
let BASE_PATH = "";

if (isNeocities) {
  ASSET_PREFIX = `https://rodriguezburns.ca/`;
  BASE_PATH = ``;
}

module.exports = nextConfig = {
  output: "standalone",
  assetPrefix: ASSET_PREFIX,
  basePath: BASE_PATH,
};

import("@opennextjs/cloudflare").then((m) => m.initOpenNextCloudflareForDev());
