$ErrorActionPreference = 'Stop'
$root = $PSScriptRoot
$path = Join-Path $root 'LaunchData.xlsx'
if (!(Test-Path -LiteralPath $path)) { throw 'Extract the entire ZIP first.' }
$template = [IO.File]::ReadAllText((Join-Path $root 'Model.template.json'))
$escaped = (ConvertTo-Json -InputObject $path -Compress)
$escaped = $escaped.Substring(1,$escaped.Length-2)
$out = Join-Path $root 'LaunchGuard.SemanticModel/model.bim'
if (!(Test-Path -LiteralPath $out) -or [IO.File]::ReadAllText($out).Contains('__EXCEL_PATH__')) {
    [IO.File]::WriteAllText($out, $template.Replace('__EXCEL_PATH__',$escaped), (New-Object Text.UTF8Encoding($false)))
}
Start-Process -FilePath (Join-Path $root 'Qiddiya.pbip')
