import { typescriptSections } from "./typescript-quiz";

export type QuizQuestion = {
  id: string;
  prompt: string;
  choices: string[];
  answerIndex: number;
  answerIndices: number[];
  explanation: string;
  codeExample?: {
    title: string;
    code: string;
  };
};

export type QuizSection = {
  id: string;
  title: string;
  focus: string;
  accent: string;
  questions: QuizQuestion[];
};

type QuestionSeed = {
  prompt: string;
  correct?: string;
  corrects?: string[];
  distractors: string[];
  explanation: string;
  codeExample?: {
    title: string;
    code: string;
  };
};

function createQuestions(level: string, seeds: QuestionSeed[]): QuizQuestion[] {
  return seeds.map((seed, index) => {
    const correctChoices = seed.corrects ?? [seed.correct ?? ""];
    const choices = [...correctChoices, ...seed.distractors];
    const rotateBy = index % choices.length;
    const rotatedChoices = [
      ...choices.slice(rotateBy),
      ...choices.slice(0, rotateBy),
    ];
    const answerIndices = rotatedChoices
      .map((choice, choiceIndex) =>
        correctChoices.includes(choice) ? choiceIndex : -1,
      )
      .filter((choiceIndex) => choiceIndex >= 0);

    const answerIndex = answerIndices[0] ?? 0;

    return {
      id: `${level}-${index + 1}`,
      prompt: seed.prompt,
      choices: rotatedChoices,
      answerIndex,
      answerIndices,
      explanation: seed.explanation,
      codeExample: seed.codeExample ?? getCodeExample(correctChoices[0]),
    };
  });
}

function getCodeExample(correct: string): QuizQuestion["codeExample"] {
  return codeExamples[correct];
}

const codeExamples: Record<string, NonNullable<QuizQuestion["codeExample"]>> = {
  "page.tsx": {
    title: "app/dashboard/page.tsx",
    code: `export default function Page() {
  return <h1>Dashboard</h1>;
}`,
  },
  "layout.tsx": {
    title: "app/dashboard/layout.tsx",
    code: `export default function Layout({ children }: { children: React.ReactNode }) {
  return <section>{children}</section>;
}`,
  },
  "loading.tsx": {
    title: "app/dashboard/loading.tsx",
    code: `export default function Loading() {
  return <p>Loading...</p>;
}`,
  },
  "error.tsx": {
    title: "app/dashboard/error.tsx",
    code: `"use client";

export default function Error({ reset }: { reset: () => void }) {
  return <button onClick={reset}>Try again</button>;
}`,
  },
  "route.ts": {
    title: "app/api/health/route.ts",
    code: `export function GET() {
  return Response.json({ ok: true });
}`,
  },
  "not-found.tsx": {
    title: "app/shop/not-found.tsx",
    code: `export default function NotFound() {
  return <h2>Product not found</h2>;
}`,
  },
  "unauthorized.tsx": {
    title: "app/unauthorized.tsx",
    code: `export default function Unauthorized() {
  return <h1>Please sign in</h1>;
}`,
  },
  "forbidden.tsx": {
    title: "app/forbidden.tsx",
    code: `export default function Forbidden() {
  return <h1>Access denied</h1>;
}`,
  },
  "A dynamic route segment": {
    title: "Dynamic segment",
    code: `// app/blog/[slug]/page.tsx
export default async function Page({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  return <h1>{slug}</h1>;
}`,
  },
  "A route group that does not affect the URL path": {
    title: "Route group",
    code: `app
  (marketing)
    about
      page.tsx

// URL: /about`,
  },
  "next/link": {
    title: "Link component",
    code: `import Link from "next/link";

export function Nav() {
  return <Link href="/docs">Docs</Link>;
}`,
  },
  "next/image": {
    title: "Image component",
    code: `import Image from "next/image";

export function Avatar() {
  return <Image src="/avatar.png" alt="Avatar" width={64} height={64} />;
}`,
  },
  "next/script": {
    title: "Script component",
    code: `import Script from "next/script";

export default function Page() {
  return <Script src="https://example.com/widget.js" strategy="lazyOnload" />;
}`,
  },
  "next/font": {
    title: "Font optimization",
    code: `import { Geist } from "next/font/google";

const geist = Geist({ subsets: ["latin"] });`,
  },
  "next/form": {
    title: "Form component",
    code: `import Form from "next/form";

export default function Search() {
  return <Form action="/search"><input name="q" /></Form>;
}`,
  },
  "'use client'": {
    title: "Client Component",
    code: `"use client";

import { useState } from "react";

export function Counter() {
  const [count, setCount] = useState(0);
  return <button onClick={() => setCount(count + 1)}>{count}</button>;
}`,
  },
  "'use server'": {
    title: "Server Action",
    code: `"use server";

export async function saveProfile(formData: FormData) {
  // mutate data on the server
}`,
  },
  "'use cache'": {
    title: "Cached work",
    code: `async function getPosts() {
  "use cache";
  return db.posts.findMany();
}`,
  },
  "'use cache: remote'": {
    title: "Remote cache scope",
    code: `async function getSharedData() {
  "use cache: remote";
  return fetchSharedData();
}`,
  },
  "'use cache: private'": {
    title: "Private cache scope",
    code: `async function getUserData() {
  "use cache: private";
  return fetchCurrentUser();
}`,
  },
  redirect: {
    title: "redirect",
    code: `import { redirect } from "next/navigation";

export default function Page() {
  redirect("/login");
}`,
  },
  permanentRedirect: {
    title: "permanentRedirect",
    code: `import { permanentRedirect } from "next/navigation";

export default function Page() {
  permanentRedirect("/new-path");
}`,
  },
  notFound: {
    title: "notFound",
    code: `import { notFound } from "next/navigation";

if (!post) {
  notFound();
}`,
  },
  forbidden: {
    title: "forbidden",
    code: `import { forbidden } from "next/navigation";

if (!canView) {
  forbidden();
}`,
  },
  unauthorized: {
    title: "unauthorized",
    code: `import { unauthorized } from "next/navigation";

if (!user) {
  unauthorized();
}`,
  },
  refresh: {
    title: "refresh",
    code: `"use server";

import { refresh } from "next/cache";

export async function updateItem() {
  refresh();
}`,
  },
  cookies: {
    title: "cookies",
    code: `import { cookies } from "next/headers";

export default async function Page() {
  const store = await cookies();
  return <p>{store.get("theme")?.value}</p>;
}`,
  },
  headers: {
    title: "headers",
    code: `import { headers } from "next/headers";

export default async function Page() {
  const list = await headers();
  return <p>{list.get("user-agent")}</p>;
}`,
  },
  generateMetadata: {
    title: "generateMetadata",
    code: `export async function generateMetadata() {
  return { title: "Docs" };
}`,
  },
  generateStaticParams: {
    title: "generateStaticParams",
    code: `export async function generateStaticParams() {
  return [{ slug: "getting-started" }];
}`,
  },
  generateViewport: {
    title: "generateViewport",
    code: `export function generateViewport() {
  return { themeColor: "#111827" };
}`,
  },
  generateSitemaps: {
    title: "generateSitemaps",
    code: `export async function generateSitemaps() {
  return [{ id: 0 }, { id: 1 }];
}`,
  },
  generateImageMetadata: {
    title: "generateImageMetadata",
    code: `export function generateImageMetadata() {
  return [{ id: "hero", size: { width: 1200, height: 630 } }];
}`,
  },
  ImageResponse: {
    title: "ImageResponse",
    code: `import { ImageResponse } from "next/og";

export function GET() {
  return new ImageResponse(<div>Hello</div>);
}`,
  },
  revalidatePath: {
    title: "revalidatePath",
    code: `"use server";

import { revalidatePath } from "next/cache";

export async function save() {
  revalidatePath("/posts");
}`,
  },
  revalidateTag: {
    title: "revalidateTag",
    code: `"use server";

import { revalidateTag } from "next/cache";

export async function save() {
  revalidateTag("posts");
}`,
  },
  cacheTag: {
    title: "cacheTag",
    code: `import { cacheTag } from "next/cache";

export async function getPosts() {
  "use cache";
  cacheTag("posts");
}`,
  },
  cacheLife: {
    title: "cacheLife",
    code: `import { cacheLife } from "next/cache";

export async function getPosts() {
  "use cache";
  cacheLife("hours");
}`,
  },
  usePathname: {
    title: "usePathname",
    code: `"use client";

import { usePathname } from "next/navigation";

export function CurrentPath() {
  return <p>{usePathname()}</p>;
}`,
  },
  useParams: {
    title: "useParams",
    code: `"use client";

import { useParams } from "next/navigation";

export function Slug() {
  const params = useParams<{ slug: string }>();
  return <p>{params.slug}</p>;
}`,
  },
  useSearchParams: {
    title: "useSearchParams",
    code: `"use client";

import { useSearchParams } from "next/navigation";

export function Query() {
  return <p>{useSearchParams().get("q")}</p>;
}`,
  },
  useRouter: {
    title: "useRouter",
    code: `"use client";

import { useRouter } from "next/navigation";

export function Button() {
  const router = useRouter();
  return <button onClick={() => router.push("/")}>Home</button>;
}`,
  },
  useReportWebVitals: {
    title: "useReportWebVitals",
    code: `"use client";

import { useReportWebVitals } from "next/web-vitals";

export function Vitals() {
  useReportWebVitals((metric) => console.log(metric));
}`,
  },
  useSelectedLayoutSegment: {
    title: "useSelectedLayoutSegment",
    code: `"use client";

import { useSelectedLayoutSegment } from "next/navigation";

export function ActiveSegment() {
  return <p>{useSelectedLayoutSegment()}</p>;
}`,
  },
  useSelectedLayoutSegments: {
    title: "useSelectedLayoutSegments",
    code: `"use client";

import { useSelectedLayoutSegments } from "next/navigation";

export function ActiveSegments() {
  return <p>{useSelectedLayoutSegments().join("/")}</p>;
}`,
  },
  useLinkStatus: {
    title: "useLinkStatus",
    code: `"use client";

import { useLinkStatus } from "next/link";

export function Status() {
  const status = useLinkStatus();
  return <span>{status.pending ? "Loading" : "Ready"}</span>;
}`,
  },
  NextResponse: {
    title: "NextResponse",
    code: `import { NextResponse } from "next/server";

export function GET() {
  return NextResponse.json({ ok: true });
}`,
  },
  NextRequest: {
    title: "NextRequest",
    code: `import type { NextRequest } from "next/server";

export function GET(request: NextRequest) {
  return Response.json({ path: request.nextUrl.pathname });
}`,
  },
  "export const runtime = 'edge'": {
    title: "Edge Runtime",
    code: `export const runtime = "edge";

export function GET() {
  return Response.json({ runtime: "edge" });
}`,
  },
  "next dev": {
    title: "Development server",
    code: `npm run dev
# or
npx next dev`,
  },
  "next build": {
    title: "Production build",
    code: `npm run build
# or
npx next build`,
  },
  "next start": {
    title: "Production server",
    code: `npm run build
npm run start`,
  },
  "next info": {
    title: "Environment info",
    code: `npx next info`,
  },
  "next typegen": {
    title: "Type generation",
    code: `npx next typegen`,
  },
  "next telemetry": {
    title: "Telemetry settings",
    code: `npx next telemetry status
npx next telemetry disable`,
  },
  "create-next-app": {
    title: "Create an app",
    code: `npx create-next-app@latest my-app`,
  },
  "--turbo": {
    title: "Turbopack dev flag",
    code: `npx next dev --turbo`,
  },
  basePath: {
    title: "next.config.ts",
    code: `import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  basePath: "/docs",
};

export default nextConfig;`,
  },
  images: {
    title: "Remote image config",
    code: `const nextConfig = {
  images: {
    remotePatterns: [new URL("https://images.example.com/**")],
  },
};

export default nextConfig;`,
  },
  rewrites: {
    title: "Rewrite config",
    code: `const nextConfig = {
  async rewrites() {
    return [{ source: "/blog/:slug", destination: "/news/:slug" }];
  },
};`,
  },
  redirects: {
    title: "Redirect config",
    code: `const nextConfig = {
  async redirects() {
    return [{ source: "/old", destination: "/new", permanent: true }];
  },
};`,
  },
  output: {
    title: "Output mode",
    code: `const nextConfig = {
  output: "standalone",
};`,
  },
  transpilePackages: {
    title: "Transpile packages",
    code: `const nextConfig = {
  transpilePackages: ["@acme/ui"],
};`,
  },
  adapterPath: {
    title: "Adapter path",
    code: `const nextConfig = {
  adapterPath: require.resolve("./adapter"),
};`,
  },
};

