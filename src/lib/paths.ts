const base = import.meta.env.BASE_URL || "/";

export const homePath = base.endsWith("/") ? base : `${base}/`;
export const appPath = `${homePath}app`;
export const routerBase = homePath === "/" ? "/" : homePath.replace(/\/$/, "");
