# blinkplate playground

A throwaway monorepo to try [blinkplate](https://github.com/helderberto/blinkplate) on real pull requests. Each app has the same two pages, built with a different tool:

| App | Built with | Status check |
| --- | --- | --- |
| `apps/html` | plain HTML and a Node server | `blinkplate/html` |
| `apps/next` | Next.js static export | `blinkplate/next` |
| `apps/astro` | Astro | `blinkplate/astro` |
| `apps/vite-react` | Vite and React | `blinkplate/vite-react` |
| `apps/webpack-react` | webpack and React | `blinkplate/webpack-react` |

Open a pull request that changes a page. Each app gets its own blinkplate comment with Baseline, New and Diff images. Tick Approve or Reject there and watch that app's check. Merging needs every check green.

The full report is the run's `blinkplate-report-<app>` artifact. Open it with `npx blinkplate review <PR URL> --name <app>`.