const beginnerSeeds: QuestionSeed[] = [
  {
    prompt: "Which file convention defines the UI for a route segment?",
    correct: "page.tsx",
    distractors: ["route.ts", "loading.tsx", "next.config.ts"],
    explanation: "In the App Router, a page file exports the UI for a route.",
  },
  {
    prompt: "What does layout.tsx define?",
    correct: "Shared UI that wraps pages and child layouts",
    distractors: ["Only API endpoints", "Only image metadata", "Only CLI settings"],
    explanation: "Layouts preserve shared UI around routes as users navigate.",
  },
  {
    prompt: "Which file convention displays a fallback while a route segment loads?",
    correct: "loading.tsx",
    distractors: ["default.tsx", "template.tsx", "robots.ts"],
    explanation: "loading.tsx creates an instant loading UI for a segment.",
  },
  {
    prompt: "Which file convention handles unexpected errors in a route segment?",
    correct: "error.tsx",
    distractors: ["not-found.tsx", "manifest.ts", "proxy.ts"],
    explanation: "error.tsx defines an error boundary UI for its segment.",
  },
  {
    prompt: "Which file convention creates an HTTP endpoint in the App Router?",
    correct: "route.ts",
    distractors: ["page.tsx", "layout.tsx", "template.tsx"],
    explanation: "route.ts files define route handlers for HTTP methods.",
  },
  {
    prompt: "What do square brackets in a folder name like [slug] create?",
    correct: "A dynamic route segment",
    distractors: ["A route group", "A static asset folder", "A metadata file"],
    explanation: "Dynamic segments capture URL values such as a slug or id.",
  },
  {
    prompt: "What do parentheses in a folder name like (marketing) create?",
    correct: "A route group that does not affect the URL path",
    distractors: ["A required API route", "A CSS module boundary", "A public asset namespace"],
    explanation: "Route groups organize routes without adding path segments.",
  },
  {
    prompt: "Where are static files served from the site root commonly placed?",
    correct: "public",
    distractors: ["src/app", "node_modules", ".next"],
    explanation: "Files in public are served as static assets from the root path.",
  },
  {
    prompt: "What does the src folder convention help with?",
    correct: "Keeping application source code separate from project config files",
    distractors: ["Serving images automatically", "Changing the npm registry", "Disabling routing"],
    explanation: "Using src keeps app code organized away from root-level config.",
  },
  {
    prompt: "Which component should you use for client-side navigation between routes?",
    correct: "next/link",
    distractors: ["next/script", "next/font", "next/image"],
    explanation: "The Link component enables Next.js route navigation and prefetching behavior.",
  },
  {
    prompt: "Which component optimizes images in Next.js?",
    correct: "next/image",
    distractors: ["next/link", "next/form", "next/script"],
    explanation: "The Image component provides optimization features for images.",
  },
  {
    prompt: "Which component helps load third-party scripts with controlled strategies?",
    correct: "next/script",
    distractors: ["next/font", "next/link", "next/image"],
    explanation: "Script lets you choose when and how external scripts load.",
  },
  {
    prompt: "Which Next.js feature helps optimize and self-host fonts?",
    correct: "next/font",
    distractors: ["next/image", "next/link", "next/cache"],
    explanation: "next/font integrates font loading and optimization into the app.",
  },
  {
    prompt: "Which component supports form submissions with navigation behavior?",
    correct: "next/form",
    distractors: ["next/script", "next/image", "next/link"],
    explanation: "The Form component extends HTML forms for Next.js navigation flows.",
  },
  {
    prompt: "Which directive marks a component boundary that can use state and event handlers?",
    correct: "'use client'",
    distractors: ["'use server'", "'use cache'", "'use route'"],
    explanation: "The 'use client' directive marks code that runs in the browser.",
  },
  {
    prompt: "Which directive marks server functions that can be called from client flows?",
    correct: "'use server'",
    distractors: ["'use client'", "'use edge'", "'use image'"],
    explanation: "'use server' identifies server-side functions or modules.",
  },
  {
    prompt: "Which directive opts work into Next.js cache semantics?",
    correct: "'use cache'",
    distractors: ["'use memo'", "'use static'", "'use route'"],
    explanation: "'use cache' is part of the Cache Components model.",
  },
  {
    prompt: "Which function redirects a user to another route?",
    correct: "redirect",
    distractors: ["headers", "cookies", "userAgent"],
    explanation: "redirect interrupts rendering and sends the user to a new location.",
  },
  {
    prompt: "Which function renders the nearest not-found UI?",
    correct: "notFound",
    distractors: ["refresh", "after", "connection"],
    explanation: "notFound triggers the not-found boundary for the active route.",
  },
  {
    prompt: "Which function reads request cookies in Server Components and route handlers?",
    correct: "cookies",
    distractors: ["headers", "draftMode", "cacheLife"],
    explanation: "cookies provides access to incoming request cookie data.",
  },
  {
    prompt: "Which function reads incoming request headers?",
    correct: "headers",
    distractors: ["cookies", "redirect", "cacheTag"],
    explanation: "headers provides access to request header values.",
  },
  {
    prompt: "Which function defines page metadata dynamically?",
    correct: "generateMetadata",
    distractors: ["generateStaticParams", "generateViewport", "generateSitemaps"],
    explanation: "generateMetadata creates metadata based on route data.",
  },
  {
    prompt: "Which function prebuilds dynamic route params at build time?",
    correct: "generateStaticParams",
    distractors: ["generateMetadata", "revalidatePath", "permanentRedirect"],
    explanation: "generateStaticParams returns params for static dynamic routes.",
  },
  {
    prompt: "Which guide topic focuses on submitting and validating user input?",
    correct: "Forms",
    distractors: ["Videos", "MDX", "Scripts"],
    explanation: "The Forms guide covers form handling patterns in Next.js.",
  },
  {
    prompt: "Which guide topic explains .env files and runtime variables?",
    correct: "Environment variables",
    distractors: ["OpenTelemetry", "Multi-zones", "View transitions"],
    explanation: "The environment variables guide covers loading and using env values.",
  },
  {
    prompt: "Which guide topic helps protect routes and user sessions?",
    correct: "Authentication",
    distractors: ["Sass", "MDX", "Package bundling"],
    explanation: "The authentication guide covers auth patterns for Next.js apps.",
  },
  {
    prompt: "Which guide topic helps find problems during development?",
    correct: "Debugging",
    distractors: ["CDN caching", "Static exports", "JSON-LD"],
    explanation: "The debugging guide focuses on diagnosing application issues.",
  },
  {
    prompt: "Which CLI command starts the development server?",
    correct: "next dev",
    distractors: ["next start", "next info", "create-next-app"],
    explanation: "next dev starts the local development server.",
  },
  {
    prompt: "Which CLI command creates an optimized production build?",
    correct: "next build",
    distractors: ["next dev", "next lint", "next telemetry"],
    explanation: "next build compiles and validates the production app.",
  },
  {
    prompt: "Which CLI tool scaffolds a new Next.js project?",
    correct: "create-next-app",
    distractors: ["next start", "next info", "next typegen"],
    explanation: "create-next-app creates a new project with chosen defaults.",
  },
];

