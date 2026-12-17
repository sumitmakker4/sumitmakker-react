import { useEffect } from 'react'

const SITE = 'https://www.sumitmakker.com'

// Updates the tags already in index.html, so each page has one title, description and canonical URL
export default function usePageMeta({ title, description, path = '/' }) {
  useEffect(() => {
    document.title = title
    const set = (selector, attr, value) => document.querySelector(selector)?.setAttribute(attr, value)
    if (description) {
      set('meta[name="description"]', 'content', description)
      set('meta[property="og:description"]', 'content', description)
    }
    set('link[rel="canonical"]', 'href', SITE + path)
    set('meta[property="og:url"]', 'content', SITE + path)
    set('meta[property="og:title"]', 'content', title)
  }, [title, description, path])
}
