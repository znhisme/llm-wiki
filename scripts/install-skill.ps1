[CmdletBinding()]
param(
  [string]$SkillName = "capture-project-knowledge",
  [string]$CodexHome = $(if ($env:CODEX_HOME) { $env:CODEX_HOME } else { Join-Path $env:USERPROFILE ".codex" }),
  [switch]$All
)

$ErrorActionPreference = "Stop"
$repoRoot = Split-Path -Parent $PSScriptRoot
$targetRoot = Join-Path $CodexHome "skills"
New-Item -ItemType Directory -Force -Path $targetRoot | Out-Null

$skillNames = if ($All) {
  Get-ChildItem (Join-Path $repoRoot "skills") -Directory |
    Where-Object { Test-Path (Join-Path $_.FullName "SKILL.md") } |
    Select-Object -ExpandProperty Name
} else {
  @($SkillName)
}

foreach ($name in $skillNames) {
  $source = Join-Path $repoRoot "skills\$name"
  $target = Join-Path $targetRoot $name
  if (-not (Test-Path (Join-Path $source "SKILL.md"))) { throw "Skill not found: $source" }
  if (Test-Path $target) { Remove-Item -LiteralPath $target -Recurse -Force }
  Copy-Item -LiteralPath $source -Destination $target -Recurse
  Write-Host "Installed $name to $target"
}