const intermediateSeeds: QuestionSeed[] = [
  {
    prompt: "What does revalidatePath do?",
    correct: "Invalidates cached data for a specific path",
    distractors: ["Reads request cookies", "Creates a new layout", "Loads a font file"],
    explanation: "revalidatePath refreshes cached data associated with a path.",
  },
  {
    prompt: "What does revalidateTag do?",
    correct: "Invalidates cached data associated with a cache tag",
    distractors: ["Changes the URL path", "Creates a route group", "Loads a script"],
    explanation: "Tag-based revalidation lets related cached work be refreshed together.",
  },
  {
    prompt: "What is cacheTag used for?",
    correct: "Tagging cached work for later invalidation",
    distractors: ["Creating CSS classes", "Selecting route params", "Reading the user agent"],
    explanation: "cacheTag associates cached results with a named tag.",
  },
  {
    prompt: "What is cacheLife used for?",
    correct: "Configuring how long cached work remains fresh",
    distractors: ["Changing image width", "Starting the dev server", "Creating form fields"],
    explanation: "cacheLife controls freshness windows for cached work.",
  },
  {
    prompt: "What does draftMode help preview?",
    correct: "Unpublished or draft content",
    distractors: ["Only static images", "Only CLI output", "Only route groups"],
    explanation: "Draft Mode lets editors preview content before it is public.",
  },
  {
    prompt: "Which function creates a permanent redirect?",
    correct: "permanentRedirect",
    distractors: ["redirect", "refresh", "after"],
    explanation: "permanentRedirect indicates a lasting redirect to another URL.",
  },
  {
    prompt: "Which hook returns the current pathname in a Client Component?",
    correct: "usePathname",
    distractors: ["useParams", "useRouter", "useSearchParams"],
    explanation: "usePathname reads the current URL pathname on the client.",
  },
  {
    prompt: "Which hook reads dynamic route params in a Client Component?",
    correct: "useParams",
    distractors: ["usePathname", "useReportWebVitals", "useLinkStatus"],
    explanation: "useParams provides filled dynamic segment values.",
  },
  {
    prompt: "Which hook reads URL query string values?",
    correct: "useSearchParams",
    distractors: ["useSelectedLayoutSegment", "useParams", "useRouter"],
    explanation: "useSearchParams exposes read-only URL search parameters.",
  },
  {
    prompt: "Which hook imperatively navigates from a Client Component?",
    correct: "useRouter",
    distractors: ["usePathname", "useParams", "useLinkStatus"],
    explanation: "useRouter provides client navigation methods such as push and refresh.",
  },
  {
    prompt: "Which file convention defines metadata assets like robots or sitemap files?",
    correct: "Metadata file conventions",
    distractors: ["Route groups", "Parallel routes", "Template files"],
    explanation: "Metadata conventions include files such as robots, sitemap, and manifest.",
  },
  {
    prompt: "What does template.tsx do differently from layout.tsx?",
    correct: "Creates a new instance for each navigation",
    distractors: ["Defines HTTP methods", "Serves static files", "Runs only in the Edge Runtime"],
    explanation: "Templates remount on navigation, unlike layouts that preserve state.",
  },
  {
    prompt: "What are parallel routes designed for?",
    correct: "Rendering multiple route branches in the same layout",
    distractors: ["Serving public files", "Replacing next.config.js", "Disabling dynamic routes"],
    explanation: "Parallel routes use slots to compose multiple route trees.",
  },
  {
    prompt: "What are intercepting routes designed for?",
    correct: "Showing a route in a different navigation context, such as a modal",
    distractors: ["Adding CSS variables", "Running next build", "Loading environment variables"],
    explanation: "Intercepting routes let one route appear within another route context.",
  },
  {
    prompt: "What does default.tsx provide for parallel routes?",
    correct: "Fallback UI for unmatched slots",
    distractors: ["A global error page", "A font optimizer", "A cache tag"],
    explanation: "default.tsx renders when a parallel route slot has no active match.",
  },
  {
    prompt: "Which next.config.js option can set a path prefix for the whole app?",
    correct: "basePath",
    distractors: ["images", "typedRoutes", "compress"],
    explanation: "basePath serves the app under a configured URL prefix.",
  },
  {
    prompt: "Which next.config.js option configures remote image sources?",
    correct: "images",
    distractors: ["headers", "rewrites", "eslint"],
    explanation: "The images config controls image optimization behavior and allowed sources.",
  },
  {
    prompt: "Which next.config.js option adds custom HTTP headers?",
    correct: "headers",
    distractors: ["redirects", "rewrites", "output"],
    explanation: "headers lets you define custom response headers for routes.",
  },
  {
    prompt: "Which next.config.js option maps one incoming path to another destination without changing the URL?",
    correct: "rewrites",
    distractors: ["redirects", "headers", "distDir"],
    explanation: "Rewrites proxy or map requests while preserving the visible URL.",
  },
  {
    prompt: "Which next.config.js option sends users to a different URL?",
    correct: "redirects",
    distractors: ["rewrites", "headers", "pageExtensions"],
    explanation: "Redirects change the browser destination to another URL.",
  },
  {
    prompt: "Which config option enables type-safe route links?",
    correct: "typedRoutes",
    distractors: ["compress", "poweredByHeader", "assetPrefix"],
    explanation: "typedRoutes adds type checking for routes in supported navigation APIs.",
  },
  {
    prompt: "Which config option changes where build output is written?",
    correct: "distDir",
    distractors: ["basePath", "images", "reactStrictMode"],
    explanation: "distDir customizes the build output directory.",
  },
  {
    prompt: "Which guide covers refreshing cached pages over time or on demand?",
    correct: "Incremental Static Regeneration",
    distractors: ["MDX", "Sass", "Videos"],
    explanation: "ISR lets static content be updated after initial generation.",
  },
  {
    prompt: "Which guide explains the mechanics behind cache refresh behavior?",
    correct: "How revalidation works",
    distractors: ["View transitions", "Scripts", "Local development"],
    explanation: "The revalidation guide explains path, tag, and cache refresh flows.",
  },
  {
    prompt: "Which guide focuses on reducing risk when handling sensitive data?",
    correct: "Data security",
    distractors: ["Tailwind v3 CSS", "Videos", "MDX"],
    explanation: "The data security guide covers protecting sensitive application data.",
  },
  {
    prompt: "Which guide covers adding security headers and script policies?",
    correct: "Content Security Policy",
    distractors: ["JSON-LD", "OpenTelemetry", "Multi-zones"],
    explanation: "The CSP guide covers policies that restrict what the browser can execute.",
  },
  {
    prompt: "Which guide covers loading components only when needed?",
    correct: "Lazy loading",
    distractors: ["Environment variables", "Static exports", "Forms"],
    explanation: "Lazy loading helps defer code until it is needed.",
  },
  {
    prompt: "Which guide covers adding structured data for search engines?",
    correct: "JSON-LD",
    distractors: ["Scripts", "Debugging", "Authentication"],
    explanation: "The JSON-LD guide covers structured data in Next.js pages.",
  },
  {
    prompt: "Which CLI command starts a built production app?",
    correct: "next start",
    distractors: ["next dev", "next build", "next info"],
    explanation: "next start runs the production server after next build.",
  },
  {
    prompt: "Which CLI command prints environment information for debugging?",
    correct: "next info",
    distractors: ["next telemetry", "next start", "create-next-app"],
    explanation: "next info reports system and package details useful for issue reports.",
  },
];

