# Step-by-Step Setup Guide (macOS)

## PHASE 1: Install Prerequisites

### Step 1: Install Homebrew (if not already installed)
Open Terminal (Cmd+Space → type "Terminal") and run:
```bash
/bin/bash -c "$(curl -fsSL https://raw.githubusercontent.com/Homebrew/install/HEAD/install.sh)"
```

### Step 2: Install Java 17
```bash
brew install openjdk@17
```
Then add to your PATH:
```bash
echo 'export PATH="/opt/homebrew/opt/openjdk@17/bin:$PATH"' >> ~/.zshrc
source ~/.zshrc
```
Verify:
```bash
java -version
# Should show: openjdk version "17.x.x"
```

### Step 3: Install Node.js (v18+)
```bash
brew install node
```
Verify:
```bash
node -v    # Should show v18+ or v20+
npm -v     # Should show 9+
```

---

## PHASE 2: Get the Code

### Step 4: Create folder and copy code
If you received this as a ZIP, extract it. If you're creating fresh:
```bash
mkdir ~/rbac-project
# Then copy all the files from the provided code into this folder
```

Your folder structure should look like:
```
~/rbac-project/
├── README.md
├── backend/
│   ├── pom.xml
│   └── src/
└── frontend/
    ├── package.json
    └── src/
```

---

## PHASE 3: Run the Backend

### Step 5: Open backend in IntelliJ IDEA
1. Launch IntelliJ IDEA
2. Click **"Open"** (NOT "New Project")
3. Navigate to `~/rbac-project/backend` and click **Open**
4. When prompted "Trust this project?" → click **"Trust Project"**
5. Wait for Maven to download dependencies (watch the progress bar at the bottom — can take 2-5 mins first time)

### Step 6: Verify Maven dependencies loaded
In IntelliJ:
- Look at the right sidebar → click the **Maven** tab
- You should see your project with all dependencies listed
- If there are red errors, right-click the project → Maven → **Reload project**

### Step 7: Run the application
Option A (Recommended):
1. Open `src/main/java/com/botmakers/rbac/RbacApplication.java`
2. Click the green ▶ button next to `public static void main`

Option B (Terminal):
```bash
cd ~/rbac-project/backend
./mvnw spring-boot:run
```

### Step 8: Verify backend is running
You should see in the console:
```
Started RbacApplication in X.XXX seconds
```
Then open: http://localhost:8080/swagger-ui.html
→ You should see the Swagger UI with all your API endpoints!

---

## PHASE 4: Run the Frontend

### Step 9: Open frontend in VS Code
```bash
cd ~/rbac-project/frontend
code .
```
(If `code` command not found: in VS Code, press Cmd+Shift+P → type "shell command" → Install 'code' command)

### Step 10: Install npm dependencies
In VS Code terminal (Ctrl+` or Terminal menu → New Terminal):
```bash
npm install
```
This downloads all node_modules (~100MB). Takes 1-2 minutes.

### Step 11: Start the dev server
```bash
npm run dev
```
You should see:
```
  VITE v5.x.x  ready in XXX ms
  ➜  Local:   http://localhost:5173/
```

### Step 12: Open the app
Visit: http://localhost:5173

---

## PHASE 5: Test the Application

### Test 1: Register as USER
1. Go to http://localhost:5173/register
2. Fill in: Name, Email, Password (min 8 chars, 1 uppercase, 1 number), select USER
3. Click "Create Account"
4. You'll be redirected to the dashboard
5. You'll see Public + User cards ✅, Admin card shows 🔒

### Test 2: Register as ADMIN
1. Logout, go to /register again
2. Register a different email, select ADMIN role
3. Dashboard now shows ALL THREE cards including the purple Admin card ✅

### Test 3: Test the API directly
1. Open http://localhost:8080/swagger-ui.html
2. Try POST /api/auth/register with JSON:
   ```json
   {"name":"Test","email":"test@test.com","password":"Password1","role":"USER"}
   ```
3. Copy the `token` from the response
4. Click "Authorize" button at the top → paste `Bearer <your_token>`
5. Now try GET /api/user → should return 200
6. Try GET /api/admin → should return 403 (forbidden) for USER role

---

## PHASE 6: GitHub Submission

### Step 13: Initialize Git repository
```bash
cd ~/rbac-project
git init
git add .
git commit -m "Initial commit: Full Stack RBAC System"
```

### Step 14: Create .gitignore
Create a file at `~/rbac-project/.gitignore`:
```
# Backend
backend/target/
backend/.mvn/
*.class
*.jar

# Frontend
frontend/node_modules/
frontend/dist/
frontend/.env

# IDE
.idea/
*.iml
.vscode/
.DS_Store
```

### Step 15: Push to GitHub
1. Go to github.com → New Repository → name it `rbac-system` → Public
2. Copy the repository URL
3. Run:
```bash
git remote add origin https://github.com/YOUR_USERNAME/rbac-system.git
git branch -M main
git push -u origin main
```

---

## Troubleshooting

### "Port 8080 already in use"
```bash
lsof -ti:8080 | xargs kill -9
```

### "Port 5173 already in use"
```bash
lsof -ti:5173 | xargs kill -9
```

### CORS error in browser
Make sure backend is running on port 8080 and frontend on 5173.
The CORS config in application.properties allows http://localhost:5173.

### Maven build fails in IntelliJ
- File → Invalidate Caches → Invalidate and Restart
- Then Maven → Reload Project

### "java: error: release version 17 not supported"
In IntelliJ: File → Project Structure → SDK → select Java 17

### npm install fails
```bash
npm cache clean --force
npm install
```
