param(
    [int[]]$Ports = @(3000, 3001, 6006)
)

foreach ($port in $Ports) {
    $connections = Get-NetTCPConnection -State Listen -LocalPort $port -ErrorAction SilentlyContinue
    foreach ($processId in $connections.OwnedProcess | Sort-Object -Unique) {
        if ($processId -gt 0) {
            try {
                Stop-Process -Id $processId -Force -ErrorAction Stop
                Write-Host "Zwolniono port $port (PID $processId)"
            }
            catch {
                Write-Warning "Nie udalo sie zatrzymac procesu $processId na porcie $port"
            }
        }
    }
}