const advancedSeeds: QuestionSeed[] = [
  {
    prompt: "What is the Edge Runtime optimized for?",
    correct: "Low-latency code using Web-standard APIs near users",
    distractors: ["Running every Node.js API", "Compiling CSS only", "Serving package-lock files"],
    explanation: "The Edge Runtime runs lightweight code close to users with web APIs.",
  },
  {
    prompt: "Which route segment config selects the Edge Runtime?",
    correct: "export const runtime = 'edge'",
    distractors: ["export const mode = 'edge'", "export const cache = 'edge'", "export const router = 'edge'"],
    explanation: "The runtime segment config can opt supported routes into edge execution.",
  },
  {
    prompt: "What is Turbopack in Next.js?",
    correct: "A bundler used by Next.js for development and builds",
    distractors: ["An image format", "A database adapter", "A route file convention"],
    explanation: "Turbopack is the Rust-based bundler integrated with Next.js.",
  },
  {
    prompt: "Which config area customizes Turbopack behavior?",
    correct: "next.config.js turbopack options",
    distractors: ["public folder files", "metadata robots files", "route group names"],
    explanation: "Next.js exposes Turbopack-related options in next.config.js.",
  },
  {
    prompt: "What does the Adapters API help platform authors do?",
    correct: "Integrate Next.js output with custom hosting runtimes",
    distractors: ["Write CSS utilities", "Create React hooks", "Optimize SVG icons"],
    explanation: "Adapters help hosting providers connect Next.js builds to their runtime.",
  },
  {
    prompt: "What is an adapter responsible for at a high level?",
    correct: "Mapping Next.js build outputs and requests to a target platform",
    distractors: ["Authoring page content", "Renaming CSS classes", "Choosing quiz answers"],
    explanation: "Adapters bridge Next.js routing and output with platform-specific behavior.",
  },
  {
    prompt: "Which adapter docs area focuses on matching requests to Next.js routes?",
    correct: "Routing with Next routing",
    distractors: ["Font loading", "Image alt text", "JSON-LD schemas"],
    explanation: "Adapter routing docs explain how platforms invoke the right Next entrypoint.",
  },
  {
    prompt: "Which adapter docs area covers validating adapter behavior?",
    correct: "Testing adapters",
    distractors: ["Debugging CSS", "Using next/image", "Writing MDX"],
    explanation: "Testing adapter behavior is part of building a reliable platform integration.",
  },
  {
    prompt: "Which adapter docs area covers platform runtime connections?",
    correct: "Runtime integration",
    distractors: ["Link prefetching", "Form validation", "Sass variables"],
    explanation: "Runtime integration connects Next.js server behavior to the target host.",
  },
  {
    prompt: "Which guide covers deploying when you are not using Vercel?",
    correct: "Deploying to platforms",
    distractors: ["Forms", "JSON-LD", "MDX"],
    explanation: "The deploying guide covers requirements for platform deployment.",
  },
  {
    prompt: "Which guide covers running Next.js on your own infrastructure?",
    correct: "Self-hosting",
    distractors: ["View transitions", "Scripts", "Videos"],
    explanation: "The self-hosting guide covers production behavior outside managed hosting.",
  },
  {
    prompt: "Which guide covers exporting a fully static app?",
    correct: "Static exports",
    distractors: ["Authentication", "OpenTelemetry", "CSP"],
    explanation: "Static exports cover output suitable for static hosting.",
  },
  {
    prompt: "Which guide covers splitting one product across multiple Next.js apps?",
    correct: "Multi-zones",
    distractors: ["Forms", "MDX", "Sass"],
    explanation: "Multi-zones let multiple Next.js apps compose under one domain.",
  },
  {
    prompt: "Which guide covers tenant-specific routing and behavior?",
    correct: "Multi-tenant",
    distractors: ["Videos", "Tailwind v3 CSS", "Local development"],
    explanation: "The multi-tenant guide focuses on serving multiple tenants from one app.",
  },
  {
    prompt: "Which guide covers observability with traces and spans?",
    correct: "OpenTelemetry",
    distractors: ["JSON-LD", "Fonts", "Scripts"],
    explanation: "The OpenTelemetry guide covers instrumenting apps for observability.",
  },
  {
    prompt: "Which file convention registers server-side observability setup?",
    correct: "instrumentation.ts",
    distractors: ["instrumentation-client.ts", "template.tsx", "default.tsx"],
    explanation: "instrumentation.ts runs setup code for server-side instrumentation.",
  },
  {
    prompt: "Which file convention registers browser-side instrumentation setup?",
    correct: "instrumentation-client.ts",
    distractors: ["instrumentation.ts", "route.ts", "proxy.ts"],
    explanation: "instrumentation-client.ts handles client-side instrumentation setup.",
  },
  {
    prompt: "Which function schedules work after a response is sent?",
    correct: "after",
    distractors: ["connection", "headers", "cacheLife"],
    explanation: "after lets supported work run after the response lifecycle.",
  },
  {
    prompt: "Which function can wait for an incoming request before continuing rendering?",
    correct: "connection",
    distractors: ["cookies", "cacheTag", "generateViewport"],
    explanation: "connection is used when rendering should depend on an actual request.",
  },
  {
    prompt: "Which function returns a Web Response helper from Next.js?",
    correct: "NextResponse",
    distractors: ["NextImage", "NextFont", "NextLink"],
    explanation: "NextResponse extends the standard Response API for Next.js workflows.",
  },
  {
    prompt: "Which function wrapper represents an incoming request with Next.js helpers?",
    correct: "NextRequest",
    distractors: ["NextHeaders", "NextRoute", "NextCache"],
    explanation: "NextRequest extends the standard Request API with Next.js conveniences.",
  },
  {
    prompt: "Which guide covers Partial Prerendering support for platforms?",
    correct: "PPR platform guide",
    distractors: ["Forms", "Videos", "Sass"],
    explanation: "The PPR platform guide is aimed at platforms supporting Partial Prerendering.",
  },
  {
    prompt: "Which guide covers moving an app to Cache Components?",
    correct: "Migrating to Cache Components",
    distractors: ["Migrating from CRA", "Tailwind v3 CSS", "Static exports"],
    explanation: "This guide covers adopting the newer Cache Components model.",
  },
  {
    prompt: "Which directive caches data in a remote cache scope?",
    correct: "'use cache: remote'",
    distractors: ["'use client: remote'", "'use server: edge'", "'use route: cache'"],
    explanation: "The remote cache directive is documented under cache directives.",
  },
  {
    prompt: "Which directive caches data in a private scope?",
    correct: "'use cache: private'",
    distractors: ["'use private'", "'use server: private'", "'use client: cache'"],
    explanation: "Private cache scope is documented with the cache directives.",
  },
  {
    prompt: "Which config option chooses standalone or export output modes?",
    correct: "output",
    distractors: ["basePath", "headers", "images"],
    explanation: "The output config changes the generated deployment output mode.",
  },
  {
    prompt: "Which config option can transpile dependencies from node_modules?",
    correct: "transpilePackages",
    distractors: ["typedRoutes", "distDir", "compress"],
    explanation: "transpilePackages asks Next.js to transpile selected packages.",
  },
  {
    prompt: "Which config option controls whether browser source maps are emitted in production?",
    correct: "productionBrowserSourceMaps",
    distractors: ["reactStrictMode", "assetPrefix", "cacheLife"],
    explanation: "productionBrowserSourceMaps controls production client source map output.",
  },
  {
    prompt: "Which guide covers reducing memory pressure during builds or development?",
    correct: "Memory usage",
    distractors: ["JSON-LD", "Videos", "Authentication"],
    explanation: "The memory usage guide focuses on diagnosing and reducing memory use.",
  },
  {
    prompt: "Which guide provides a readiness checklist before launch?",
    correct: "Production checklist",
    distractors: ["MDX", "Forms", "Local development"],
    explanation: "The production checklist helps review reliability, performance, and security.",
  },
];

