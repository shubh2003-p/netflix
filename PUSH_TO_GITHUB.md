# Push this project to GitHub

Your repo: **https://github.com/shubh2003-p/netflix.git**

## 1. Install Git (if needed)

- Download: https://git-scm.com/download/win  
- Run the installer and use default options.  
- **Restart your terminal or Cursor** after installing.

## 2. Push the code

Open a terminal in this folder (`netflix project`) and run:

```bash
git init
git add .
git commit -m "Initial commit: Netflix app with signup, login, OMDb movies"
git branch -M main
git remote add origin https://github.com/shubh2003-p/netflix.git
git push -u origin main
```

When prompted for credentials:

- **Username:** your GitHub username (`shubh2003-p`)
- **Password:** use a **Personal Access Token** (not your GitHub password)  
  - Create one: GitHub → Settings → Developer settings → Personal access tokens → Generate new token (classic), enable `repo`, then copy the token and paste it when Git asks for a password.

After this, your code will be on: https://github.com/shubh2003-p/netflix
