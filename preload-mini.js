/**
 * 小窗专用 preload：只暴露窗口自身控制的几个接口。
 * 播放控制不走这里 —— 小窗通过同源的 /api/ctl/command 发命令，
 * 由主窗口的 ctlFollow 跟随执行，audio 始终在主窗口，避免两个窗口各播各的。
 */
'use strict';
const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('fnMini', {
  isElectron: true,
  close() { ipcRenderer.send('mini:close'); },
  setExpanded(on) { ipcRenderer.invoke('mini:setExpanded', !!on); },
  toggleTop() { return ipcRenderer.invoke('mini:toggleTop'); },
});