const beginnerExtraSeeds: QuestionSeed[] = [
  {
    prompt: "Which file convention shows UI when notFound is triggered?",
    correct: "not-found.tsx",
    distractors: ["error.tsx", "loading.tsx", "route.ts"],
    explanation: "not-found.tsx renders the segment's not found UI.",
  },
  {
    prompt: "Which metadata file can define browser install information for a PWA?",
    correct: "manifest",
    distractors: ["robots", "sitemap", "default"],
    explanation: "The manifest file convention defines web app manifest data.",
  },
  {
    prompt: "Which metadata file tells crawlers what they can access?",
    correct: "robots",
    distractors: ["sitemap", "manifest", "template"],
    explanation: "robots files communicate crawler rules for the site.",
  },
  {
    prompt: "Which metadata file lists site URLs for search engines?",
    correct: "sitemap",
    distractors: ["robots", "manifest", "favicon"],
    explanation: "Sitemap files expose URLs that search engines can discover.",
  },
  {
    prompt: "Which file convention can generate Open Graph preview images?",
    correct: "opengraph-image",
    distractors: ["template", "default", "proxy"],
    explanation: "opengraph-image files define social sharing images.",
  },
  {
    prompt: "Which file convention handles unauthorized access UI?",
    correct: "unauthorized.tsx",
    distractors: ["forbidden.tsx", "not-found.tsx", "loading.tsx"],
    explanation: "unauthorized.tsx renders UI for unauthorized states.",
  },
  {
    prompt: "Which file convention handles forbidden access UI?",
    correct: "forbidden.tsx",
    distractors: ["unauthorized.tsx", "error.tsx", "default.tsx"],
    explanation: "forbidden.tsx renders UI for forbidden states.",
  },
  {
    prompt: "Which function can trigger forbidden UI?",
    correct: "forbidden",
    distractors: ["unauthorized", "notFound", "redirect"],
    explanation: "The forbidden function triggers the forbidden boundary.",
  },
  {
    prompt: "Which function can trigger unauthorized UI?",
    correct: "unauthorized",
    distractors: ["forbidden", "refresh", "headers"],
    explanation: "The unauthorized function triggers the unauthorized boundary.",
  },
  {
    prompt: "Which function refreshes the current route from a Server Action?",
    correct: "refresh",
    distractors: ["redirect", "headers", "cacheTag"],
    explanation: "refresh tells the client router to refresh route data.",
  },
  {
    prompt: "Which function can define viewport metadata?",
    correct: "generateViewport",
    distractors: ["generateMetadata", "generateSitemaps", "generateStaticParams"],
    explanation: "generateViewport defines viewport-related metadata dynamically.",
  },
  {
    prompt: "Which function can generate multiple sitemap files?",
    correct: "generateSitemaps",
    distractors: ["generateMetadata", "generateViewport", "generateImageMetadata"],
    explanation: "generateSitemaps supports creating multiple sitemap outputs.",
  },
  {
    prompt: "Which function can generate metadata for image routes?",
    correct: "generateImageMetadata",
    distractors: ["generateMetadata", "ImageResponse", "generateViewport"],
    explanation: "generateImageMetadata supports image metadata generation.",
  },
  {
    prompt: "Which API creates dynamic images using JSX-like syntax?",
    correct: "ImageResponse",
    distractors: ["NextResponse", "NextRequest", "generateViewport"],
    explanation: "ImageResponse is used for dynamically generated images.",
  },
  {
    prompt: "Which hook reports Core Web Vitals from a Client Component?",
    correct: "useReportWebVitals",
    distractors: ["useRouter", "usePathname", "useParams"],
    explanation: "useReportWebVitals lets apps observe performance metrics.",
  },
  {
    prompt: "Which hook reads the active segment one level below a layout?",
    correct: "useSelectedLayoutSegment",
    distractors: ["useSelectedLayoutSegments", "useSearchParams", "useLinkStatus"],
    explanation: "useSelectedLayoutSegment returns a single active child segment.",
  },
  {
    prompt: "Which hook reads all active segments below a layout?",
    correct: "useSelectedLayoutSegments",
    distractors: ["useSelectedLayoutSegment", "usePathname", "useRouter"],
    explanation: "useSelectedLayoutSegments returns active child route segments.",
  },
  {
    prompt: "Which hook can read Link navigation status?",
    correct: "useLinkStatus",
    distractors: ["useRouter", "useParams", "usePathname"],
    explanation: "useLinkStatus exposes status information for link navigation.",
  },
  {
    prompt: "Which guide covers adding MDX content to a Next.js app?",
    correct: "MDX",
    distractors: ["Videos", "Sass", "Scripts"],
    explanation: "The MDX guide covers Markdown with JSX in Next.js.",
  },
  {
    prompt: "Which guide covers Sass setup?",
    correct: "Sass",
    distractors: ["MDX", "JSON-LD", "Authentication"],
    explanation: "The Sass guide explains using Sass stylesheets.",
  },
  {
    prompt: "Which guide covers adding videos to pages?",
    correct: "Videos",
    distractors: ["Forms", "Debugging", "OpenTelemetry"],
    explanation: "The Videos guide covers video usage patterns.",
  },
  {
    prompt: "Which guide covers adding third-party scripts?",
    correct: "Scripts",
    distractors: ["Forms", "MDX", "Memory usage"],
    explanation: "The Scripts guide covers loading and managing scripts.",
  },
  {
    prompt: "Which guide covers progressive web app features?",
    correct: "Progressive Web Apps",
    distractors: ["Static exports", "OpenTelemetry", "Multi-zones"],
    explanation: "The PWA guide covers installable and offline-capable app patterns.",
  },
  {
    prompt: "Which guide covers app behavior during local development?",
    correct: "Local development",
    distractors: ["Production checklist", "Self-hosting", "CDN caching"],
    explanation: "The local development guide explains development-time behavior.",
  },
  {
    prompt: "Which guide covers preserving UI state during navigation?",
    correct: "Preserving UI state",
    distractors: ["Data security", "Videos", "JSON-LD"],
    explanation: "This guide covers keeping user interface state across transitions.",
  },
  {
    prompt: "Which guide covers automatic route prefetch behavior?",
    correct: "Prefetching",
    distractors: ["Sass", "Forms", "MDX"],
    explanation: "The Prefetching guide explains how navigation can be prepared early.",
  },
  {
    prompt: "Which guide covers smooth page transition APIs?",
    correct: "View transitions",
    distractors: ["Authentication", "Testing", "Scripts"],
    explanation: "The View transitions guide covers animated transitions between views.",
  },
  {
    prompt: "Which testing guide covers browser automation with Playwright?",
    correct: "Playwright",
    distractors: ["Jest", "Vitest", "Cypress"],
    explanation: "The Playwright guide covers end-to-end testing with Playwright.",
  },
  {
    prompt: "Which testing guide covers unit tests with Vitest?",
    correct: "Vitest",
    distractors: ["Playwright", "Cypress", "Jest"],
    explanation: "The Vitest guide covers setting up Vitest with Next.js.",
  },
  {
    prompt: "Which testing guide covers component or end-to-end tests with Cypress?",
    correct: "Cypress",
    distractors: ["Vitest", "Jest", "Playwright"],
    explanation: "The Cypress guide covers using Cypress in Next.js projects.",
  },
];

