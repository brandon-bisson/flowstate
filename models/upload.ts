// Pseudocode:
//   the two kinds of file people can upload for a flow, the largest size of
//   each (in bytes), and the file types the music picker offers
//   the form and the API both use these, so they always agree

export const UPLOAD_KINDS = ['picture', 'music'] as const
export type UploadKind = (typeof UPLOAD_KINDS)[number]

const MEGABYTE = 1024 * 1024

// Vercel refuses any request bigger than 4.5 MB before our server sees it,
// so stay under that and the person gets our friendly message instead
export const MAX_UPLOAD_BYTES: Record<UploadKind, number> = {
  picture: 4 * MEGABYTE,
  music: 4 * MEGABYTE,
}

export function isUploadKind(value: string): value is UploadKind {
  return (UPLOAD_KINDS as readonly string[]).includes(value)
}
