# 🔧 Project 4 - Network Fix & Run Guide

## ⚠️ Network Issue Detected

Proxy configuration আছে কিন্তু invalid (`your-proxy-address/:port` - placeholder)।

---

## 🔧 Quick Fix:

### Option 1: Clear Proxy (Recommended)

```bash
cd "/home/risenovajapan/Japan Automation HR/project-4-risenova-website"

# Clear pnpm proxy
pnpm config delete proxy
pnpm config delete https-proxy

# Clear npm proxy
npm config delete proxy
npm config delete https-proxy

# Try install again
pnpm install
```

### Option 2: Use npm Instead

```bash
cd "/home/risenovajapan/Japan Automation HR/project-4-risenova-website"

# Use npm (might work better)
npm install
```

### Option 3: Check Internet Connection

```bash
# Test connectivity
curl -I https://registry.npmjs.org

# If fails, check:
# - Internet connection
# - VPN/Proxy settings
# - Firewall
```

---

## 🚀 After Fixing Network:

### Step 1: Install Dependencies
```bash
cd "/home/risenovajapan/Japan Automation HR/project-4-risenova-website"
pnpm install
# বা
npm install
```

### Step 2: Create .env.local
```bash
cat > .env.local << 'EOF'
NEXT_PUBLIC_APP_URL=http://localhost:3000
NEXT_PUBLIC_API_URL=http://localhost:8000
EOF
```

### Step 3: Run Development Server
```bash
pnpm dev
# বা
npm run dev
```

### Step 4: Open in Browser
```
http://localhost:3000/en  (English)
http://localhost:3000/ja  (Japanese)
http://localhost:3000/bn  (Bengali)
```

---

## 🎯 Quick Run Script:

```bash
bash "/home/risenovajapan/Japan Automation HR/project-4-risenova-website/run_project4.sh"
```

---

## 📋 Current Status:

- ✅ Project 4: Ready
- ✅ pnpm: Installed (v10.20.0)
- ⚠️ Network: Proxy issue
- ⚠️ Dependencies: Not installed yet

---

## 🔥 Next Steps:

1. **Fix network** (clear proxy)
2. **Install dependencies** (`pnpm install`)
3. **Run dev server** (`pnpm dev`)
4. **Open browser** (http://localhost:3000)

---

**Network fix করুন, তারপর run করুন!** 🚀

