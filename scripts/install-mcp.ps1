[CmdletBinding()]
param(
  [ValidateSet("core", "extended")]
  [string]$Profile = "core",
  [string]$ProjectPath = (Get-Location).Path,
  [switch]$DryRun
)

$ErrorActionPreference = "Stop"
$repoRoot = Split-Path -Parent $PSScriptRoot
$source = Join-Path $repoRoot "mcp\profiles\$Profile.toml"
$resolvedProject = (Resolve-Path -LiteralPath $ProjectPath).Path
$targetDir = Join-Path $resolvedProject ".codex"
$target = Join-Path $targetDir "config.toml"

if (-not (Test-Path $source)) { throw "MCP profile not found: $source" }
if ($Profile -eq "extended") {
  throw "The extended profile contains examples only. Review it and create an explicit project profile first."
}

if (Test-Path $target) {
  $existing = Get-Content -LiteralPath $target -Raw
  $desired = Get-Content -LiteralPath $source -Raw
  if ($existing -eq $desired) {
    Write-Host "MCP profile is already installed: $target"
    return
  }
  throw "Refusing to overwrite existing project config: $target"
}

if ($DryRun) {
  Write-Host "[dry-run] Copy $source to $target"
  return
}

New-Item -ItemType Directory -Force -Path $targetDir | Out-Null
Copy-Item -LiteralPath $source -Destination $target
Write-Host "Installed MCP profile '$Profile' to $target"
