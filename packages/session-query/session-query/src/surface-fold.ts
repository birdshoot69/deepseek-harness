/** Canonical validated surface fold shared by session-query projections. */

import { currentSessionMessageProjections } from '@deepseek-ai/dsh-session-format-catalog/message-projections'
import { foldSurface } from '@deepseek-ai/dsh-session-store'
import type { SessionEvent } from '@deepseek-ai/dsh-session'
import { SessionQueryError } from './config.ts'

/**
 * Fold one raw event log, translating an invalid surface into the query error vocabulary.
 * @param events - complete contiguous raw event log.
 * @returns the canonical fold result.
 */
export function foldSurfaceOrThrow(events: readonly SessionEvent[]): ReturnType<typeof foldSurface> {
  try {
    return foldSurface(events, currentSessionMessageProjections)
  } catch (error: unknown) {
    throw new SessionQueryError(
      /* v8 ignore next -- foldSurface throws Error instances */
      `invalid session surface: ${error instanceof Error ? error.message : 'unknown error'}`,
      'SESSION_QUERY_INVALID_SURFACE',
      { cause: error },
    )
  }
}
