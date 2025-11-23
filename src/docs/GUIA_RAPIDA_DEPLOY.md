# 🚀 GUÍA RÁPIDA DE DEPLOY - SAVILLS AUDIT

## ⚡ Inicio Rápido (Sin Supabase)

### 1. Clonar e Instalar

```bash
# Clonar repositorio
git clone https://github.com/tu-usuario/savills-audit.git
cd savills-audit

# Instalar dependencias
npm install

# Iniciar servidor de desarrollo
npm run dev
```

La aplicación estará en: `http://localhost:5173`

**Usuarios de prueba:**
- admin / admin123
- auditor / audit123
- demo / demo

---

## 🌐 Deploy a Vercel (Recomendado)

### Opción A: Desde la terminal

```bash
# Instalar Vercel CLI
npm i -g vercel

# Deploy
vercel

# Seguir las instrucciones:
# - Set up and deploy? Y
# - Which scope? (tu cuenta)
# - Link to existing project? N
# - Project name? savills-audit
# - Directory? ./
# - Override settings? N

# Deploy a producción
vercel --prod
```

### Opción B: Desde GitHub

1. Sube el código a GitHub:
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git remote add origin https://github.com/tu-usuario/savills-audit.git
   git push -u origin main
   ```

2. Ve a [vercel.com](https://vercel.com)
3. Click "New Project"
4. Importa tu repositorio de GitHub
5. Click "Deploy"

¡Listo! Tu app estará en: `https://savills-audit.vercel.app`

---

## 🔧 Deploy a Netlify

### Opción A: Drag & Drop

```bash
# Build del proyecto
npm run build

# La carpeta /dist contiene los archivos
```

