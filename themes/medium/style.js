/* eslint-disable react/no-unknown-property */
import CONFIG from './config'
import { themeConsoleStyle } from '@/lib/themeConsoleStyle'

const Style = () => {
  return (
    <style jsx global>{`
      body {
        background-color: #ffffff;
        color: #0f172a;
        font-family: -apple-system, BlinkMacSystemFont, "Inter", "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif;
        -webkit-font-smoothing: antialiased;
      }
      .dark body {
        background-color: #0b0f19;
        color: #e2e8f0;
      }
      #theme-medium {
        font-family: -apple-system, BlinkMacSystemFont, "Inter", "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif;
      }
      #theme-medium .notion-text,
      #theme-medium .notion-list {
        line-height: 1.8;
        color: #334155;
      }
      .dark #theme-medium .notion-text,
      .dark #theme-medium .notion-list {
        color: #cbd5e1;
      }
      ${themeConsoleStyle('medium', CONFIG)}
    `}</style>
  )
}

export { Style }
