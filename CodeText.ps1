Add-Type -AssemblyName System.Windows.Forms
Add-Type -AssemblyName System.Drawing

$r = [System.Windows.Forms.MessageBox]::Show(
    "An VERITY hacked your PC.",
    "Windows VERITY",
    [System.Windows.Forms.MessageBoxButtons]::YesNo,
    [System.Windows.Forms.MessageBoxIcon]::Warning
)

if ($r -eq [System.Windows.Forms.DialogResult]::Yes -or $r -eq [System.Windows.Forms.DialogResult]::No) {
    $s = New-Object -ComObject Shell.Application
    $s.ToggleDesktop()

    $f = New-Object System.Windows.Forms.Form
    $f.FormBorderStyle = 'None'
    $f.WindowState = 'Maximized'
    $f.BackColor = 'Black'
    $f.TopMost = $true
    $f.Show()

    $l = New-Object System.Windows.Forms.Label
    $l.ForeColor = 'White'
    $l.Font = New-Object System.Drawing.Font('Consolas', 24)
    $l.Text = "Restarting..."
    $l.AutoSize = $true
    $l.Location = New-Object System.Drawing.Point(100, 100)
    $f.Controls.Add($l)
    $f.Refresh()

    Start-Sleep 2
    1..5 | ForEach-Object {
        $l.Text = "Restarting" + ("." * $_)
        $f.Refresh()
        Start-Sleep -Milliseconds 800
    }

    $l.Text = "Windows is loading files..."
    $f.Refresh()
    Start-Sleep 3

    $p = New-Object System.Windows.Forms.ProgressBar
    $p.Minimum = 0
    $p.Maximum = 100
    $p.Width = 600
    $p.Height = 30
    $p.Location = New-Object System.Drawing.Point(100, 200)
    $f.Controls.Add($p)

    1..100 | ForEach-Object {
        $p.Value = $_
        $f.Refresh()
        Start-Sleep -Milliseconds 50
    }

    $l.Text = "Welcome"
    $f.Refresh()
    Start-Sleep 2

    $f.Close()
    $s.ToggleDesktop()
}
