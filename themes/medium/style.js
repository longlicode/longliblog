/* eslint-disable react/no-unknown-property */
import CONFIG from './config'
import { themeConsoleStyle } from '@/lib/themeConsoleStyle'

const Style = () => {
  return (
    <style jsx global>{`
      :root {
        --bg-canvas: #ffffff;
        --bg-subtle: #fafafa;
        --text-primary: #09090b;
        --text-secondary: #52525b;
        --border-subtle: #e4e4e7;
      }
      .dark {
        --bg-canvas: #09090b;
        --bg-subtle: #111113;
        --text-primary: #fafafa;
        --text-secondary: #a1a1aa;
        --border-subtle: #27272a;
      }
      html {
        scroll-behavior: smooth;
      }
      body {
        background-color: var(--bg-canvas);
        color: var(--text-primary);
        font-family: -apple-system, BlinkMacSystemFont, "Inter", "SF Pro Text", "Segoe UI", Roboto, sans-serif;
        -webkit-font-smoothing: antialiased;
        -moz-osx-font-smoothing: grayscale;
      }
      #theme-medium {
        font-family: -apple-system, BlinkMacSystemFont, "Inter", "SF Pro Text", "Segoe UI", Roboto, sans-serif;
        background-color: var(--bg-canvas);
        color: var(--text-primary);
      }

      /* Subtle architectural hero backdrop (light & dark) */
      .hero-backdrop {
        background-image:
          radial-gradient(ellipse 75% 60% at 50% -10%, rgba(99, 102, 241, 0.13), transparent 70%),
          radial-gradient(ellipse 50% 45% at 85% 15%, rgba(56, 189, 248, 0.10), transparent 65%),
          linear-gradient(to right, rgba(24, 24, 27, 0.04) 1px, transparent 1px),
          linear-gradient(to bottom, rgba(24, 24, 27, 0.04) 1px, transparent 1px);
        background-size: 100% 100%, 100% 100%, 36px 36px, 36px 36px;
        mask-image: linear-gradient(to bottom, black 62%, transparent 100%);
        -webkit-mask-image: linear-gradient(to bottom, black 62%, transparent 100%);
      }
      .dark .hero-backdrop {
        background-image:
          radial-gradient(ellipse 75% 60% at 50% -10%, rgba(99, 102, 241, 0.24), transparent 70%),
          radial-gradient(ellipse 50% 45% at 85% 15%, rgba(56, 189, 248, 0.14), transparent 65%),
          linear-gradient(to right, rgba(255, 255, 255, 0.045) 1px, transparent 1px),
          linear-gradient(to bottom, rgba(255, 255, 255, 0.045) 1px, transparent 1px);
        background-size: 100% 100%, 100% 100%, 36px 36px, 36px 36px;
      }

      /* Editorial reading typography for Notion articles */
      #article-wrapper .notion {
        font-family: -apple-system, BlinkMacSystemFont, "Inter", "SF Pro Text", "Segoe UI", Roboto, sans-serif;
        color: #27272a;
        font-size: 1.03rem;
        line-height: 1.82;
      }
      .dark #article-wrapper .notion {
        color: #d4d4d8;
      }
      #article-wrapper .notion-h2 {
        margin-top: 2.25rem;
        margin-bottom: 0.75rem;
        font-weight: 650;
        letter-spacing: -0.02em;
        color: #09090b;
      }
      .dark #article-wrapper .notion-h2 {
        color: #fafafa;
      }
      #article-wrapper .notion-h3 {
        margin-top: 1.75rem;
        font-weight: 600;
        color: #18181b;
      }
      .dark #article-wrapper .notion-h3 {
        color: #f4f4f5;
      }
      #article-wrapper .notion-text {
        padding: 0.35rem 0;
      }
      #article-wrapper .notion-link {
        color: #4f46e5;
        border-bottom: 1px solid rgba(79, 70, 229, 0.35);
      }
      .dark #article-wrapper .notion-link {
        color: #818cf8;
        border-bottom-color: rgba(129, 140, 248, 0.4);
      }
      #article-wrapper .notion-inline-code {
        background: #f4f4f5;
        color: #18181b;
        border-radius: 5px;
        padding: 0.15em 0.4em;
        font-size: 0.875em;
      }
      .dark #article-wrapper .notion-inline-code {
        background: #27272a;
        color: #e4e4e7;
      }

      ${themeConsoleStyle('medium', CONFIG)}
    `}</style>
  )
}

export { Style }
