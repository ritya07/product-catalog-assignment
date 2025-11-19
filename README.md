# Product Catalog (Animated Modern UI)

This project is built to match your Angular CLI workspace schema and versions.

## Setup
1. Unzip project and `cd` into it.
2. Install:
   ```
   npm install
   ```
3. Serve:
   ```
   npm start
   ```
   If your global CLI differs, run:
   ```
   npx @angular/cli@20.3.10 serve
   ```

## Tests
Open Cypress:
```
npm run cypress:open
```

## Notes
- This project uses the '@angular/build' builders as in your workspace.
- Tailwind is included; run the build to process styles. If Tailwind needs a build step in your setup add it (this is a minimal integration to keep npm install deterministic).
