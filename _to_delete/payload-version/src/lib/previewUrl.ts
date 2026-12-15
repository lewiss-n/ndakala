const base = () => process.env.SERVER_URL || ''

/** Link used by the admin's "Preview" button and live preview panel. */
export const previewUrl = (section: string) => ({ data }: { data: Record<string, any> }) =>
  data?.slug ? `${base()}/preview?path=${encodeURIComponent(`/${section}/${data.slug}`)}` : `${base()}/${section}`
