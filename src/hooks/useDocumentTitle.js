import { useEffect } from 'react'

export function useDocumentTitle(title, description) {
  useEffect(() => {
    const previousTitle = document.title
    document.title = title

    const metaTag = description
      ? document.querySelector('meta[name="description"]')
      : null
    const previousDescription = metaTag?.getAttribute('content') ?? null

    if (metaTag && description) {
      metaTag.setAttribute('content', description)
    }

    return () => {
      document.title = previousTitle
      if (metaTag && previousDescription !== null) {
        metaTag.setAttribute('content', previousDescription)
      }
    }
  }, [title, description])
}
