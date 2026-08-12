[CmdletBinding()]
param()

$ErrorActionPreference = "Stop"
$repoRoot = Split-Path -Parent $PSScriptRoot
$required = @(
  "README.md",
  "AGENTS.md",
  "knowledge-workflow.md",
  "knowledge-map.yml",
  "skills\capture-project-knowledge\SKILL.md"
)

foreach ($path in $required) {
  if (-not (Test-Path (Join-Path $repoRoot $path))) { throw "Missing required file: $path" }
}

$skillDirs = Get-ChildItem (Join-Path $repoRoot "skills") -Directory |
  Where-Object { Test-Path (Join-Path $_.FullName "SKILL.md") }

foreach ($skillDir in $skillDirs) {
  $skill = Get-Content (Join-Path $skillDir.FullName "SKILL.md") -Raw
  if ($skill -notmatch "(?m)^name:\s+$([regex]::Escape($skillDir.Name))\s*$") {
    throw "Skill name does not match its directory: $($skillDir.Name)"
  }
  if ($skill -notmatch "(?m)^description:\s+\S+") { throw "Skill description is missing: $($skillDir.Name)" }
  if ($skill -match "(?m)^\[TODO") { throw "Unresolved TODO placeholder found in skill: $($skillDir.Name)" }
  if (-not (Test-Path (Join-Path $skillDir.FullName "agents\openai.yaml"))) {
    throw "Skill UI metadata is missing: $($skillDir.Name)"
  }
}

$markdownFiles = Get-ChildItem $repoRoot -Recurse -Filter "*.md" -File
foreach ($file in $markdownFiles) {
  $content = Get-Content $file.FullName -Raw
  $links = [regex]::Matches($content, '\[[^\]]+\]\(([^)]+)\)')
  foreach ($link in $links) {
    $target = $link.Groups[1].Value.Split('#')[0]
    if (-not $target -or $target -match '^(https?://|mailto:)') { continue }
    $decodedTarget = [uri]::UnescapeDataString($target)
    $resolvedTarget = Join-Path $file.DirectoryName $decodedTarget
    if (-not (Test-Path $resolvedTarget)) {
      throw "Broken local link in $($file.FullName): $target"
    }
  }
}

Write-Host "Validation passed for $($skillDirs.Count) skills and $($markdownFiles.Count) Markdown files"
