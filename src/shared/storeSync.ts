import { WorkStatus } from './types'

export const STORE_SYNC_EVENT = 'work-status-sync'

export interface WorkStatusSyncEvent {
  type: typeof STORE_SYNC_EVENT
  payload: {
    workStatus: WorkStatus
    source: 'dashboard' | 'navigation'
  }
}

export function createWorkStatusSyncEvent(workStatus: WorkStatus, source: 'dashboard' | 'navigation'): WorkStatusSyncEvent {
  return {
    type: STORE_SYNC_EVENT,
    payload: { workStatus, source }
  }
}

export function dispatchWorkStatusSync(workStatus: WorkStatus, source: 'dashboard' | 'navigation'): void {
  const event = createWorkStatusSyncEvent(workStatus, source)
  window.dispatchEvent(new CustomEvent(STORE_SYNC_EVENT, { detail: event }))
}

export function listenForWorkStatusSync(callback: (event: WorkStatusSyncEvent) => void): () => void {
  const handler = (customEvent: CustomEvent<WorkStatusSyncEvent>) => {
    callback(customEvent.detail)
  }

  window.addEventListener(STORE_SYNC_EVENT, handler as EventListener)
  
  return () => {
    window.removeEventListener(STORE_SYNC_EVENT, handler as EventListener)
  }
}
