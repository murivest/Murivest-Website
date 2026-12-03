"use client"

import * as React from "react"
import type { ToastActionElement, ToastProps } from "@/components/ui/toast"

const TOAST_LIMIT = 1
const TOAST_REMOVE_DELAY = 1000000

type ToasterToast = ToastProps & {
  id: string
  title?: React.ReactNode
  description?: React.ReactNode
  action?: ToastActionElement
}

type ToastState = {
  toasts: ToasterToast[]
}

const actionTypes = {
  ADD_TOAST: "ADD_TOAST",
  UPDATE_TOAST: "UPDATE_TOAST",
  DISMISS_TOAST: "DISMISS_TOAST",
  REMOVE_TOAST: "REMOVE_TOAST",
} as const

let count = 0

function genId() {
  count = (count + 1) % Number.MAX_SAFE_INTEGER
  return count.toString()
}

type ActionType = typeof actionTypes

type Action =
  | {
      type: ActionType["ADD_TOAST"]
      toast: ToasterToast
    }
  | {
      type: ActionType["UPDATE_TOAST"]
      toast: Partial<ToasterToast>
    }
  | {
      type: ActionType["DISMISS_TOAST"]
      toastId?: ToasterToast["id"]
    }
  | {
      type: ActionType["REMOVE_TOAST"]
      toastId?: ToasterToast["id"]
    }

interface State extends ToastState {
  toastToRemove?: ToasterToast["id"]
}

function reducer(state: State, action: Action): State {
  switch (action.type) {
    case actionTypes.ADD_TOAST:
      return {
        ...state,
        toasts: [action.toast, ...state.toasts].slice(0, TOAST_LIMIT),
      }

    case actionTypes.UPDATE_TOAST:
      return {
        ...state,
        toasts: state.toasts.map((t) =>
          t.id === action.toast.id ? { ...t, ...action.toast } : t
        ),
      }

    case actionTypes.DISMISS_TOAST: {
      const { toastId } = action

      if (toastId === undefined) {
        return {
          ...state,
          toastToRemove: undefined,
        }
      }

      return {
        ...state,
        toastToRemove: toastId,
      }
    }

    case actionTypes.REMOVE_TOAST:
      if (action.toastId === undefined) {
        return {
          ...state,
          toastToRemove: undefined,
        }
      }

      return {
        ...state,
        toasts: state.toasts.filter((t) => t.id !== action.toastId),
        toastToRemove: undefined,
      }
  }
}

function useToast() {
  const [state, dispatch] = React.useReducer(reducer, {
    toasts: [],
  } as State)

  React.useEffect(() => {
    const timeouts = new Map<string, ReturnType<typeof setTimeout>>()

    const addToRemoveQueue = (toastId: string) => {
      if (timeouts.has(toastId)) {
        return
      }

      const timeout = setTimeout(() => {
        timeouts.delete(toastId)
        dispatch({
          type: actionTypes.REMOVE_TOAST,
          toastId,
        })
      }, TOAST_REMOVE_DELAY)

      timeouts.set(toastId, timeout)
    }

    const addToast = (props: Omit<ToasterToast, "id">) => {
      const id = genId()

      const newToast: ToasterToast = {
        ...props,
        id,
      }

      dispatch({
        type: actionTypes.ADD_TOAST,
        toast: newToast,
      })

      addToRemoveQueue(id)
    }

    return () => {
      timeouts.forEach((timeout) => clearTimeout(timeout))
    }
  }, [])

  const { toasts } = state

  return {
    ...state,
    toasts,
  }
}

export { useToast, type ToasterToast }
