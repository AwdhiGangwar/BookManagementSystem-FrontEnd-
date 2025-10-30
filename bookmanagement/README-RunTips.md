If you see blank page or CSS not applied:
- Ensure `index.css` is imported in `src/main.jsx`.
- Ensure Tailwind classes are present in files matched by `tailwind.config.cjs` content paths.
- If changes don't show, stop/restart the dev server.

To build for production:

```powershell
npm run build
npm run preview
```
