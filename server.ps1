param(
  [int]$Port = 8092
)
if ($env:PORT) { $Port = [int]$env:PORT }

$root = $PSScriptRoot
$uploadsDir = Join-Path $root "uploads"
if (-not (Test-Path $uploadsDir)) { New-Item -ItemType Directory -Path $uploadsDir | Out-Null }

$listener = New-Object System.Net.HttpListener
$listener.Prefixes.Add("http://localhost:$Port/")
$listener.Start()
Write-Host "Serving $root at http://localhost:$Port/"

$mime = @{
  ".html" = "text/html"
  ".css"  = "text/css"
  ".js"   = "application/javascript"
  ".json" = "application/json"
  ".png"  = "image/png"
  ".jpg"  = "image/jpeg"
  ".jpeg" = "image/jpeg"
  ".gif"  = "image/gif"
  ".webp" = "image/webp"
  ".ico"  = "image/x-icon"
  ".svg"  = "image/svg+xml"
  ".pdf"  = "application/pdf"
  ".txt"  = "text/plain"
  ".mp4"  = "video/mp4"
  ".mov"  = "video/quicktime"
  ".doc"  = "application/msword"
  ".docx" = "application/vnd.openxmlformats-officedocument.wordprocessingml.document"
  ".ppt"  = "application/vnd.ms-powerpoint"
  ".pptx" = "application/vnd.openxmlformats-officedocument.presentationml.presentation"
  ".xls"  = "application/vnd.ms-excel"
  ".xlsx" = "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
  ".csv"  = "text/csv"
  ".psd"  = "image/vnd.adobe.photoshop"
}

try {
  while ($listener.IsListening) {
    $context = $listener.GetContext()
    $request = $context.Request
    $response = $context.Response
    try {
      $path = $request.Url.AbsolutePath
      if ($request.HttpMethod -eq "POST" -and $path -eq "/api/upload") {
        $nameParam = $request.QueryString["name"]
        if (-not $nameParam) { $nameParam = "file" }
        $ext = [System.IO.Path]::GetExtension($nameParam)
        if ($ext -notmatch '^\.[A-Za-z0-9]{1,10}$') { $ext = "" }
        $id = ([guid]::NewGuid().ToString("N")) + $ext
        $destPath = Join-Path $uploadsDir $id
        $ms = New-Object System.IO.MemoryStream
        $request.InputStream.CopyTo($ms)
        [System.IO.File]::WriteAllBytes($destPath, $ms.ToArray())
        $ms.Dispose()
        $payload = @{ url = "/uploads/$id"; id = $id; name = $nameParam } | ConvertTo-Json -Compress
        $bytes = [System.Text.Encoding]::UTF8.GetBytes($payload)
        $response.ContentType = "application/json"
        $response.ContentLength64 = $bytes.Length
        $response.OutputStream.Write($bytes, 0, $bytes.Length)
        continue
      }
      if ($path -eq "/") { $path = "/index.html" }
      $filePath = Join-Path $root ($path.TrimStart("/"))
      $filePath = [System.IO.Path]::GetFullPath($filePath)
      if (-not $filePath.StartsWith([System.IO.Path]::GetFullPath($root))) {
        $response.StatusCode = 403
        $response.Close()
        continue
      }
      if (-not (Test-Path $filePath -PathType Leaf) -and $path -notlike "/uploads/*") {
        # SPA fallback: unknown top-level paths (e.g. /student) serve index.html
        # so client-side path routing works on a hard refresh/direct load.
        $filePath = Join-Path $root "index.html"
      }
      if (Test-Path $filePath -PathType Leaf) {
        $ext = [System.IO.Path]::GetExtension($filePath).ToLower()
        $contentType = $mime[$ext]
        if (-not $contentType) { $contentType = "application/octet-stream" }
        $bytes = [System.IO.File]::ReadAllBytes($filePath)
        $response.ContentType = $contentType
        $response.ContentLength64 = $bytes.Length
        $response.OutputStream.Write($bytes, 0, $bytes.Length)
      } else {
        $response.StatusCode = 404
        $notFound = [System.Text.Encoding]::UTF8.GetBytes("404 Not Found")
        $response.OutputStream.Write($notFound, 0, $notFound.Length)
      }
    } catch {
      $response.StatusCode = 500
    } finally {
      $response.Close()
    }
  }
} finally {
  $listener.Stop()
}
