import { Fixture, ValidationProof } from './types'
import { FALLBACK_FIXTURES } from './mock-data'

const TXLINE_API_URL = import.meta.env.VITE_TXLINE_API_URL || 'https://txline-dev.txodds.com'
const TXLINE_PROGRAM_ID = '6pW64gN1s2uqjHkn1unFeEjAwJkPGHoppGvS715wyP2J'

export interface ServiceResult<T = unknown> {
  success: boolean
  data?: T
  error?: string
  isNetworkError?: boolean
  isTimeout?: boolean
}

function isNetworkError(err: unknown): boolean {
  if (!(err instanceof Error)) return false
  const msg = err.message.toLowerCase()
  return (
    msg.includes('failed to fetch') ||
    msg.includes('network') ||
    msg.includes('connection timeout') ||
    msg.includes('http n/a') ||
    msg.includes('load failed')
  )
}

async function fetchWithTimeout(
  url: string,
  options: RequestInit = {},
  timeout = 5000,
): Promise<Response> {
  const controller = new AbortController()
  const id = setTimeout(() => controller.abort(), timeout)
  try {
    return await fetch(url, { ...options, signal: controller.signal })
  } catch (err) {
    if (err instanceof DOMException && err.name === 'AbortError') {
      throw new Error('Connection Timeout')
    }
    throw new Error(`Failed to fetch: ${err instanceof Error ? err.message : String(err)}`)
  } finally {
    clearTimeout(id)
  }
}

function buildResult<T>(err: unknown): ServiceResult<T> {
  const message = err instanceof Error ? err.message : String(err)
  return {
    success: false,
    error: message,
    isNetworkError: isNetworkError(err),
    isTimeout: message.toLowerCase().includes('timeout'),
  }
}

export class TxLineService {
  private apiToken: string | null = null
  private sessionToken: string | null = null

  async guestStart(): Promise<ServiceResult<string>> {
    try {
      const res = await fetchWithTimeout(`${TXLINE_API_URL}/auth/guest/start`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ program_id: TXLINE_PROGRAM_ID }),
      })
      if (!res.ok) {
        return { success: false, error: `guest_start failed: HTTP ${res.status}` }
      }
      const data = await res.json()
      const token = data.sessionToken || data.session_token || data.token
      if (!token) {
        return { success: false, error: 'guest_start: no session token in response' }
      }
      this.sessionToken = token
      return { success: true, data: token }
    } catch (err) {
      return buildResult<string>(err)
    }
  }

  async activateToken(sessionToken: string, walletAddress: string): Promise<ServiceResult<string>> {
    const payload = {
      session_token: sessionToken,
      wallet_address: walletAddress,
      program_id: TXLINE_PROGRAM_ID,
      scope: 'WORLD_CUP_2026',
      network: 'devnet',
    }

    try {
      const res = await fetchWithTimeout(`${TXLINE_API_URL}/token/activate`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      })

      if (!res.ok) {
        let errorBody = ''
        try {
          errorBody = await res.text()
        } catch {
          // response body not readable
        }
        const errorDetail = errorBody
          ? `HTTP ${res.status}: ${errorBody.slice(0, 200)}`
          : `HTTP ${res.status}`
        return {
          success: false,
          error: `token_activate failed: ${errorDetail}`,
          isNetworkError: false,
          isTimeout: false,
        }
      }

      let data: Record<string, unknown>
      try {
        data = await res.json()
      } catch {
        return {
          success: false,
          error: 'token_activate failed: invalid JSON response (possible CORS or proxy error)',
          isNetworkError: true,
          isTimeout: false,
        }
      }

      const token =
        (data.token as string) || (data.xApiToken as string) || (data.apiToken as string) || null

      if (!token) {
        return {
          success: false,
          error: 'token_activate failed: no API token in response',
          isNetworkError: false,
          isTimeout: false,
        }
      }

      this.apiToken = token
      return { success: true, data: token }
    } catch (err) {
      const result = buildResult<string>(err)
      if (result.isNetworkError && !result.isTimeout) {
        result.error = `API Unreachable: POST ${TXLINE_API_URL}/token/activate — ${result.error}`
      }
      return result
    }
  }

  async getLiveFixtures(): Promise<ServiceResult<Fixture[]>> {
    try {
      const res = await fetchWithTimeout(`${TXLINE_API_URL}/fixtures/live`, {
        headers: {
          'X-Api-Token': this.apiToken || '',
          'Content-Type': 'application/json',
        },
      })
      if (!res.ok) {
        return { success: false, error: `fixtures_live failed: HTTP ${res.status}` }
      }
      const data = await res.json()
      const fixtures: Fixture[] = data.fixtures || data.data || data
      return { success: true, data: fixtures }
    } catch (err) {
      return buildResult<Fixture[]>(err)
    }
  }

  async getValidationProof(fixtureId: string): Promise<ServiceResult<ValidationProof>> {
    try {
      const res = await fetchWithTimeout(
        `${TXLINE_API_URL}/proofs/validation?fixtureId=${fixtureId}`,
        {
          headers: {
            'X-Api-Token': this.apiToken || '',
            'Content-Type': 'application/json',
          },
        },
      )
      if (!res.ok) {
        return { success: false, error: `proof_validation failed: HTTP ${res.status}` }
      }
      const data = await res.json()
      const proof: ValidationProof = {
        fixtureId,
        solanaSignature: data.solana_signature || data.solanaSignature || data.signature,
        validatedAt: data.validated_at || data.validatedAt || Date.now(),
        result: data.result || { home: 0, away: 0 },
        blockHeight: data.block_height || data.blockHeight || 0,
      }
      return { success: true, data: proof }
    } catch (err) {
      return buildResult<ValidationProof>(err)
    }
  }

  getFallbackFixtures(): Fixture[] {
    return FALLBACK_FIXTURES
  }
}
