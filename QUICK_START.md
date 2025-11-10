# 🚀 Project 4 - Quick Start Guide

## ✅ Setup Complete!

### What's Done:
1. ✅ Network settings fixed (IPv4 first)
2. ✅ Dependencies installed (760 packages)
3. ✅ `.env.local` file created
4. ✅ Development server started

---

## 🌐 Access the Website:

### Local URLs:
- **English**: http://localhost:3000/en
- **Japanese**: http://localhost:3000/ja
- **Bengali**: http://localhost:3000/bn

---

## 📋 Manual Commands (if needed):

### Start Dev Server:
```bash
cd "/home/risenovajapan/.cursor/worktrees/Japan_Automation_HR/Y37iA/project-4-risenova-website"
NODE_OPTIONS="--dns-result-order=ipv4first" pnpm dev
```

### Stop Dev Server:
```bash
# Find process
ps aux | grep "next dev"

# Kill process
pkill -f "next dev"
```

### Build for Production:
```bash
cd "/home/risenovajapan/.cursor/worktrees/Japan_Automation_HR/Y37iA/project-4-risenova-website"
pnpm build
pnpm start
```

---

## 🔧 Environment Variables:

File: `.env.local`
```
NEXT_PUBLIC_APP_URL=http://localhost:3000
NEXT_PUBLIC_API_URL=http://localhost:8000
```

---

## ⚠️ Root Permission Needed?

**Currently NO root permission needed!** ✅

All commands run as regular user. If you need to:
- Change port (default 3000)
- Install system packages
- Configure firewall

Then I'll let you know and you can run those commands.

---

## 🎯 Next Steps:

1. Open browser: http://localhost:3000
2. Test all language versions
3. Check API integration
4. Test features

---

**Server is running! Open your browser and check!** 🚀

