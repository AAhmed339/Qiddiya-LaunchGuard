$ErrorActionPreference = 'Stop'
$root = $PSScriptRoot
$path = Join-Path $root 'LaunchData.xlsx'
if (!(Test-Path -LiteralPath $path)) { throw 'Extract the entire ZIP first.' }
$utf8 = New-Object Text.UTF8Encoding($false)

# JSON-escaped form of the local workbook path (without the surrounding quotes).
$escaped = (ConvertTo-Json -InputObject $path -Compress)
$escaped = $escaped.Substring(1,$escaped.Length-2)

# Original behaviour: build model.bim from the template only when it is missing or still a template.
$template = [IO.File]::ReadAllText((Join-Path $root 'Model.template.json'))
$out = Join-Path $root 'LaunchGuard.SemanticModel/model.bim'
if (!(Test-Path -LiteralPath $out) -or [IO.File]::ReadAllText($out).Contains('__EXCEL_PATH__')) {
    [IO.File]::WriteAllText($out, $template.Replace('__EXCEL_PATH__',$escaped), $utf8)
}

# The semantic models read the workbook through the Power Query parameter LaunchDataPath.
# Point it at the LaunchData.xlsx next to this script so refresh works on any machine.
$bim = [IO.File]::ReadAllText($out)
$bimPattern = '("name": "LaunchDataPath",\s*"kind": "m",\s*"expression": "\\")(.*?)(\\" meta \[)'
$bim = [regex]::Replace($bim, $bimPattern, { param($m) $m.Groups[1].Value + $escaped + $m.Groups[3].Value })
[IO.File]::WriteAllText($out, $bim, $utf8)

foreach ($model in 'Qiddiya2','Qiddiya3') {
    $expr = Join-Path $root "$model.SemanticModel/definition/expressions.tmdl"
    if (Test-Path -LiteralPath $expr) {
        $text = [IO.File]::ReadAllText($expr)
        $text = [regex]::Replace($text, '(?m)^(expression LaunchDataPath = ")([^"]*)(" meta)', { param($m) $m.Groups[1].Value + $path + $m.Groups[3].Value })
        [IO.File]::WriteAllText($expr, $text, $utf8)
    }
}

Start-Process -FilePath (Join-Path $root 'Qiddiya.pbip')
