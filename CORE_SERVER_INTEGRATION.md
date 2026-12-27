# Core Server Integration Guide (Android Phone + Team Portal)

This guide explains how to connect your **Android Phone Core Server** (`02_JSM_Biodata_Creator_Studio`) to the **Team Portal** on `https://kunal-projects-hub.kunalaxisdirect.workers.dev/projects/biodata-creation/#team-workspace` **without exposing your phone to unauthenticated public visitors**.

---

## 1. Run Biodata Studio 24/7 on Your Android Phone (Termux)

1. Open **Termux** on your Android phone and tap **Acquire wakelock** in the notification bar.
2. Navigate to your `02_JSM_Biodata_Creator_Studio` folder and start it with `pm2`:
   ```bash
   npm install -g pm2
   pm2 start "python3 -m uvicorn backend.main:app --host 127.0.0.1 --port 8000" --name biodata-studio
   pm2 save
   ```

---

## 2. Expose Over Encrypted Tailscale HTTPS (Team Only)

Instead of opening router ports or exposing your phone to the public internet, use **Tailscale Serve** (works only for devices signed into your Tailscale network — free for up to 3 users):

```bash
tailscale serve --bg 8000
tailscale serve status
```

This gives your team a private `https://<your-tailnet-device>.ts.net` URL that only works when Tailscale is active on their device.

---

## 3. Add CORS + Bearer Token Auth on Your Core Server

In your FastAPI `backend/main.py`, restrict CORS to your live site and require an environment-managed token (`TEAM_ACCESS_TOKEN`):

```python
import os
from fastapi import Depends, HTTPException, Header
from fastapi.middleware.cors import CORSMiddleware

app.add_middleware(
    CORSMiddleware,
    allow_origins=["https://kunal-projects-hub.kunalaxisdirect.workers.dev"],
    allow_credentials=True,
    allow_methods=["GET", "POST"],
    allow_headers=["Authorization", "Content-Type"],
)

def verify_team_token(authorization: str = Header(default="")):
    expected = os.getenv("TEAM_ACCESS_TOKEN", "")
    if not expected or authorization != f"Bearer {expected}":
        raise HTTPException(status_code=401, detail="Unauthorized")
```

---

## 4. Connect From the Website (One-Time Per Team Device)

1. Make sure **Tailscale** is connected on the team member's phone/PC.
2. Open `https://kunal-projects-hub.kunalaxisdirect.workers.dev/projects/biodata-creation/#team-workspace`.
3. Paste your private Tailscale Serve HTTPS URL and click **Launch Studio**.
4. It is saved in the browser's `localStorage` so the team lands directly inside your live Biodata Studio on every future visit.
