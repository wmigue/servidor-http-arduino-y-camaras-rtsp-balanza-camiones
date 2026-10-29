
Set WshShell = CreateObject("WScript.Shell")
WshShell.CurrentDirectory = "C:\mediamax"
WshShell.Run """C:\mediamax\mediamtx.exe"" ""C:\mediamax\mediamtx.yml""", 0, False

Set WshShell = Nothing
