# For a DIFFERENT execution agent. This service contains acc2/acc3 only.
# Run only when that agent starts B1/B3; this script itself does not generate media.
$ErrorActionPreference = 'Stop'
$repo = (Resolve-Path (Join-Path $PSScriptRoot '..\..')).Path
$service = (Resolve-Path (Join-Path $repo '..\tools\muse2api')).Path
$homePath = Join-Path $env:LOCALAPPDATA 'video-studio\muse-gen-only'
$envFile = Join-Path $repo '.env.muse'
if (-not (Test-Path -LiteralPath $envFile)) { throw 'Missing .env.muse in repo root.' }
$keyLine = Get-Content -LiteralPath $envFile -Encoding utf8 | Where-Object { $_ -match '^MUSE2API_KEY=' } | Select-Object -First 1
if (-not $keyLine) { throw 'Missing MUSE2API_KEY in .env.muse.' }
$key = $keyLine.Substring('MUSE2API_KEY='.Length).Trim()
try { Invoke-RestMethod -Uri 'http://127.0.0.1:18612/healthz' -TimeoutSec 3 | Out-Null; $alreadyRunning = $true } catch { $alreadyRunning = $false }
if (-not $alreadyRunning) {
  node (Join-Path $PSScriptRoot 'chuan-bi-muse-gen.mjs')
  if ($LASTEXITCODE -ne 0) { throw 'Could not prepare generation accounts.' }
  $env:MUSE2API_HOME = $homePath
  $env:MUSE2API_PROFILE_ROOT = Join-Path $homePath 'profiles'
  $env:MUSE2API_HOST = '127.0.0.1'
  $env:MUSE2API_PORT = '18612'
  $env:MUSE2API_CDP_PORT = '19212'
  $env:MUSE2API_KEY = $key
  $python = (Get-Command python).Source
  Start-Process -FilePath $python -ArgumentList @('-X','utf8','-m','uvicorn','app:app','--host','127.0.0.1','--port','18612') -WorkingDirectory $service -WindowStyle Hidden | Out-Null
  $ready = $false
  for ($i=0; $i -lt 30; $i++) {
    Start-Sleep -Seconds 1
    try { Invoke-RestMethod -Uri 'http://127.0.0.1:18612/healthz' -TimeoutSec 2 | Out-Null; $ready=$true; break } catch {}
  }
  if (-not $ready) { throw 'Generation service did not start on port 18612.' }
}
$accounts = Invoke-RestMethod -Uri 'http://127.0.0.1:18612/admin/accounts' -Headers @{ Authorization = "Bearer $key" } -TimeoutSec 5
if ($accounts.accounts.Count -lt 1 -or ($accounts.accounts | Where-Object { $_.label -eq 'muse-acc1' })) { throw 'Generation service must exclude muse-acc1.' }
Write-Output "Muse generation service ready at http://127.0.0.1:18612 with $($accounts.accounts.Count) non-acc1 accounts."
