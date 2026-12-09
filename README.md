# Desplegar la web de Lumipiel

La carpeta `web/` es un sitio estático: no necesita servidor, base de datos ni compilación.
Abre `index.html` en el navegador para verlo en tu computador.

## Opción rápida (Netlify Drop, gratis)
1. Entra a https://app.netlify.com/drop e inicia sesión.
2. Arrastra la carpeta `web` completa a la página.
3. Netlify te da una URL pública (algo como `lumipiel.netlify.app`). Puedes cambiar el nombre en *Site configuration → Change site name*.

## Conectar tu dominio
1. Compra o usa tu dominio (por ejemplo, `lumipiel.co`).
2. En Netlify: *Domain management → Add a domain* y escribe tu dominio.
3. En tu proveedor de dominio crea los registros DNS que Netlify te indique (un registro `A` o `ALIAS` para el dominio raíz y un `CNAME` para `www`).
4. Espera la propagación (de minutos a 48 horas). Netlify activa el certificado HTTPS automáticamente.

Funciona igual en GitHub Pages, Cloudflare Pages o Vercel: se sube la carpeta `web` tal como está.
