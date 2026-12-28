/** The bare domain redirects to www, so search engines should only be given the www address. */
export const siteUrl=(process.env.NEXT_PUBLIC_SITE_URL||'https://www.eavisualarts.org').replace('://eavisualarts.org','://www.eavisualarts.org').replace(/\/$/,'');
