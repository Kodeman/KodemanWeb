import type { CollectionBeforeChangeHook } from 'payload'

/**
 * Force any post created or updated through MCP to land as a draft.
 * Reason: MCP can be driven by Claude or other autonomous clients; we want
 * a human review step before anything goes live on either site.
 */
export const mcpSafetyHook: CollectionBeforeChangeHook = ({ data, req }) => {
  if (req?.payloadAPI === 'MCP') {
    data.status = 'draft'
  }
  return data
}
