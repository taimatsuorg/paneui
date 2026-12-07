const config = {
  accountId:
    process.env.CLOUDFLARE_ACCOUNT_ID || "74550e1c7a5a36e9cb05c5ad681add98",
  worker: {
    name: "paneui",
    compatibilityDate: "2026-04-01",
    domains: [
      {
        hostname: "paneui.dev",
        production: true,
        previews: true,
      },
    ],
    workersDev: false,
    previewUrls: false,
    observability: {
      enabled: true,
    },
    assets: {
      htmlHandling: "auto-trailing-slash",
      notFoundHandling: "404-page",
    },
  },
}

export default config
