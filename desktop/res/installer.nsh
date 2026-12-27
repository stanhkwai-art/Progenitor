; 升級前先叫遊戲自己關閉（進度每次行動都已儲存），再等一陣先換檔案
!macro customCheckAppRunning
  nsExec::Exec 'taskkill /IM "${APP_EXECUTABLE_FILENAME}"'
  Pop $0
  ${if} $0 == 0
    Sleep 1500
    nsExec::Exec 'taskkill /F /IM "${APP_EXECUTABLE_FILENAME}"'
    Pop $0
    Sleep 500
  ${endIf}
!macroend
