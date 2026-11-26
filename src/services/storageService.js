// Persistent Storage Service for SurpriseCraft
// Uses backend API for cross-device persistence with unique surprise IDs

const API_ENDPOINT = '/api/surprises'
const LOCAL_STORAGE_KEY = 'surprisecraft_saved_surprises'
const DRAFT_KEY = 'surprisecraft_editor_draft'

/**
 * Save a surprise to persistent storage.
 * Returns the unique surprise ID.
 */
export async function saveSurprise(surpriseData) {
  try {
    const response = await fetch(API_ENDPOINT, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(surpriseData)
    })

    if (!response.ok) {
      const errData = await response.json().catch(() => ({}))
      throw new Error(errData.error || `Server responded with ${response.status}`)
    }

    const result = await response.json()
    const surpriseId = result.id

    // Also mirror to creator's local device storage for convenient "My Surprises" list
    saveToLocalHistory({
      ...surpriseData,
      id: surpriseId,
      createdAt: surpriseData.createdAt || new Date().toISOString()
    })

    return {
      success: true,
      id: surpriseId
    }
  } catch (error) {
    console.error('Error saving surprise to persistent storage:', error)
    throw new Error(`Unable to save surprise across devices: ${error.message}`)
  }
}

/**
 * Fetch a persistent surprise by its unique ID across devices.
 * Returns { data, error, fromCache }
 */
export async function getSurpriseById(id) {
  if (!id) {
    return { data: null, error: 'No surprise ID was provided in the link.' }
  }

  // Clean ID: strip any query strings, hashes, or invalid characters
  const cleanId = String(id).trim().split(/[?#&]/)[0]
  const safeId = cleanId.replace(/[^a-zA-Z0-9_-]/g, '')

  if (!safeId) {
    return { data: null, error: `Invalid surprise ID format: "${id}".` }
  }

  let networkError = null

  try {
    const response = await fetch(`${API_ENDPOINT}/${safeId}`)
    if (response.ok) {
      const data = await response.json()
      return { data, error: null }
    } else if (response.status === 404) {
      networkError = `Surprise "${safeId}" does not exist on this server. It may have expired or been saved under a different URL.`
    } else {
      networkError = `Server returned status ${response.status} when loading surprise "${safeId}".`
    }
  } catch (err) {
    networkError = `Unable to connect to server at ${API_ENDPOINT} (${err.message}).`
  }

  // Creator's local cache fallback if offline or on the same browser
  try {
    const localList = getLocalHistory()
    const found = localList.find(item => item.id === safeId)
    if (found) {
      return { data: found, error: null, fromCache: true }
    }
  } catch (e) {
    // Ignore local storage errors
  }

  return {
    data: null,
    error: networkError || `Surprise "${safeId}" could not be found.`
  }
}

/**
 * Save draft so user doesn't lose form changes on refresh.
 */
export function saveDraft(draft) {
  if (typeof window === 'undefined') return
  try {
    localStorage.setItem(DRAFT_KEY, JSON.stringify(draft))
  } catch (e) {
    console.warn('Could not save draft to localStorage:', e)
  }
}

export function getDraft() {
  if (typeof window === 'undefined') return null
  try {
    const raw = localStorage.getItem(DRAFT_KEY)
    return raw ? JSON.parse(raw) : null
  } catch {
    return null
  }
}

export function clearDraft() {
  if (typeof window === 'undefined') return
  try {
    localStorage.removeItem(DRAFT_KEY)
  } catch (e) {}
}

/**
 * Store created surprise in creator's local history.
 */
function saveToLocalHistory(surprise) {
  if (typeof window === 'undefined') return
  try {
    const existing = getLocalHistory()
    const filtered = existing.filter(item => item.id !== surprise.id)
    filtered.unshift(surprise)
    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(filtered.slice(0, 50)))
  } catch (e) {
    console.warn('Failed to save to local history:', e)
  }
}

export function getLocalHistory() {
  if (typeof window === 'undefined') return []
  try {
    const raw = localStorage.getItem(LOCAL_STORAGE_KEY)
    return raw ? JSON.parse(raw) : []
  } catch {
    return []
  }
}
