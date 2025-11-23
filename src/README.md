# Savills Audit - Sistema de Auditoría de Centros Comerciales

<div align="center">

![Savills Audit](https://img.shields.io/badge/Savills-Audit-002A54?style=for-the-badge)
![React](https://img.shields.io/badge/React-18.3-61DAFB?style=for-the-badge&logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-5.5-3178C6?style=for-the-badge&logo=typescript)
![Tailwind](https://img.shields.io/badge/Tailwind-4.0-06B6D4?style=for-the-badge&logo=tailwindcss)

Sistema profesional para auditorías de centros comerciales con interfaz moderna, multiidioma y reportes detallados.

</div>

---

## 📋 Características Principales

### ✨ Funcionalidades Core

- 🏢 **Gestión de Centros Comerciales** - CRUD completo con fotos y datos del gerente
- 📝 **Cuestionarios Dinámicos** - Sistema de preguntas con bloques repetibles
- 📊 **Dashboard Interactivo** - Visualización de métricas y estadísticas
- 📄 **Generación de PDFs** - Reportes profesionales descargables
- 🌍 **Multiidioma** - Español e Inglés (ES/EN)
- 🌓 **Modo Día/Noche** - Tema claro y oscuro
- 💾 **Auto-guardado** - Progreso automático con opción de continuar
- 📱 **Responsive Design** - Optimizado para desktop y móvil

### 🎯 Sistema de Puntuación

Sistema de respuestas con 6 niveles:
- ➖ **N/A** (No Aplica) - Excluido del cálculo
- 🚨 **-1** (Defecto) - Problema grave
- ❌ **0** (No Cumple) - No cumple requisitos
- ⚠️ **0.5** (Parcial) - Cumplimiento parcial
- ✅ **1** (Cumple) - Cumple requisitos
- ⭐ **2** (Excelente) - Supera expectativas

**Fórmula de cálculo**:
```
Porcentaje = (Suma de puntos obtenidos / Puntos máximos posibles) × 100
```
*Excluye preguntas marcadas como "No Aplica"*

---

## 🚀 Inicio Rápido

### Prerequisitos

- Node.js 18+ y npm/yarn
- Cuenta en [Supabase](https://supabase.com) (opcional)

### Instalación

```bash
# Clonar el repositorio
git clone https://github.com/tu-usuario/savills-audit.git
cd savills-audit

# Instalar dependencias
npm install

# Configurar variables de entorno (opcional - para Supabase)
cp .env.example .env
# Editar .env con tus credenciales de Supabase

# Iniciar servidor de desarrollo
npm run dev
```

### Usuarios de Prueba

| Usuario | Contraseña | Rol |
|---------|-----------|-----|
| admin | admin123 | Administrador |
| auditor | audit123 | Auditor |
| demo | demo | Demo |

---

## 🏗️ Estructura del Proyecto

```
savills-audit/
├── components/          # Componentes React
│   ├── ui/             # Componentes UI reutilizables (shadcn)
│   ├── Login.tsx       # Pantalla de login
│   ├── MainMenu.tsx    # Menú principal
│   ├── Dashboard.tsx   # Panel de control
│   ├── AuditSetup.tsx  # Configuración de auditoría
│   ├── QuestionnaireScreen.tsx  # Cuestionario
│   ├── AuditSummary.tsx         # Resumen de auditoría
│   ├── AuditList.tsx   # Historial de auditorías
│   └── MallsList.tsx   # Gestión de centros
├── data/
│   └── questionnaire.ts         # Preguntas del cuestionario
├── lib/
│   ├── supabase.ts     # Cliente y funciones de Supabase
│   ├── translations.ts # Sistema de traducción
│   └── pdfGenerator.ts # Generador de PDFs
├── styles/
│   └── globals.css     # Estilos globales
├── .env.example        # Ejemplo de variables de entorno
└── README.md
```

---

## 🔧 Tecnologías

### Frontend
- **React 18.3** - Framework principal
- **TypeScript 5.5** - Type safety
- **Tailwind CSS 4.0** - Estilos
- **shadcn/ui** - Componentes UI
- **Lucide React** - Iconos
- **Recharts** - Gráficos

### Backend (Opcional)
- **Supabase** - Base de datos y almacenamiento
  - PostgreSQL Database
  - Storage para PDFs
  - Row Level Security (RLS)

### Utilidades
- **jsPDF** - Generación de PDFs
- **date-fns** - Manejo de fechas
- **React Hook Form** - Formularios

---

## 📦 Configuración de Supabase

Para usar Supabase (persistencia en la nube), sigue estos pasos:

### 1. Crear Tablas

Ejecuta el SQL en `SUPABASE_SETUP.md` para crear:
- `malls` - Centros comerciales
- `audits` - Auditorías
- `audit_pdfs` - PDFs generados

### 2. Configurar Storage

Crea un bucket `audit-documents` para almacenar PDFs.

### 3. Variables de Entorno

```env
VITE_SUPABASE_URL=https://tu-proyecto.supabase.co
VITE_SUPABASE_ANON_KEY=tu-clave-anon
```

### 4. Modo Híbrido

La aplicación funciona en modo híbrido:
- **Con Supabase**: Datos en la nube, sincronización multi-dispositivo
- **Sin Supabase**: localStorage local, funciona offline

Ver documentación completa en [SUPABASE_SETUP.md](./SUPABASE_SETUP.md)

---

## 🎨 Características de UI/UX

### Diseño Corporativo Savills
- 🎨 Paleta de colores oficial: `#002A54` (azul) y `#FFCC00` (amarillo)
- 📐 Interfaz moderna tipo app móvil
- 🎯 Iconografía extensiva con Lucide
- 🌈 Colores por categoría para mejor navegación

### Experiencia de Usuario
- ⌨️ Atajos de teclado
- 📍 Indicadores de progreso en tiempo real
- 🔄 Sincronización automática
- ⚡ Carga rápida y rendimiento optimizado
- ♿ Accesibilidad (ARIA labels, teclado)

---

## 📱 Funcionalidades Detalladas

### 1. Gestión de Centros Comerciales
- ➕ Crear centros con foto de portada
- ✏️ Editar información del centro
- 👔 Datos del gerente (nombre, contacto)
- 🗑️ Eliminar centros
- 🔍 Búsqueda y filtrado

### 2. Sistema de Auditorías
- 📋 Configuración inicial (centro, auditor, fecha)
- 📝 Cuestionario por categorías
- 🔁 Bloques repetibles (múltiples parkings, niveles, etc.)
- 📸 Adjuntar fotos por pregunta
- 💬 Observaciones opcionales
- 💾 Auto-guardado continuo
- ▶️ Continuar encuesta pausada

### 3. Modo Revisión Inteligente
Al finalizar:
- ✅ Detecta preguntas sin responder
- 🔍 Ofrece recorrer solo las pendientes
- ➡️ Navegación automática entre preguntas sin respuesta
- 📊 Contador de progreso en modo revisión

### 4. Dashboard
- 📊 Gráficos de tendencias
- 📈 Estadísticas generales
- 🏆 Rankings de centros
- 📅 Auditorías recientes

### 5. Historial
- 📜 Lista de auditorías completadas
- 🔎 Filtros por fecha, centro, score
- 👁️ Vista detallada de cada auditoría
- 📄 Descargar PDF del reporte

---

## 🌍 Sistema de Traducción

### Idiomas Soportados
- 🇪🇸 Español (ES)
- 🇬🇧 Inglés (EN)

### Cambiar Idioma
1. Login: Botón de idioma en preferencias
2. Sidebar: Opción en menú lateral
3. Configuración: Selector dedicado

### Agregar Nuevo Idioma

```typescript
// En lib/translations.ts
export const translations = {
  es: { /* ... */ },
  en: { /* ... */ },
  fr: { /* nuevo idioma */ }
};
```

---

## 📊 Generación de PDFs

El sistema genera PDFs profesionales con:
- 🏢 Logo de Savills
- 📋 Datos del centro y auditoría
- 📊 Score general por categoría
- 📝 Detalle de todas las respuestas
- 📸 Imágenes adjuntas
- 💬 Observaciones

### Personalización

Edita `lib/pdfGenerator.ts` para:
- Cambiar logo
- Ajustar colores corporativos
- Modificar layout
- Añadir secciones

---

## 🔐 Seguridad

### Autenticación
- 🔒 Sistema de login local
- 👤 Gestión de sesiones
- 🚪 Logout seguro

### Best Practices
- ✅ Validación de inputs
- 🛡️ Sanitización de datos
- 🔐 Variables de entorno para credenciales
- 🚫 No almacenar datos sensibles en localStorage

### Supabase RLS
Si usas Supabase:
- 🔒 Row Level Security habilitado
- 👥 Políticas de acceso por rol
- 🔑 Autenticación con JWT

---

## 🧪 Testing

```bash
# Ejecutar tests (cuando estén implementados)
npm test

# Build de producción
npm run build

# Preview del build
npm run preview
```

---

## 📈 Performance

### Optimizaciones Implementadas
- ⚡ Code splitting por rutas
- 🖼️ Lazy loading de imágenes
- 💾 Memoización de componentes pesados
- 🗜️ Compresión de assets
- 📦 Tree shaking automático

### Métricas Objetivo
- LCP (Largest Contentful Paint): < 2.5s
- FID (First Input Delay): < 100ms
- CLS (Cumulative Layout Shift): < 0.1

---

## 🚀 Deployment

### Vercel (Recomendado)

```bash
# Instalar Vercel CLI
npm i -g vercel

# Deploy
vercel
```

### Netlify

```bash
# Build
npm run build

# Deploy la carpeta /dist
```

### Variables de Entorno en Producción

Configura en tu plataforma:
```
VITE_SUPABASE_URL=tu-url
VITE_SUPABASE_ANON_KEY=tu-key
```

---

## 🤝 Contribuir

Las contribuciones son bienvenidas:

1. Fork el proyecto
2. Crea una rama (`git checkout -b feature/nueva-funcionalidad`)
3. Commit tus cambios (`git commit -m 'Añadir nueva funcionalidad'`)
4. Push a la rama (`git push origin feature/nueva-funcionalidad`)
5. Abre un Pull Request

---

## 📝 Changelog

### v1.0.0 (2024-11-06)
- ✅ Sistema completo de auditorías
- ✅ Gestión de centros comerciales
- ✅ Dashboard interactivo
- ✅ Generación de PDFs
- ✅ Multiidioma (ES/EN)
- ✅ Modo día/noche
- ✅ Auto-guardado y continuar encuesta
- ✅ Modo revisión de preguntas sin responder
- ✅ Integración con Supabase

---

## 📄 Licencia

Este proyecto es privado y propiedad de Savills.

---

## 👨‍💻 Autor

**Pedro Bermejo**
- Desarrollador Principal
- Email: pedrobermejot4@gmail.com

---

## 🆘 Soporte

Para soporte y consultas:
- 📧 Email: it@savills.com
- 📞 Teléfono: +34 91 XXX XXXX

---

## 🙏 Agradecimientos

- [shadcn/ui](https://ui.shadcn.com/) - Componentes UI
- [Lucide Icons](https://lucide.dev/) - Iconografía
- [Supabase](https://supabase.com/) - Backend as a Service
- [Tailwind CSS](https://tailwindcss.com/) - Framework CSS

---

<div align="center">

**Desarrollado con ❤️ para Savills**

[Documentación](./SUPABASE_SETUP.md) • [Reporte de Issues](https://github.com/tu-usuario/savills-audit/issues)

</div>