const intermediateExtraSeeds: QuestionSeed[] = [
  {
    prompt: "Which config option changes allowed page file extensions?",
    correct: "pageExtensions",
    distractors: ["basePath", "images", "assetPrefix"],
    explanation: "pageExtensions controls which file extensions count as pages.",
  },
  {
    prompt: "Which config option enables gzip compression in the Next.js server?",
    correct: "compress",
    distractors: ["poweredByHeader", "distDir", "typedRoutes"],
    explanation: "compress controls response compression for the Next.js server.",
  },
  {
    prompt: "Which config option removes or keeps the X-Powered-By header?",
    correct: "poweredByHeader",
    distractors: ["headers", "compress", "output"],
    explanation: "poweredByHeader controls the X-Powered-By response header.",
  },
  {
    prompt: "Which config option sets a prefix for static asset URLs?",
    correct: "assetPrefix",
    distractors: ["basePath", "distDir", "pageExtensions"],
    explanation: "assetPrefix changes where Next.js loads static assets from.",
  },
  {
    prompt: "Which config option adds or removes trailing slashes in routes?",
    correct: "trailingSlash",
    distractors: ["basePath", "typedRoutes", "reactStrictMode"],
    explanation: "trailingSlash controls whether routes end with a slash.",
  },
  {
    prompt: "Which config option customizes Sass behavior?",
    correct: "sassOptions",
    distractors: ["images", "headers", "output"],
    explanation: "sassOptions passes configuration to Sass.",
  },
  {
    prompt: "Which config option can externalize server packages from the bundle?",
    correct: "serverExternalPackages",
    distractors: ["transpilePackages", "optimizePackageImports", "pageExtensions"],
    explanation: "serverExternalPackages keeps selected packages external on the server.",
  },
  {
    prompt: "Which config option optimizes imports from selected packages?",
    correct: "optimizePackageImports",
    distractors: ["transpilePackages", "distDir", "headers"],
    explanation: "optimizePackageImports can rewrite imports for supported packages.",
  },
  {
    prompt: "Which config option controls React Strict Mode?",
    correct: "reactStrictMode",
    distractors: ["reactCompiler", "serverActions", "typedRoutes"],
    explanation: "reactStrictMode toggles React's Strict Mode behavior.",
  },
  {
    prompt: "Which config option enables React Compiler support?",
    correct: "reactCompiler",
    distractors: ["reactStrictMode", "mdxRs", "inlineCss"],
    explanation: "reactCompiler configures Next.js integration with React Compiler.",
  },
  {
    prompt: "Which config option controls Server Actions behavior?",
    correct: "serverActions",
    distractors: ["headers", "rewrites", "images"],
    explanation: "serverActions configures limits and behavior for Server Actions.",
  },
  {
    prompt: "Which config option controls TypeScript build behavior?",
    correct: "typescript",
    distractors: ["eslint", "typedRoutes", "pageExtensions"],
    explanation: "The typescript config controls TypeScript-related Next.js settings.",
  },
  {
    prompt: "Which config option controls ESLint behavior during builds?",
    correct: "eslint",
    distractors: ["typescript", "compress", "output"],
    explanation: "The eslint config controls ESLint checks in Next.js builds.",
  },
  {
    prompt: "Which config option creates a custom build identifier?",
    correct: "generateBuildId",
    distractors: ["deploymentId", "distDir", "basePath"],
    explanation: "generateBuildId lets apps customize the build id.",
  },
  {
    prompt: "Which config option sets a deployment identifier?",
    correct: "deploymentId",
    distractors: ["generateBuildId", "assetPrefix", "staleTimes"],
    explanation: "deploymentId identifies a deployment for asset and runtime behavior.",
  },
  {
    prompt: "Which config option controls client router cache stale times?",
    correct: "staleTimes",
    distractors: ["cacheLife", "cacheHandlers", "expireTime"],
    explanation: "staleTimes configures client-side router cache timing.",
  },
  {
    prompt: "Which config option defines custom cache lifetime profiles?",
    correct: "cacheLife",
    distractors: ["staleTimes", "cacheHandlers", "expireTime"],
    explanation: "cacheLife defines reusable cache lifetime profiles.",
  },
  {
    prompt: "Which config option defines custom cache storage handlers?",
    correct: "cacheHandlers",
    distractors: ["cacheLife", "headers", "rewrites"],
    explanation: "cacheHandlers configures cache storage integrations.",
  },
  {
    prompt: "Which config option enables Cache Components?",
    correct: "cacheComponents",
    distractors: ["serverComponentsHmrCache", "inlineCss", "cssChunking"],
    explanation: "cacheComponents enables the Cache Components model.",
  },
  {
    prompt: "Which config option controls CSS chunking behavior?",
    correct: "cssChunking",
    distractors: ["inlineCss", "useLightningcss", "sassOptions"],
    explanation: "cssChunking configures how CSS is split.",
  },
  {
    prompt: "Which config option can inline CSS into the document?",
    correct: "inlineCss",
    distractors: ["cssChunking", "sassOptions", "mdxRs"],
    explanation: "inlineCss controls inlining CSS for supported builds.",
  },
  {
    prompt: "Which config option enables Lightning CSS?",
    correct: "useLightningcss",
    distractors: ["inlineCss", "cssChunking", "webpack"],
    explanation: "useLightningcss configures Lightning CSS usage.",
  },
  {
    prompt: "Which config option customizes webpack?",
    correct: "webpack",
    distractors: ["turbopack", "typedRoutes", "output"],
    explanation: "webpack lets apps customize the webpack configuration.",
  },
  {
    prompt: "Which guide covers caching with a CDN?",
    correct: "CDN caching",
    distractors: ["CI build caching", "Forms", "Videos"],
    explanation: "The CDN caching guide covers cache behavior at CDN layers.",
  },
  {
    prompt: "Which guide covers speeding up CI with cached build artifacts?",
    correct: "CI build caching",
    distractors: ["CDN caching", "OpenTelemetry", "MDX"],
    explanation: "CI build caching focuses on faster repeated builds in CI.",
  },
  {
    prompt: "Which guide covers using Next.js as a backend for frontend layer?",
    correct: "Backend for frontend",
    distractors: ["Static exports", "Sass", "Videos"],
    explanation: "The BFF guide covers using Next.js to mediate frontend data needs.",
  },
  {
    prompt: "Which guide covers integrating AI agents with Next.js?",
    correct: "AI agents",
    distractors: ["Authentication", "JSON-LD", "Scripts"],
    explanation: "The AI agents guide covers agent-oriented patterns in Next.js.",
  },
  {
    prompt: "Which guide covers Model Context Protocol integration?",
    correct: "MCP",
    distractors: ["MDX", "PWA", "ISR"],
    explanation: "The MCP guide covers using Model Context Protocol with Next.js.",
  },
  {
    prompt: "Which guide covers bundling behavior for packages?",
    correct: "Package bundling",
    distractors: ["Package publishing", "Form actions", "Route groups"],
    explanation: "Package bundling covers how dependencies are included in builds.",
  },
  {
    prompt: "Which guide covers internationalized routing and content?",
    correct: "Internationalization",
    distractors: ["Multi-zones", "Authentication", "PPR platform guide"],
    explanation: "Internationalization covers locale-aware routing and content patterns.",
  },
];

