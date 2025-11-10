# 🔧 Network Fix for Project 4

## ⚠️ সমস্যা: ECONNREFUSED

Network connection refused হচ্ছে - npm registry-তে connect করতে পারছে না।

---

## 🔧 Solutions:

### Solution 1: IPv4 Only (Recommended)

```bash
cd "/home/risenovajapan/Japan Automation HR/project-4-risenova-website"

# Force IPv4
NODE_OPTIONS="--dns-result-order=ipv4first" pnpm install

# বা npm
NODE_OPTIONS="--dns-result-order=ipv4first" npm install
```

### Solution 2: Check Internet Connection

```bash
# Test connectivity
curl -I https://registry.npmjs.org

# Test DNS
nslookup registry.npmjs.org

# Check if VPN/Proxy is blocking
```

### Solution 3: Use Different Registry (Temporary)

```bash
# Use Taobao mirror (if in China/Asia)
pnpm config set registry https://registry.npmmirror.com

# Install
pnpm install

# Reset after
pnpm config set registry https://registry.npmjs.org/
```

### Solution 4: Manual Installation (If network fails)

If network continues to fail, you can:
1. Download packages manually
2. Copy node_modules from another machine
3. Use offline installation

---

## 🚀 After Network Fixed:

```bash
cd "/home/risenovajapan/Japan Automation HR/project-4-risenova-website"

# Install
pnpm install

# Create .env.local
cat > .env.local << 'EOF'
NEXT_PUBLIC_APP_URL=http://localhost:3000
NEXT_PUBLIC_API_URL=http://localhost:8000
EOF

# Run
pnpm dev
```

---

## 📋 Quick Commands:

```bash
# Fix and install
cd "/home/risenovajapan/Japan Automation HR/project-4-risenova-website"
NODE_OPTIONS="--dns-result-order=ipv4first" pnpm install

# Run
pnpm dev
```

---

**Network fix করুন, তারপর install করুন!** 🔧

