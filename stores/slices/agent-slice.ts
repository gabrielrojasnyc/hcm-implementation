import { StateCreator } from 'zustand';
import { nanoid } from 'nanoid';
import { ImplementationState, AgentSlice, AgentMessage, AgentAction } from '../types';

export const createAgentSlice: StateCreator<ImplementationState, [], [], AgentSlice> = (set, get) => ({
  messages: [],
  isStreaming: false,
  isThinking: false,
  currentContext: 'discovery',
  pendingActions: [],

  addMessage: (message) =>
    set((state) => ({
      messages: [
        ...state.messages,
        {
          ...message,
          id: nanoid(),
          timestamp: new Date(),
        } as AgentMessage,
      ],
    })),

  updateMessage: (id, updates) =>
    set((state) => ({
      messages: state.messages.map((msg) =>
        msg.id === id ? { ...msg, ...updates } : msg
      ),
    })),

  setStreaming: (isStreaming) =>
    set({ isStreaming }),

  setThinking: (isThinking) =>
    set({ isThinking }),

  setContext: (phase) =>
    set({ currentContext: phase }),

  addPendingAction: (action) => {
    const id = nanoid();
    set((state) => ({
      pendingActions: [
        ...state.pendingActions,
        { ...action, id, status: 'pending' } as AgentAction,
      ],
    }));
    return id;
  },

  applyAction: (actionId) =>
    set((state) => ({
      pendingActions: state.pendingActions.map((action) =>
        action.id === actionId ? { ...action, status: 'applied' } : action
      ),
    })),

  rejectAction: (actionId) =>
    set((state) => ({
      pendingActions: state.pendingActions.filter((action) => action.id !== actionId),
    })),

  clearMessages: () =>
    set({ messages: [], pendingActions: [] }),
});
