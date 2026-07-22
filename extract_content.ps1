function Get-TextContent {
    param($FilePath)
    $html = Get-Content $FilePath -Raw
    # Remove script and style tags
    $html = $html -replace '<script[^>]*>.*?</script>', ''
    $html = $html -replace '<style[^>]*>.*?</style>', ''
    # Replace <br>, </p>, </div>, </li> with newlines
    $html = $html -replace '<br\s*/?>', "`n"
    $html = $html -replace '</p>', "`n"
    $html = $html -replace '</div>', "`n"
    $html = $html -replace '</li>', "`n"
    $html = $html -replace '</h[1-6]>', "`n"
    $html = $html -replace '</tr>', "`n"
    $html = $html -replace '<[^>]+>', ''
    # Decode HTML entities
    $html = $html -replace '&', '&'
    $html = $html -replace '<', '<'
    $html = $html -replace '>', '>'
    $html = $html -replace '"', '"'
    $html = $html -replace '&#039;', "'"
    $html = $html -replace '&nbsp;', ' '
    # Remove extra blank lines
    $lines = $html -split "`n" | ForEach-Object { $_.Trim() } | Where-Object { $_ -ne '' }
    return $lines -join "`n"
}

$files = @{
    "output_installation.html" = "Installation Page"
    "output_repairs.html" = "Repairs Page"
    "output_spring.html" = "Spring Page"
    "output_opener.html" = "Opener Page"
    "output_emergency.html" = "Emergency Page"
}

foreach ($file in $files.Keys) {
    Write-Host "========================================"
    Write-Host "=== $($files[$file]) ==="
    Write-Host "========================================"
    $text = Get-TextContent $file
    Write-Host $text
    Write-Host ""
}
