import type { MDXComponents } from 'mdx/types'
import { useMDXComponents as getThemeComponents } from 'nextra-theme-docs'
import { ChapterGrid, Hero, SourceRef, StatGrid, Trace } from './components/docs'

export function useMDXComponents(components: MDXComponents): MDXComponents {
  return {
    ...getThemeComponents(),
    Hero,
    ChapterGrid,
    SourceRef,
    StatGrid,
    Trace,
    ...components
  }
}
