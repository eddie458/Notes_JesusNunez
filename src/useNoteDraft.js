import { useCallback, useEffect, useRef, useState } from 'react'

const AUTOSAVE_DELAY = 750

function draftsMatch(first, second) {
  return (first.title || '').trim() === (second.title || '').trim()
    && (first.content || '<p></p>') === (second.content || '<p></p>')
    && first.color === second.color
    && String(first.category_id ?? '') === String(second.category_id ?? '')
    && Number(first.is_archived) === Number(second.is_archived)
}

export function useNoteDraft(note, { autosave, paused, onSave, onClose }) {
  const [draft, setDraftState] = useState(note)
  const [savedDraft, setSavedDraft] = useState(note)
  const [saving, setSaving] = useState(false)
  const [finishing, setFinishing] = useState(false)
  const [failure, setFailure] = useState(null)
  const latestDraft = useRef(note)
  const saved = useRef({ id: note.id, draft: note })
  const pendingSave = useRef(null)
  const finishingRef = useRef(false)

  const setDraft = useCallback(update => {
    const next = update(latestDraft.current)
    latestDraft.current = next
    setDraftState(next)
  }, [])

  const saveDraft = useCallback(snapshot => {
    if (pendingSave.current) return pendingSave.current
    setSaving(true)
    setFailure(null)
    const request = onSave({ ...snapshot, id: saved.current.id })
      .then(savedNote => {
        saved.current = { id: savedNote.id, draft: snapshot }
        setSavedDraft(snapshot)
        return true
      })
      .catch(error => {
        setFailure({ draft: snapshot, message: error.message })
        return false
      })
      .finally(() => {
        pendingSave.current = null
        setSaving(false)
      })
    pendingSave.current = request
    return request
  }, [onSave])

  const hasChanges = !draftsMatch(draft, savedDraft)
  const failedCurrentDraft = failure && draftsMatch(failure.draft, draft)
  useEffect(() => {
    if (!autosave || paused || !hasChanges || saving || finishing || failedCurrentDraft) return
    const timer = window.setTimeout(() => {
      if (!finishingRef.current && latestDraft.current === draft) void saveDraft(draft)
    }, AUTOSAVE_DELAY)
    return () => window.clearTimeout(timer)
  }, [autosave, paused, draft, hasChanges, saving, finishing, failedCurrentDraft, saveDraft])

  async function finishEditing(saveRequested = false) {
    if (paused || finishingRef.current) return
    const shouldSave = saveRequested || autosave
    const pending = pendingSave.current
    if (!shouldSave && !pending) {
      onClose()
      return
    }

    finishingRef.current = true
    setFinishing(true)
    try {
      // Wait for an autosave to finish so a new note has its server ID before another write.
      if (pending) await pending
      const snapshot = latestDraft.current
      const needsSave = !draftsMatch(snapshot, saved.current.draft) || (saveRequested && !saved.current.id)
      if (shouldSave && needsSave && !(await saveDraft(snapshot))) return
      // Keep the editor open if more changes arrived during the save.
      if (draftsMatch(snapshot, latestDraft.current)) onClose()
    } finally {
      finishingRef.current = false
      setFinishing(false)
    }
  }

  const saveError = failure && (hasChanges || failedCurrentDraft) ? failure.message : ''
  const saveStatus = saving ? 'Saving…' : hasChanges ? 'Unsaved changes' : savedDraft !== note || note.id ? 'Saved' : ''
  return { draft, setDraft, saving, finishing, finishEditing, saveError, saveStatus }
}
