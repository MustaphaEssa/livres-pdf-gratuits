// Configuration PM2 — gestionnaire de process pour l'app en production.
// Lancer :  pm2 start ecosystem.config.js
// Logs :    pm2 logs livrespdfgratuits
// Au boot : pm2 startup && pm2 save
module.exports = {
  apps: [
    {
      name: "livrespdfgratuits",
      script: "npm",
      // -H localhost (et non 127.0.0.1) : avec 127.0.0.1, Next voit sa propre
      // adresse comme externe et les pages traduites (/en, /es…) tombent en 500.
      // NODE_OPTIONS ipv4first : localhost = 127.0.0.1 (sinon Node 20 écoute sur ::1).
      args: "start -- -H localhost -p 3003", // => next start (voir package.json)
      cwd: "/home/vcp/livrespdfgratuits-clean",
      instances: 1, // Postgres permet de passer en "max" (mode cluster) si besoin
      exec_mode: "fork",
      autorestart: true,
      max_memory_restart: "500M",
      env: {
        NODE_ENV: "production",
        PORT: 3003,
        NODE_OPTIONS: "--dns-result-order=ipv4first",
      },
    },
  ],
};