const advancedExtraSeeds: QuestionSeed[] = [
  {
    prompt: "Which adapter docs area covers configuring an adapter path?",
    correct: "Configuration",
    distractors: ["Testing adapters", "Output types", "Routing information"],
    explanation: "Adapter configuration covers how a project points to adapter code.",
  },
  {
    prompt: "Which adapter docs area explains output variants an adapter may handle?",
    correct: "Output types",
    distractors: ["Runtime integration", "Use cases", "Testing adapters"],
    explanation: "Output types describe the build outputs adapters work with.",
  },
  {
    prompt: "Which adapter docs area explains how to call built server entrypoints?",
    correct: "Invoking entrypoints",
    distractors: ["Creating an adapter", "PPR platform guide", "Memory usage"],
    explanation: "Invoking entrypoints covers calling Next.js runtime outputs.",
  },
  {
    prompt: "Which adapter docs area explains how route metadata is exposed?",
    correct: "Routing information",
    distractors: ["Testing adapters", "Configuration", "Output types"],
    explanation: "Routing information documents data adapters use to match requests.",
  },
  {
    prompt: "Which adapter docs area starts from a new platform integration?",
    correct: "Creating an adapter",
    distractors: ["Using next/image", "MDX setup", "Font optimization"],
    explanation: "Creating an adapter introduces the adapter authoring workflow.",
  },
  {
    prompt: "Which adapter docs area explains when adapters are useful?",
    correct: "Use cases",
    distractors: ["CSS chunking", "Script loading", "Route groups"],
    explanation: "Use cases explain why and when a platform would use adapters.",
  },
  {
    prompt: "Which adapter topic covers Partial Prerendering implementation details?",
    correct: "Implementing PPR in an adapter",
    distractors: ["Testing with Vitest", "Using Link", "Adding Sass"],
    explanation: "Adapter PPR docs cover platform support for Partial Prerendering.",
  },
  {
    prompt: "Which config option points Next.js to a custom adapter?",
    correct: "adapterPath",
    distractors: ["assetPrefix", "basePath", "output"],
    explanation: "adapterPath configures where a custom adapter is loaded from.",
  },
  {
    prompt: "Which config option controls Turbopack's filesystem cache?",
    correct: "turbopackFileSystemCache",
    distractors: ["serverComponentsHmrCache", "cacheHandlers", "distDir"],
    explanation: "turbopackFileSystemCache configures Turbopack cache persistence.",
  },
  {
    prompt: "Which config option can ignore certain Turbopack issues?",
    correct: "turbopackIgnoreIssue",
    distractors: ["turbopackFileSystemCache", "webpack", "logging"],
    explanation: "turbopackIgnoreIssue configures issue suppression for Turbopack.",
  },
  {
    prompt: "Which CLI flag commonly enables Turbopack for development?",
    correct: "--turbo",
    distractors: ["--edge", "--adapter", "--static"],
    explanation: "The Next CLI supports Turbopack-oriented development flags.",
  },
  {
    prompt: "Which CLI command can generate route and app types?",
    correct: "next typegen",
    distractors: ["next info", "next start", "next telemetry"],
    explanation: "next typegen generates Next.js type information.",
  },
  {
    prompt: "Which CLI command manages anonymous telemetry settings?",
    correct: "next telemetry",
    distractors: ["next info", "next build", "next typegen"],
    explanation: "next telemetry lets users inspect or change telemetry preferences.",
  },
  {
    prompt: "Which config option controls logging behavior?",
    correct: "logging",
    distractors: ["headers", "compress", "staleTimes"],
    explanation: "logging configures Next.js logging output.",
  },
  {
    prompt: "Which config option controls dev overlay indicators?",
    correct: "devIndicators",
    distractors: ["logging", "onDemandEntries", "htmlLimitedBots"],
    explanation: "devIndicators configures development indicators shown by Next.js.",
  },
  {
    prompt: "Which config option controls pages kept in memory during development?",
    correct: "onDemandEntries",
    distractors: ["devIndicators", "memoryUsage", "cacheLife"],
    explanation: "onDemandEntries controls development page entry retention.",
  },
  {
    prompt: "Which config option controls HTML-limited bot detection?",
    correct: "htmlLimitedBots",
    distractors: ["crossOrigin", "poweredByHeader", "allowedDevOrigins"],
    explanation: "htmlLimitedBots configures bot handling for limited HTML support.",
  },
  {
    prompt: "Which config option configures cross-origin attributes for scripts?",
    correct: "crossOrigin",
    distractors: ["allowedDevOrigins", "assetPrefix", "headers"],
    explanation: "crossOrigin controls crossorigin attributes for generated scripts.",
  },
  {
    prompt: "Which config option allows extra origins during development?",
    correct: "allowedDevOrigins",
    distractors: ["crossOrigin", "headers", "basePath"],
    explanation: "allowedDevOrigins configures origins allowed in local development.",
  },
  {
    prompt: "Which config option controls maximum proxied client body size?",
    correct: "proxyClientMaxBodySize",
    distractors: ["serverActions", "httpAgentOptions", "compress"],
    explanation: "proxyClientMaxBodySize controls body limits for proxied requests.",
  },
  {
    prompt: "Which config option customizes HTTP agent behavior?",
    correct: "httpAgentOptions",
    distractors: ["headers", "rewrites", "serverExternalPackages"],
    explanation: "httpAgentOptions configures Node.js HTTP agent settings.",
  },
  {
    prompt: "Which guide covers the Next.js rendering model at a conceptual level?",
    correct: "Rendering philosophy",
    distractors: ["Static exports", "Authentication", "Videos"],
    explanation: "Rendering philosophy explains how Next.js thinks about rendering.",
  },
  {
    prompt: "Which guide covers instant navigation behavior?",
    correct: "Instant navigation",
    distractors: ["Internationalization", "Production checklist", "Sass"],
    explanation: "Instant navigation covers prefetch and navigation responsiveness.",
  },
  {
    prompt: "Which guide covers public static page patterns?",
    correct: "Public static pages",
    distractors: ["Data security", "MCP", "Scripts"],
    explanation: "Public static pages covers static page delivery patterns.",
  },
  {
    prompt: "Which guide covers redirect patterns?",
    correct: "Redirecting",
    distractors: ["Rewriting", "Sass", "Videos"],
    explanation: "The redirecting guide covers ways to send users to other URLs.",
  },
  {
    prompt: "Which guide covers custom server usage?",
    correct: "Custom server",
    distractors: ["Route handlers", "next/font", "CSS modules"],
    explanation: "The custom server guide covers running Next.js with a custom server.",
  },
  {
    prompt: "Which guide covers integrating third-party libraries safely?",
    correct: "Third-party libraries",
    distractors: ["OpenTelemetry", "Static exports", "PPR platform guide"],
    explanation: "Third-party libraries covers compatibility and integration patterns.",
  },
  {
    prompt: "Which guide covers CSS-in-JS setup and constraints?",
    correct: "CSS-in-JS",
    distractors: ["Sass", "Tailwind v3 CSS", "MDX"],
    explanation: "CSS-in-JS covers using runtime styling libraries with Next.js.",
  },
  {
    prompt: "Which guide covers Tailwind v3 setup specifically?",
    correct: "Tailwind v3 CSS",
    distractors: ["Sass", "CSS-in-JS", "CSS modules"],
    explanation: "Tailwind v3 CSS documents the older Tailwind setup path.",
  },
  {
    prompt: "Which guide covers upgrading to Next.js 16?",
    correct: "Version 16 upgrade guide",
    distractors: ["Version 14 upgrade guide", "Codemods only", "App Router migration"],
    explanation: "The version 16 guide documents changes for upgrading to Next.js 16.",
  },
];

const beginnerInterviewSeeds: QuestionSeed[] = [
  {
    prompt: "An interviewer asks what belongs in a Client Component. Which answers are correct?",
    corrects: ["Stateful UI with event handlers", "Code that reads browser-only APIs"],
    distractors: ["Static metadata exports", "Server-only database queries"],
    explanation:
      "Client Components are for browser interactivity, state, effects, and browser APIs. Metadata and database work usually belong on the server.",
  },
  {
    prompt: "A page has a product slug in the URL. Which pieces are commonly involved?",
    corrects: ["A [slug] folder", "Reading params in the page"],
    distractors: ["A public folder asset", "The next telemetry command"],
    explanation:
      "Dynamic routes use bracketed folders and read params to know which item the route represents.",
  },
  {
    prompt: "Which choices are good first checks when a Next.js route renders the wrong UI?",
    corrects: ["Confirm the app folder path", "Check page.tsx and layout.tsx placement"],
    distractors: ["Delete package-lock.json first", "Disable TypeScript permanently"],
    explanation:
      "Modern routing bugs are often file-system placement issues. Start with route folders and special files.",
  },
  {
    prompt: "Which features are useful for a mobile installable quiz app?",
    corrects: ["A web app manifest", "App icons referenced by the manifest"],
    distractors: ["A database migration", "A custom webpack plugin in every app"],
    explanation:
      "Installable PWAs need manifest metadata and icons. Offline behavior can be added with a service worker.",
  },
  {
    prompt: "Which practices make quiz answer buttons more accessible?",
    corrects: ["Use real button elements", "Provide clear selected and submitted states"],
    distractors: ["Use only div elements", "Rely only on color with no text or icon change"],
    explanation:
      "Native controls and visible states help keyboard, screen reader, and low-vision users.",
  },
  {
    prompt: "A candidate says props are best for which scenarios?",
    corrects: ["Passing data from parent to child", "Configuring reusable components"],
    distractors: ["Storing mutable UI state globally", "Running code after render"],
    explanation:
      "Props are read-only inputs used to configure components and pass data down the tree.",
  },
  {
    prompt: "Which files are common in a polished App Router route segment?",
    corrects: ["page.tsx", "loading.tsx", "error.tsx"],
    distractors: ["package-lock.tsx"],
    explanation:
      "A route segment can define its main UI, loading UI, and error boundary with special files.",
  },
  {
    prompt: "Which answers describe good list rendering in React?",
    corrects: ["Use stable keys", "Avoid array indexes when items can reorder"],
    distractors: ["Generate a random key on every render", "Omit keys for dynamic lists"],
    explanation:
      "Stable keys preserve identity across inserts, deletes, and reorders.",
  },
  {
    prompt: "Which choices are reasonable for local development workflow?",
    corrects: ["Run next dev", "Use lint and build before committing"],
    distractors: ["Only test in production", "Ignore TypeScript errors"],
    explanation:
      "A modern workflow uses fast local feedback plus lint/build verification before sharing changes.",
  },
  {
    prompt: "Which topics are worth recognizing in modern Next.js interviews?",
    corrects: ["Server Components", "Caching and revalidation", "Route handlers"],
    distractors: ["Class components as the default routing model"],
    explanation:
      "Current Next.js interviews often probe App Router, server/client boundaries, caching, and API routes.",
  },
];