1. Ve a [netlify.com](https://netlify.com)
2. Arrastra la carpeta `/dist` a "Deploy manually"

### Opción B: Desde GitHub

1. Sube el código a GitHub
2. Ve a Netlify
3. "New site from Git"
4. Conecta GitHub
5. Selecciona el repositorio
6. Build settings:
   - **Build command:** `npm run build`
   - **Publish directory:** `dist`
7. Click "Deploy site"

---

## 🗄️ Deploy con Supabase

### 1. Crear Proyecto en Supabase

1. Ve a [supabase.com](https://supabase.com)
2. "New Project"
3. Configura:
   - **Name:** savills-audit
   - **Database Password:** (genera una segura)
   - **Region:** Selecciona la más cercana
4. Click "Create new project"
5. Espera ~2 minutos

### 2. Crear las Tablas

1. En Supabase, ve a **SQL Editor**
2. Click "New query"
3. Copia TODO el SQL de `SUPABASE_SETUP.md` (sección "Crear las tablas")
4. Click "Run"

### 3. Crear Storage Bucket

1. Ve a **Storage**
2. "Create a new bucket"
3. **Name:** `audit-documents`
4. **Public:** Yes (si quieres PDFs accesibles)
5. Click "Create bucket"

### 4. Configurar Variables de Entorno

1. En Supabase, ve a **Project Settings** → **API**
2. Copia:
   - **Project URL** → `VITE_SUPABASE_URL`
   - **anon public key** → `VITE_SUPABASE_ANON_KEY`

#### Para desarrollo local:

```bash
# Crear archivo .env
cp .env.example .env

# Editar .env y pegar tus credenciales
VITE_SUPABASE_URL=https://xxxxx.supabase.co
VITE_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

#### Para Vercel:

1. En Vercel, ve a tu proyecto
2. "Settings" → "Environment Variables"
3. Añade:
   - `VITE_SUPABASE_URL` = tu URL
   - `VITE_SUPABASE_ANON_KEY` = tu key
4. Redeploy:
   ```bash
   vercel --prod
   ```

#### Para Netlify:

1. En Netlify, ve a tu sitio
2. "Site settings" → "Environment variables"
3. Añade las mismas variables
4. Click "Trigger deploy"

### 5. Migrar Datos (Opcional)

Si ya tienes datos en localStorage, copia este código en la consola del navegador:

```javascript
// En la aplicación corriendo, abre DevTools (F12)
// Ejecuta esto en la consola:

async function migrateMalls() {
  const { createMall } = await import('./lib/supabase');
  const malls = JSON.parse(localStorage.getItem('savills-malls') || '[]');
  
  for (const mall of malls) {
    await createMall({
      name: mall.name,
      address: mall.address,
      phone: mall.phone,
      email: mall.email,
      manager_name: mall.managerName,
      manager_contact: mall.managerContact,
      cover_image: mall.coverImage
    });
  }
  console.log('✅ Centros migrados a Supabase');
}

migrateMalls();
```

---

## 🧪 Verificar el Deploy

### Checklist

- [ ] La aplicación carga correctamente
- [ ] Login funciona (usa: admin / admin123)
- [ ] Cambio de idioma funciona (ES/EN)
- [ ] Cambio de tema funciona (día/noche)
- [ ] Puedes crear un centro comercial
- [ ] Puedes iniciar una auditoría
- [ ] El cuestionario funciona
- [ ] Se guardan las respuestas
- [ ] Las barras de progreso están sticky
- [ ] El botón Home funciona
- [ ] El modo revisión funciona
- [ ] Puedes finalizar la auditoría
- [ ] El resumen se muestra
- [ ] (Si Supabase) Los datos se guardan en la nube

---

## 🔍 Troubleshooting

### Error: "Module not found"
```bash
# Reinstalar dependencias
rm -rf node_modules package-lock.json
npm install
```

### Error: Build falla
```bash
# Limpiar cache y rebuild
npm run clean
npm run build
```

### Error: Variables de entorno no funcionan
- **Vercel/Netlify:** Asegúrate de usar `VITE_` como prefijo
- Verifica que las variables estén en Settings → Environment Variables
- Redeploy después de añadir variables

### Error: Supabase "Invalid API key"
- Verifica que `.env` tenga las credenciales correctas
- Asegúrate de reiniciar el servidor después de cambiar `.env`
- Verifica que las variables tengan el prefijo `VITE_`

### Error: "relation 'malls' does not exist"
- Ve a Supabase SQL Editor
- Ejecuta el SQL de `SUPABASE_SETUP.md`
- Verifica que las tablas se crearon en el esquema `public`

---

## 📊 Monitoreo Post-Deploy

### Vercel
- Dashboard → Analytics
- Ver:
  - Requests
  - Performance
  - Errors
  - Bandwidth

### Netlify
- Site overview → Analytics
- Ver:
  - Pageviews
  - Unique visitors
  - Bandwidth

### Supabase
- Dashboard → Reports
- Ver:
  - API requests
  - Database size
  - Storage used
  - Active connections

---

## 🔒 Seguridad Post-Deploy

### 1. Cambiar Usuarios de Prueba (Producción)

En `App.tsx`, edita:

```typescript
const USERS = [
  { username: "admin", password: "admin123" }, // ⚠️ CAMBIAR
  { username: "auditor", password: "audit123" }, // ⚠️ CAMBIAR
  { username: "demo", password: "demo" }, // ⚠️ ELIMINAR
];
```

Por usuarios reales con contraseñas seguras.

### 2. Habilitar Autenticación Supabase (Opcional)

Ver `SUPABASE_SETUP.md` sección "Seguridad"

### 3. HTTPS

- Vercel/Netlify: Automático ✅
- Custom domain: Configura SSL

### 4. Backup

Configurar backup automático en Supabase:
- Dashboard → Settings → Backups
- Habilitar "Point in Time Recovery"

---

## 📈 Optimizaciones Opcionales

### 1. Custom Domain

#### Vercel:
1. Settings → Domains
2. Add domain → `audit.tusitio.com`
3. Configurar DNS según instrucciones

#### Netlify:
1. Domain management → Add custom domain
2. Seguir instrucciones DNS

### 2. CDN y Caching

Ya incluido en Vercel/Netlify ✅

### 3. Analytics

#### Google Analytics
```html
<!-- En index.html -->
<script async src="https://www.googletagmanager.com/gtag/js?id=G-XXXXXXXXXX"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'G-XXXXXXXXXX');
</script>
```

#### Vercel Analytics
```bash
npm i @vercel/analytics
```

```tsx
// En App.tsx
import { Analytics } from '@vercel/analytics/react';

export default function App() {
  return (
    <>
      <YourApp />
      <Analytics />
    </>
  );
}
```

---

## 🎯 Siguientes Pasos

### Inmediato
1. ✅ Deploy básico funcionando
2. ✅ Usuarios de prueba funcionan
3. ✅ Configuración de Supabase (si aplica)

### Corto Plazo (1-2 semanas)
1. [ ] Cambiar usuarios de prueba por reales
2. [ ] Configurar dominio custom
3. [ ] Setup de backups
4. [ ] Training de usuarios

### Mediano Plazo (1-3 meses)
1. [ ] Implementar autenticación avanzada
2. [ ] Sistema de roles y permisos
3. [ ] Dashboard con métricas reales
4. [ ] Exportación a Excel

---

## 📞 Soporte

### Documentación
- [README.md](./README.md) - Documentación principal
- [SUPABASE_SETUP.md](./SUPABASE_SETUP.md) - Guía de Supabase
- [CAMBIOS_FINALES.md](./CAMBIOS_FINALES.md) - Changelog detallado

### Contacto
- **Developer:** Pedro Bermejo
- **Email:** pedrobermejot4@gmail.com
- **Soporte Savills:** it@savills.com

### Recursos
- [Vercel Docs](https://vercel.com/docs)
- [Netlify Docs](https://docs.netlify.com)
- [Supabase Docs](https://supabase.com/docs)
- [React Docs](https://react.dev)

---

## ✅ Checklist de Deploy Completo

### Pre-Deploy
- [ ] Código en GitHub
- [ ] Dependencies instaladas
- [ ] Build funciona localmente
- [ ] .env.example existe
- [ ] .gitignore configurado

### Deploy
- [ ] Plataforma elegida (Vercel/Netlify)
- [ ] Proyecto deployado
- [ ] Build exitoso
- [ ] URL funcional

### Post-Deploy
- [ ] Login funciona
- [ ] Todas las pantallas accesibles
- [ ] Datos se guardan
- [ ] Performance aceptable
- [ ] Sin errores en consola

### Supabase (Opcional)
- [ ] Proyecto creado
- [ ] Tablas creadas
- [ ] Storage configurado
- [ ] Variables de entorno en deploy
- [ ] Datos migrando correctamente

### Producción
- [ ] Usuarios de prueba cambiados
- [ ] Custom domain (opcional)
- [ ] Analytics configurado (opcional)
- [ ] Backups habilitados
- [ ] Monitoreo activo

---

<div align="center">

# 🎉 ¡DEPLOY EXITOSO!

Tu aplicación **Savills Audit** está lista para usar.

**¿Problemas?** Consulta [SUPABASE_SETUP.md](./SUPABASE_SETUP.md) o contacta al soporte.

---

**Desarrollado con ❤️ para Savills**

</div>
