[CmdletBinding()]
param()

$ErrorActionPreference = "Stop"
$repoRoot = Split-Path -Parent $PSScriptRoot
$required = @(
  "README.md",
  "AGENTS.md",
  "knowledge-workflow.md",
  "knowledge-map.yml",
  "skills\capture-project-knowledge\SKILL.md",
  "skills\manage-project-mcp\SKILL.md",
  "mcp\discovery.md",
  "mcp\installation.md",
  "mcp\updates.md",
  "mcp\record-template.md"
)

foreach ($path in $required) {
  if (-not (Test-Path (Join-Path $repoRoot $path))) { throw "Missing required file: $path" }
}

$mcpFiles = Get-ChildItem (Join-Path $repoRoot "mcp") -Recurse -File
$invalidMcpFiles = $mcpFiles | Where-Object { $_.Extension -ne ".md" }
if ($invalidMcpFiles) {
  throw "The mcp directory may contain documentation only: $($invalidMcpFiles.FullName -join ', ')"
}

$forbiddenMcpArtifacts = @(
  (Join-Path $repoRoot ".codex\config.toml"),
  (Join-Path $repoRoot "scripts\install-mcp.ps1")
)
foreach ($artifact in $forbiddenMcpArtifacts) {
  if (Test-Path $artifact) { throw "Concrete MCP configuration or installer is not allowed: $artifact" }
}

$mcpSkill = Get-Content (Join-Path $repoRoot "skills\manage-project-mcp\SKILL.md") -Raw
foreach ($trigger in @("mcp/", ".codex/config.toml", "install", "update")) {
  if ($mcpSkill -notmatch [regex]::Escape($trigger)) {
    throw "MCP management skill is missing trigger coverage: $trigger"
  }
}

foreach ($methodFile in @("discovery.md", "installation.md", "updates.md", "record-template.md")) {
  $documentationPath = Join-Path $repoRoot "mcp\$methodFile"
  $skillReferencePath = Join-Path $repoRoot "skills\manage-project-mcp\references\$methodFile"
  if (-not (Test-Path $skillReferencePath)) {
    throw "Installed MCP skill reference is missing: $skillReferencePath"
  }
  $documentation = (Get-Content $documentationPath -Raw).Replace("`r`n", "`n").TrimEnd()
  $skillReference = (Get-Content $skillReferencePath -Raw).Replace("`r`n", "`n").TrimEnd()
  if ($documentation -ne $skillReference) {
    throw "MCP documentation and installed-skill reference are out of sync: $methodFile"
  }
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
