/** localStorage key shared by the pre-paint script and InstallCommand. Holds "pnpm" | "npm" | "yarn" | "bun". */
export const PM_KEY = "package-manager"

/** Runs before paint (inlined in <head>) so command tabs paint the remembered manager at t = 0ms. */
export const packageManagerScript = `try{var p=localStorage.getItem("${PM_KEY}");if(p==="pnpm"||p==="npm"||p==="yarn"||p==="bun")document.documentElement.dataset.pm=p}catch(e){}`
