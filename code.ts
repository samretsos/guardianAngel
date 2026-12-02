const TOOL_ID = '8d688264-2b69-49be-a5f9-5f9f86835d71'
figma.root.setRelaunchData({ [TOOL_ID]: 'Pocket Mercy' })
figma.showUI(__html__, { width: 280, height: 320, themeColors: true })
figma.ui.onmessage = (message: { type: string; height?: number }) => {
  if (message.type === 'resize' && typeof message.height === 'number' && Number.isFinite(message.height)) {
    figma.ui.resize(280, Math.max(48, Math.min(900, Math.round(message.height))))
  }
}
