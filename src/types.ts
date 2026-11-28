export type Framework = "react" | "vite" | "vue" | "svelte";
export type RouteParamValue = string | number;
export type RouteParamSet = Record<string, RouteParamValue>;
export type RouteParamGrid = Record<string, readonly RouteParamValue[]>;
export type DynamicRoute = {
  path: string;
  params?: RouteParamSet[] | RouteParamGrid;
  timeout?: number;
};

export type RouteGroup = {
  params: RouteParamGrid;
  paths: readonly string[];
  timeout?: number;
};

export type RouteEntry = string | DynamicRoute | RouteGroup;
export type ResolvedRoute = {
  path: string;
  timeout: number | undefined;
};

type CrawlResultBase = {
  route: string;
};

export type CrawlSuccess = CrawlResultBase & {
  status: "success";
  filePath: string;
  fileSize: string;
  duration: string;
};

export type CrawlSkipped = CrawlResultBase & {
  status: "skipped";
  filePath: string;
  fileSize: string;
  duration: number;
};

export type CrawlFailure = CrawlResultBase & {
  status: "failed";
  error: string;
};

export type CrawlResult = CrawlSuccess | CrawlSkipped | CrawlFailure;
export type SsgOptions = {
  basePath: string;
  baseUrl: string;
  inputDir: string;
  outDir: string;
  port: number;
  concurrency: number;
  flatOutput: boolean;
  hydrate: boolean;
  hydrateBundle: string | null;
  framework: Framework;
  batchSize: number;
  incremental: boolean;
  timeout: number;
  inlineCss: boolean;
  sitemap: boolean;
  excludeRoutes: string[];
  customSelectors: string[];
  disableSandbox: boolean;
  browserArgs: string[];
};

export type SsgConfig = SsgOptions & {
  routes: RouteEntry[];
};

export type UserConfig = Partial<SsgOptions> & {
  routes?: RouteEntry[] | "auto";
};

export type ConfigOverrides = Partial<SsgOptions> & {
  routes?: RouteEntry[] | "auto";
};

export type CrawlOptions = Partial<SsgOptions> & {
  routes: RouteEntry[];
  inputDir: string;
  outDir: string;
  port: number;
};

export type ServerHandle = {
  port: number;
  close: () => Promise<void>;
};

export type LogLabel = "info" | "success" | "warn" | "error";
export type PackageJson = {
  name?: string;
  version?: string;
  type?: string;
  sssg?: {
    ssg?: UserConfig;
  };
};

export type CliOptions = {
  routes?: string;
  basePath?: string;
  baseUrl?: string;
  inputDir?: string;
  outDir?: string;
  port?: string;
  concurrency?: string;
  flatOutput?: boolean;
  hydrate?: boolean;
  hydrateBundle?: string;
  framework?: string;
  batchSize?: string;
  incremental?: boolean;
  timeout?: string;
  inlineCss?: boolean;
  sitemap?: boolean;
  excludeRoutes?: string;
  customSelectors?: string;
  disableSandbox?: boolean;
  browserArgs?: string;
  watch?: boolean;
  dryRun?: boolean;
  clearCache?: boolean;
  clearLogs?: boolean;
  clean?: boolean;
};
