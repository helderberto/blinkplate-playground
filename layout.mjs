export const page = ({ title, body, accent = '#0f766e', script = '' }) => `<!doctype html><html><head><meta charset="utf-8"><title>${title}</title>
<style>body{margin:0;font:16px/1.5 system-ui,sans-serif;color:#1c1f24}nav{display:flex;gap:24px;padding:20px 48px;border-bottom:1px solid #e5e7eb}nav b{margin-right:auto}
main{padding:48px}h1{font-size:44px;margin:0 0 12px}.btn{display:inline-block;background:${accent};color:#fff;padding:12px 22px;border-radius:8px;text-decoration:none}
.grid{display:grid;grid-template-columns:repeat(3,1fr);gap:20px;margin-top:32px}.card{border:1px solid #e5e7eb;border-radius:12px;padding:24px}.price{font-size:36px;font-weight:700}
@media(max-width:600px){.grid{grid-template-columns:1fr}main{padding:24px}nav{padding:16px 24px}}</style></head>
<body><nav><b>Northwind</b><a>Pricing</a><a>Docs</a><a>About</a></nav><main>${body}</main>${script}</body></html>`;
