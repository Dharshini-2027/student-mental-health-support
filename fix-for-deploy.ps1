# Run this ONCE from your project root (the folder that contains "frontend" and "backend")
#   PowerShell:  .\fix-for-deploy.ps1
# It makes two small changes so the app works when it is deployed:
#   1) frontend: backend URL comes from REACT_APP_API_URL (falls back to localhost for local use)
#   2) backend : server uses the port given by the host (falls back to 5000 locally)

$utf8 = New-Object System.Text.UTF8Encoding $false

# ---- 1) frontend ----
$changed = 0
Get-ChildItem -Path "frontend\src" -Recurse -Include *.js,*.jsx | ForEach-Object {
    $text = [System.IO.File]::ReadAllText($_.FullName)
    $new  = [regex]::Replace($text, '"http://localhost:5000(/api[^"]*)"', '(process.env.REACT_APP_API_URL || "http://localhost:5000") + "$1"')
    if ($new -ne $text) {
        [System.IO.File]::WriteAllText($_.FullName, $new, $utf8)
        Write-Host "Updated $($_.Name)"
        $changed++
    }
}
Write-Host "Frontend files updated: $changed (expected 5)"

# ---- 2) backend ----
$srv  = "backend\server.js"
$text = [System.IO.File]::ReadAllText($srv)
$old  = 'app.listen(5000, () => console.log("Server running on http://localhost:5000"));'
$new  = 'const PORT = process.env.PORT || 5000;' + "`r`n" + 'app.listen(PORT, () => console.log("Server running on port " + PORT));'
if ($text.Contains($old)) {
    [System.IO.File]::WriteAllText($srv, $text.Replace($old, $new), $utf8)
    Write-Host "Updated backend\server.js"
} else {
    Write-Host "server.js: line not found - open backend\server.js and change the last line by hand (see the guide)."
}
Write-Host "Done. Now run: git add . ; git commit -m 'Prepare for deployment' ; git push"