# Cài engine tiếng Anh riêng; tái dùng PyTorch GPU đã có trên máy nếu hiện diện.
$ErrorActionPreference = 'Stop'
$repo = (Resolve-Path (Join-Path $PSScriptRoot '..\..')).Path
$venv = [IO.Path]::GetFullPath((Join-Path $repo '..\tts\Kokoro-TTS\.venv'))
New-Item -ItemType Directory -Path (Split-Path $venv) -Force | Out-Null
python -m venv --system-site-packages $venv
if ($LASTEXITCODE -ne 0) { throw 'Không tạo được môi trường Kokoro.' }
$python = Join-Path $venv 'Scripts\python.exe'
& $python -m pip install 'kokoro==0.9.4' 'soundfile>=0.12'
if ($LASTEXITCODE -ne 0) { throw 'Không cài được Kokoro.' }
Write-Output "Kokoro sẵn sàng tại $python"
