# VulnInfo Server

NestJS backend for the vulnerability intelligence mini program.

## Local Run

```bash
npm install
copy .env.example .env
npm run dev
```

Health check:

```text
http://localhost:3000/api/v1/health
```

For phone preview, keep the phone and computer in the same LAN and configure the mini program API base URL as:

```text
http://{LAN_IP}:3000
```
