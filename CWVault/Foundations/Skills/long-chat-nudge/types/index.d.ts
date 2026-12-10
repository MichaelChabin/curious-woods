declare module 'claude-code' {
  interface PluginState {
    'long-chat-nudge': { turns: number; hiddenUntil: number }
  }
}
