[CmdletBinding()]
param(
  [Parameter(Mandatory=$true)]
  [ValidatePattern('^[a-z0-9]+(?:-[a-z0-9]+)*$')]
  [string]$Name
)

$ErrorActionPreference = "Stop"
$repoRoot = Split-Path -Parent $PSScriptRoot
$projectDir = Join-Path $repoRoot "projects\$Name"
if (Test-Path $projectDir) { throw "Project already exists: $projectDir" }

$template = Get-Content (Join-Path $repoRoot "templates\project-brief.md") -Raw
$template = $template.Replace("<Project Name>", $Name)
New-Item -ItemType Directory -Path $projectDir | Out-Null
try {
  $readmePath = Join-Path $projectDir "README.md"
  [System.IO.File]::WriteAllText($readmePath, $template, [System.Text.UTF8Encoding]::new($false))
} catch {
  if ((Get-ChildItem -LiteralPath $projectDir -Force | Measure-Object).Count -eq 0) {
    Remove-Item -LiteralPath $projectDir -Force
  }
  throw
}
Write-Host "Created $projectDir\README.md"