const intermediateInterviewSeeds: QuestionSeed[] = [
  {
    prompt: "A Server Action updates a post, but the page still shows old data. Which fixes may apply?",
    corrects: ["revalidatePath for the affected route", "revalidateTag for tagged cached data"],
    distractors: ["usePathname inside the Server Action", "Changing the favicon"],
    explanation:
      "Mutations often need path or tag revalidation so cached UI and data refresh after the write.",
  },
  {
    prompt: "A component uses window and crashes during render. Which are valid fixes?",
    corrects: ["Move it into a Client Component", "Read window inside an effect after mount"],
    distractors: ["Export metadata from the same Client Component", "Call cookies from the browser"],
    explanation:
      "Browser globals are only available in the browser, so they belong in Client Components and often effects.",
  },
  {
    prompt: "Which choices help reduce unnecessary client JavaScript?",
    corrects: ["Keep static UI as Server Components", "Move only interactive widgets behind 'use client'"],
    distractors: ["Put 'use client' in the root layout by default", "Import database clients into Client Components"],
    explanation:
      "Small client boundaries keep most UI server-rendered and reduce browser bundle size.",
  },
  {
    prompt: "A login page should redirect signed-in users. Which tools might be involved?",
    corrects: ["cookies or headers to inspect request context", "redirect to move the user"],
    distractors: ["useReportWebVitals", "next/image remotePatterns"],
    explanation:
      "Server request helpers can inspect auth context, and redirect can send users to the right route.",
  },
  {
    prompt: "Which choices are good config interview topics?",
    corrects: ["images remotePatterns", "redirects and rewrites", "typedRoutes"],
    distractors: ["Renaming React to Next in package.json"],
    explanation:
      "Modern projects often configure images, routing behavior, and type-safe navigation.",
  },
  {
    prompt: "A team wants better perceived navigation speed. Which topics are relevant?",
    corrects: ["Prefetching", "Instant navigation", "Preserving UI state"],
    distractors: ["Removing all layouts"],
    explanation:
      "Next.js navigation performance is affected by prefetch behavior, cache usage, and state preservation.",
  },
  {
    prompt: "Which options are valid reasons to use a route handler?",
    corrects: ["Creating an HTTP endpoint", "Handling webhooks or form-adjacent server work"],
    distractors: ["Rendering every page component", "Defining CSS variables"],
    explanation:
      "Route handlers implement HTTP methods for API-like behavior in the App Router.",
  },
  {
    prompt: "Which issues are commonly caused by hydration mismatch?",
    corrects: ["Different server and client initial output", "Rendering time-dependent values during initial render"],
    distractors: ["Using stable keys", "Exporting a manifest"],
    explanation:
      "Hydration expects server HTML and initial client output to match. Non-deterministic render output can break that.",
  },
  {
    prompt: "Which answers are strong testing coverage for a quiz app?",
    corrects: ["Answer selection behavior", "Score and progress calculations", "Mobile side menu behavior"],
    distractors: ["Only checking that package.json exists"],
    explanation:
      "Tests should cover user-facing behavior and calculations that can regress.",
  },
  {
    prompt: "Which security topics are modern Next.js interview signals?",
    corrects: ["Avoid leaking secrets to Client Components", "Validate server-side mutations", "Use CSP where appropriate"],
    distractors: ["Store API keys in public JavaScript"],
    explanation:
      "Security questions often focus on boundaries, validation, secrets, and browser policy hardening.",
  },
];

const advancedInterviewSeeds: QuestionSeed[] = [
  {
    prompt: "A team asks when Edge Runtime is a good fit. Which answers are reasonable?",
    corrects: ["Low-latency request work near users", "Middleware-like logic using Web APIs"],
    distractors: ["Heavy Node.js filesystem processing", "Running every native Node package"],
    explanation:
      "The Edge Runtime is optimized for lightweight web-standard request work, not arbitrary Node.js workloads.",
  },
  {
    prompt: "Which Turbopack topics are useful in interviews?",
    corrects: ["It is a bundler integrated with Next.js", "It focuses on fast development and rebuilds"],
    distractors: ["It replaces React state management", "It is a database cache"],
    explanation:
      "Turbopack is infrastructure for bundling and fast iteration, not an application state tool.",
  },
  {
    prompt: "A package behaves differently under Turbopack. What should you inspect?",
    corrects: ["Import patterns and aliases", "Turbopack-related config", "Package compatibility notes"],
    distractors: ["The sitemap URL first"],
    explanation:
      "Bundler issues often involve module resolution, package assumptions, or configuration compatibility.",
  },
  {
    prompt: "Which adapter topics matter for platform engineering interviews?",
    corrects: ["Routing information", "Invoking entrypoints", "Runtime integration"],
    distractors: ["Button hover colors only"],
    explanation:
      "Adapters connect Next.js build outputs and routing semantics to custom hosting platforms.",
  },
  {
    prompt: "A large app has stale personalized data. Which choices should you reason about?",
    corrects: ["Private cache scope", "Request-specific data boundaries", "Avoiding shared cache leaks"],
    distractors: ["Making all data public static"],
    explanation:
      "Personalized data needs careful cache scoping so one user's result is not served to another.",
  },
  {
    prompt: "Which answers describe Partial Prerendering concerns?",
    corrects: ["Static shell with dynamic holes", "Platform support for streaming and dynamic parts"],
    distractors: ["Only client-side rendering forever", "Deleting loading states"],
    explanation:
      "PPR combines static and dynamic rendering, and platforms must support its runtime model.",
  },
  {
    prompt: "Which observability choices help diagnose production Next.js issues?",
    corrects: ["OpenTelemetry instrumentation", "Web vitals reporting", "Structured server logs"],
    distractors: ["Turning off all errors"],
    explanation:
      "Modern production apps need traces, metrics, and logs to understand real behavior.",
  },
  {
    prompt: "Which deployment questions are advanced but practical?",
    corrects: ["Standalone output", "Static export limitations", "Self-hosting cache behavior"],
    distractors: ["Whether JSX requires semicolons"],
    explanation:
      "Deployment interviews often examine output modes, hosting constraints, and cache/runtime behavior.",
  },
  {
    prompt: "Which choices reduce risk in Server Actions?",
    corrects: ["Validate inputs on the server", "Authorize the user before mutation", "Revalidate affected data after mutation"],
    distractors: ["Trust hidden form fields completely"],
    explanation:
      "Server Actions are still server endpoints in practice: validate, authorize, mutate, and refresh affected data.",
  },
  {
    prompt: "Which answers are strong architecture tradeoff signals?",
    corrects: ["Choosing Server Components for non-interactive data UI", "Using Client Components for local interaction", "Selecting cache strategy by freshness requirements"],
    distractors: ["Putting every component in one file"],
    explanation:
      "Advanced Next.js work is about choosing the right rendering and caching boundary for each use case.",
  },
];

const beginnerQuestionSeeds = [
  ...beginnerSeeds,
  ...beginnerExtraSeeds,
  ...beginnerInterviewSeeds,
];
const intermediateQuestionSeeds = [
  ...intermediateSeeds,
  ...intermediateExtraSeeds,
  ...intermediateInterviewSeeds,
];
const advancedQuestionSeeds = [
  ...advancedSeeds,
  ...advancedExtraSeeds,
  ...advancedInterviewSeeds,
];

export const quizSections: QuizSection[] = [
  {
    id: "all-categories-practice",
    title: "All Categories Practise",
    focus: "Mixed review across Guides, API Reference, runtime, config, and platform topics",
    accent: "bg-rose-500",
    questions: createQuestions("all-categories-practice", [
      ...beginnerSeeds.slice(0, 5),
      ...beginnerInterviewSeeds.slice(0, 5),
      ...intermediateSeeds.slice(10, 15),
      ...intermediateInterviewSeeds.slice(0, 5),
      ...advancedSeeds.slice(20, 25),
      ...advancedInterviewSeeds.slice(0, 5),
    ]),
  },
  {
    id: "beginner",
    title: "Beginner",
    focus: "Core docs map: file conventions, components, directives, functions, guides, and CLI",
    accent: "bg-emerald-500",
    questions: createQuestions("beginner", beginnerQuestionSeeds),
  },
  {
    id: "intermediate",
    title: "Intermediate",
    focus: "API reference depth: functions, config, conventions, guides, and CLI operations",
    accent: "bg-sky-500",
    questions: createQuestions("intermediate", intermediateQuestionSeeds),
  },
  {
    id: "advanced",
    title: "Advanced",
    focus: "Runtime and platform topics: adapters, Edge Runtime, Turbopack, caching, and deployment",
    accent: "bg-violet-500",
    questions: createQuestions("advanced", advancedQuestionSeeds),
  },
  ...typescriptSections,
];

export const totalQuestionCount = quizSections.reduce(
  (count, section) => count + section.questions.length,
  0,
);
