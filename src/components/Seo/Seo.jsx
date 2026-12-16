import { useEffect } from 'react'

const SITE_NAME = 'Aenex Tech'
const SITE_URL = 'https://www.aenextech.com' // placeholder, replace with your real domain
const DEFAULT_DESCRIPTION =
  'Aenex Tech: where bold ideas meet smart tech. Infographics and multimedia, websites, web apps, mobile apps, maintenance and cloud deployment.'

function upsertMeta(attr, key, content) {
  let el = document.head.querySelector(`meta[${attr}="${key}"]`)
  if (!el) {
    el = document.createElement('meta')
    el.setAttribute(attr, key)
    document.head.appendChild(el)
  }
  el.setAttribute('content', content)
}

function upsertCanonical(href) {
  let el = document.head.querySelector('link[rel="canonical"]')
  if (!el) {
    el = document.createElement('link')
    el.setAttribute('rel', 'canonical')
    document.head.appendChild(el)
  }
  el.setAttribute('href', href)
}

export default function Seo({ title, description = DEFAULT_DESCRIPTION, path, noindex = false }) {
  useEffect(() => {
    const fullTitle = title ? `${title} | ${SITE_NAME}` : `${SITE_NAME}: where bold ideas meet smart tech`
    const url = `${SITE_URL}${path ?? window.location.pathname}`

    document.title = fullTitle
    upsertMeta('name', 'description', description)
    upsertMeta('name', 'robots', noindex ? 'noindex, nofollow' : 'index, follow')
    upsertMeta('property', 'og:title', fullTitle)
    upsertMeta('property', 'og:description', description)
    upsertMeta('property', 'og:url', url)
    upsertCanonical(url)
  }, [title, description, path, noindex])

  return null
}