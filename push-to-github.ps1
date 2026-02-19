# PowerShell script to push code to GitHub
# Run this after installing Git: https://git-scm.com/download/win

Write-Host "Initializing Git repository..." -ForegroundColor Green
git init

Write-Host "Adding all files..." -ForegroundColor Green
git add .

Write-Host "Creating initial commit..." -ForegroundColor Green
git commit -m "Initial commit: Netflix app with signup, login, OMDb movies"

Write-Host "Setting main branch..." -ForegroundColor Green
git branch -M main

Write-Host "Adding remote origin..." -ForegroundColor Green
git remote add origin https://github.com/shubh2003-p/netflix.git

Write-Host "Pushing to GitHub..." -ForegroundColor Green
Write-Host "You will be prompted for GitHub credentials:" -ForegroundColor Yellow
Write-Host "  Username: shubh2003-p" -ForegroundColor Yellow
Write-Host "  Password: Use a Personal Access Token (not your GitHub password)" -ForegroundColor Yellow
Write-Host "  Create token at: https://github.com/settings/tokens" -ForegroundColor Yellow

git push -u origin main

Write-Host "Done! Your code is now at: https://github.com/shubh2003-p/netflix" -ForegroundColor Green
