$chrome = "C:\Program Files\Google\Chrome\Application\chrome.exe"
if (-not (Test-Path $chrome)) {
    $chrome = "C:\Program Files (x86)\Google\Chrome\Application\chrome.exe"
}
if (-not (Test-Path $chrome)) {
    $chrome = "$env:LOCALAPPDATA\Google\Chrome\Application\chrome.exe"
}

Write-Host "Using Chrome at: $chrome"

# Ensure output dirs exist
$artifactDir = "C:\Users\shann\.gemini\antigravity\brain\33045a49-4406-47c7-b983-8f2c89ab8a4f"
New-Item -ItemType Directory -Force -Path "screenshots" | Out-Null
New-Item -ItemType Directory -Force -Path $artifactDir | Out-Null

# Start preview server
$port = 4173
$proc = Start-Process -FilePath "npm.cmd" -ArgumentList "run preview -- --port $port --host 127.0.0.1" -PassThru -NoNewWindow
try {
    # Wait for server ready
    $ready = $false
    for ($i = 0; $i -lt 30; $i++) {
        Start-Sleep -Milliseconds 500
        try {
            $resp = Invoke-WebRequest -Uri "http://127.0.0.1:$port/?dev=1" -UseBasicParsing -TimeoutSec 2
            if ($resp.StatusCode -eq 200) {
                $ready = $true
                break
            }
        } catch {}
    }

    if (-not $ready) {
        Write-Error "Preview server failed to start within timeout"
        exit 1
    }
    Write-Host "Preview server ready on port $port"

    $captures = @(
        @{ name = "kitten-scratching"; url = "http://127.0.0.1:$port/?dev=1&behavior=scratching" },
        @{ name = "kitten-hiding"; url = "http://127.0.0.1:$port/?dev=1&behavior=hiding" }
    )

    foreach ($item in $captures) {
        $outFile = "screenshots/$($item.name).png"
        $targetUrl = $item.url
        Write-Host "Capturing $($item.name) from $targetUrl..."

        $chromeArgs = @(
            "--headless=new",
            "--disable-gpu",
            "--window-size=390,844",
            "--hide-scrollbars",
            "--screenshot=$outFile",
            "$targetUrl"
        )

        Start-Process -FilePath $chrome -ArgumentList $chromeArgs -Wait
        Start-Sleep -Milliseconds 500

        if (Test-Path $outFile) {
            Copy-Item -Path $outFile -Destination "$artifactDir/$($item.name).png" -Force
            Write-Host "Successfully captured $outFile"
        } else {
            Write-Warning "Failed to capture $outFile"
        }
    }
} finally {
    if ($proc -and -not $proc.HasExited) {
        Stop-Process -Id $proc.Id -Force -ErrorAction SilentlyContinue
    }
    # Clean up any residual node processes on port 4173
    Get-NetTCPConnection -LocalPort $port -ErrorAction SilentlyContinue | ForEach-Object {
        Stop-Process -Id $_.OwningProcess -Force -ErrorAction SilentlyContinue
    }
}
