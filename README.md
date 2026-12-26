# Trading Portal

Angular-Grundgerüst für das Trading Portal mit Standalone-Komponenten und
Angular-Routing.

## Voraussetzungen

- Node.js 20.19+ oder 22.12+
- npm

## Entwicklung

```bash
npm install
npm start
```

Die Anwendung ist anschließend unter `http://localhost:4200` erreichbar.

Für Registrierung und Wallet-Funktionen muss der Wallet-Dienst unter
`http://localhost:8080` laufen. Der Angular-Entwicklungsserver leitet
`/api/auth` und `/wallet` über `proxy.conf.json` an diesen Dienst weiter.
Wallets werden mit Benutzername und Passwort per HTTP Basic erstellt oder
anhand ihrer ID abgerufen. Das Backend stellt keine Wallet-Liste bereit.

Bei einer Bereitstellung außerhalb des Entwicklungsservers müssen diese beiden
Pfade über einen Reverse Proxy an den Wallet-Dienst weitergeleitet werden;
die mitgelieferte Nginx-Konfiguration stellt nur das Frontend bereit. Für den
produktiven Betrieb ist HTTPS erforderlich, da HTTP Basic Zugangsdaten bei
unverschlüsselter Übertragung offenlegt.

## Projektstruktur

```text
src/
  app/
    features/
      dashboard/
    app.config.ts
    app.routes.ts
    app.ts
  index.html
  main.ts
  styles.css
```

Produktionsbuild: `npm run build`

## Container-Image

Bei jedem Push auf `main` baut GitHub Actions das Docker-Image und veröffentlicht
es in der GitHub Container Registry als `ghcr.io/<owner>/<repository>:latest`
und mit einem unveränderlichen Commit-Tag (`sha-<commit>`). Zum Abruf des Images
muss das GitHub-Paket gegebenenfalls in den Paket-Einstellungen auf öffentlich
gestellt werden.

### Lokal mit Docker Compose starten

```bash
docker compose up -d --build
```

Die Anwendung ist auf dem Docker-Host unter `http://localhost:8080` erreichbar.
Von einem anderen Gerät aus kann stattdessen die IP-Adresse oder der Hostname
des Docker-Hosts verwendet werden, sofern Port 8080 erreichbar ist. Die Adresse
`0.0.0.0` bezeichnet alle Netzwerkinterfaces für die Bindung und ist keine
Browseradresse.

Das Image verwendet die `nginx.conf` des Projekts und lauscht im Container auf
Port 5000. Compose leitet Host-Port 8080 auf Container-Port 5000 weiter. Nach
Änderungen an der Konfiguration muss das Image neu gebaut und der Container
neu erstellt werden, wie im obigen Compose-Befehl.

Für einen direkten Start ohne Compose das Image neu bauen und den Port genauso
zuordnen:

```bash
docker build -t trading-portal:latest .
docker run --rm -p 8080:5000 trading-portal:latest
```
