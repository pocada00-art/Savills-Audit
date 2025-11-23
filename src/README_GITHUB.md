<div align="center">

# 🏢 Savills Audit

### Sistema Profesional de Auditoría de Centros Comerciales

[![React](https://img.shields.io/badge/React-18.3-61DAFB?style=for-the-badge&logo=react&logoColor=white)](https://reactjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.5-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-4.0-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![Supabase](https://img.shields.io/badge/Supabase-Ready-3ECF8E?style=for-the-badge&logo=supabase&logoColor=white)](https://supabase.com/)

[🚀 Demo en Vivo](#) • [📖 Documentación](./README.md) • [🐛 Reportar Bug](#) • [✨ Solicitar Feature](#)

![Savills Audit Screenshot](https://via.placeholder.com/800x400/002A54/FFCC00?text=Savills+Audit+Dashboard)

</div>

---

## ✨ Características Principales

<table>
<tr>
<td width="50%">

### 📊 **Gestión Completa**
- 🏢 CRUD de Centros Comerciales
- 📝 Cuestionarios Dinámicos
- 📈 Dashboard Interactivo
- 📄 Generación de PDFs

</td>
<td width="50%">

### 🌍 **Experiencia de Usuario**
- 🌐 Multiidioma (ES/EN)
- 🌓 Modo Día/Noche
- 💾 Auto-guardado
- 📱 Diseño Responsive

</td>
</tr>
</table>

---

## 🎯 ¿Qué hace especial a Savills Audit?

### 🔍 Modo Revisión Inteligente
Al finalizar un cuestionario, el sistema detecta automáticamente las preguntas sin responder y ofrece **navegación guiada** solo por las preguntas pendientes.

### 📊 Sistema de Puntuación Avanzado
```
Fórmula: (Puntos obtenidos / Puntos máximos) × 100
- Excluye automáticamente preguntas "No Aplica"
- 6 niveles de respuesta (N/A, -1, 0, 0.5, 1, 2)
- Cálculo en tiempo real
```

### 🎨 Diseño Corporativo Savills
- Colores oficiales: `#002A54` (azul) y `#FFCC00` (amarillo)
- Interfaz moderna tipo app móvil
- Barras de progreso siempre visibles (sticky)

---

## 🚀 Inicio Rápido

```bash
# 1. Clonar el repositorio
git clone https://github.com/tu-usuario/savills-audit.git

# 2. Instalar dependencias
cd savills-audit
npm install

# 3. Iniciar servidor de desarrollo
npm run dev

# 4. Abrir en el navegador
# http://localhost:5173
```

### 👤 Usuarios de Prueba

| Usuario | Contraseña | Rol |
|---------|-----------|-----|
| `admin` | `admin123` | Administrador |
| `auditor` | `audit123` | Auditor |
| `demo` | `demo` | Demo |

---

## 📦 Stack Tecnológico

<div align="center">

| Frontend | Backend | Utilidades |
|----------|---------|------------|
| React 18.3 | Supabase | jsPDF |
| TypeScript 5.5 | PostgreSQL | date-fns |
| Tailwind CSS 4.0 | Storage | React Hook Form |
| shadcn/ui | Auth | Recharts |
| Lucide Icons | RLS | - |

</div>

---

## 🏗️ Arquitectura

```
savills-audit/
├── 📁 components/
│   ├── 📁 ui/              # 17 componentes shadcn
│   ├── Login.tsx           # Autenticación
│   ├── MainMenu.tsx        # Menú principal
│   ├── Dashboard.tsx       # Panel de control
│   ├── AuditSetup.tsx      # Configurar auditoría
│   ├── QuestionnaireScreen.tsx  # Cuestionario ⭐
│   ├── AuditSummary.tsx    # Resumen y PDF
│   ├── AuditList.tsx       # Historial
│   └── MallsList.tsx       # Gestión de centros
├── 📁 lib/
│   ├── supabase.ts         # Cliente Supabase
│   ├── translations.ts     # i18n (ES/EN)
│   └── pdfGenerator.ts     # Generador PDF
├── 📁 data/
│   └── questionnaire.ts    # Preguntas
└── App.tsx                 # App principal
```

---

## 🎨 Capturas de Pantalla

<details>
<summary>🔐 <b>Login</b></summary>

![Login](https://via.placeholder.com/600x400/002A54/FFCC00?text=Login+Screen)
- Selector de idioma
- Modo día/noche
- Ayuda para nuevos usuarios
</details>

<details>
<summary>🏠 <b>Menú Principal</b></summary>

![Main Menu](https://via.placeholder.com/600x400/002A54/FFCC00?text=Main+Menu)
- 6 opciones principales
- Botón "Continuar Encuesta"
- Cards interactivas
</details>

<details>
<summary>📝 <b>Cuestionario</b></summary>

![Questionnaire](https://via.placeholder.com/600x400/002A54/FFCC00?text=Questionnaire)
- Barras de progreso sticky
- 6 niveles de respuesta
- Adjuntar fotos
- Observaciones opcionales
</details>

<details>
<summary>📊 <b>Dashboard</b></summary>

![Dashboard](https://via.placeholder.com/600x400/002A54/FFCC00?text=Dashboard)
- Estadísticas en tiempo real
- Gráficos interactivos
- Rankings de centros
</details>

---

## 🔧 Configuración con Supabase

### 1️⃣ Crear Proyecto

```bash
# 1. Crear proyecto en supabase.com
# 2. Ejecutar SQL del schema (ver SUPABASE_SETUP.md)
# 3. Crear bucket 'audit-documents'
```

### 2️⃣ Variables de Entorno

```bash
# Copiar template
cp .env.example .env

# Editar .env
VITE_SUPABASE_URL=https://xxxxx.supabase.co
VITE_SUPABASE_ANON_KEY=eyJhbGciOi...
```

### 3️⃣ Deploy

```bash
# Build
npm run build

# Deploy a Vercel/Netlify
vercel deploy
# o
netlify deploy
```

📖 **Guía completa:** [SUPABASE_SETUP.md](./SUPABASE_SETUP.md)

---

## 📚 Documentación

| Documento | Descripción |
|-----------|-------------|
| [README.md](./README.md) | Documentación principal completa |
| [SUPABASE_SETUP.md](./SUPABASE_SETUP.md) | Guía de configuración de Supabase |
| [GUIA_RAPIDA_DEPLOY.md](./GUIA_RAPIDA_DEPLOY.md) | Deploy rápido a producción |
| [CAMBIOS_FINALES.md](./CAMBIOS_FINALES.md) | Changelog detallado |
| [RESUMEN_FINAL_COMPLETO.md](./RESUMEN_FINAL_COMPLETO.md) | Resumen exhaustivo del proyecto |

---

## 🌟 Funcionalidades Destacadas

### ⭐ Modo Revisión Automático
```typescript
// Detecta preguntas sin responder
const unanswered = questionnaire.filter(q => !responses[q.id]);

// Navega automáticamente solo por las pendientes
unanswered.forEach(q => navigateToQuestion(q.id));
```

### ⭐ Barras de Progreso Sticky
```tsx
<div className="sticky top-0 z-20">
  <Progress value={categoryProgress} />
  <Progress value={totalProgress} />
</div>
```

### ⭐ Bloques Repetibles
```typescript
// Parkings, Aseos, Niveles, etc.
repeatableBlocks = {
  parking: 3,  // 3 parkings
  aseos: 2,    // 2 áreas de aseos
  Nivel: 4     // 4 niveles
}
```

### ⭐ Auto-guardado Inteligente
```typescript
useEffect(() => {
  localStorage.setItem('audit-progress', JSON.stringify({
    responses,
    currentQuestionIndex,
    timestamp: new Date().toISOString()
  }));
}, [responses]);
```

---

## 🤝 Contribuir

¡Las contribuciones son bienvenidas! Por favor:

1. Fork el proyecto
2. Crea tu rama (`git checkout -b feature/AmazingFeature`)
3. Commit tus cambios (`git commit -m 'Add AmazingFeature'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abre un Pull Request

### 📋 Guidelines

- Usa TypeScript
- Sigue la estructura de carpetas existente
- Añade comentarios descriptivos
- Actualiza la documentación
- Testea antes de hacer PR

---

## 🐛 Reportar Bugs

¿Encontraste un bug? [Abre un issue](#) con:

- 📝 Descripción clara del problema
- 🔄 Pasos para reproducir
- 🖼️ Screenshots (si aplica)
- 💻 Entorno (browser, OS, versión)

---

## 📈 Roadmap

### ✅ Versión 1.0 (Actual)
- [x] Sistema completo de auditorías
- [x] Gestión de centros
- [x] Dashboard interactivo
- [x] Generación de PDFs
- [x] Multiidioma (ES/EN)
- [x] Integración Supabase

### 🔜 Versión 1.1 (Próxima)
- [ ] Autenticación avanzada (Supabase Auth)
- [ ] Sistema de roles y permisos
- [ ] Notificaciones push
- [ ] Exportación a Excel
- [ ] Dashboard avanzado con KPIs

### 🚀 Versión 2.0 (Futuro)
- [ ] App móvil (React Native)
- [ ] Modo offline completo
- [ ] Integración con ERP
- [ ] BI y Analytics avanzado
- [ ] API pública

---

## 📊 Estadísticas del Proyecto

```
📁 Archivos:        40+
📝 Líneas de código: ~8,000
🎨 Componentes:      25+
🌍 Traducciones:    200+ strings
⏱️ Tiempo desarrollo: 4 semanas
✅ Cobertura tests:  (próximamente)
```

---

## 📄 Licencia

Este proyecto es privado y propiedad de **Savills**.

---

## 👨‍💻 Autor

**Pedro Bermejo**
- 📧 Email: pedrobermejot4@gmail.com
- 💼 LinkedIn: [linkedin.com/in/pedrobermejo](#)
- 🐙 GitHub: [@pedrobermejo](#)

---

## 🙏 Agradecimientos

Este proyecto fue posible gracias a:

- [shadcn/ui](https://ui.shadcn.com/) - Componentes UI de alta calidad
- [Supabase](https://supabase.com/) - Backend as a Service
- [Tailwind CSS](https://tailwindcss.com/) - Framework CSS
- [Lucide](https://lucide.dev/) - Iconos hermosos
- [Vercel](https://vercel.com/) - Hosting y deployment

---

## 📞 Soporte

¿Necesitas ayuda?

- 📖 [Documentación completa](./README.md)
- 🔧 [Guía de Setup Supabase](./SUPABASE_SETUP.md)
- 🚀 [Guía de Deploy](./GUIA_RAPIDA_DEPLOY.md)
- 📧 Email: it@savills.com
- 📞 Teléfono: +34 91 XXX XXXX

---

## ⭐ ¿Te gusta el proyecto?

Si este proyecto te resultó útil:
- ⭐ Dale una estrella al repositorio
- 🔀 Fork para tus propios proyectos
- 🐛 Reporta bugs
- ✨ Sugiere mejoras

---

<div align="center">

### 💡 Desarrollado con ❤️ para Savills

**Versión 1.0.0** • Última actualización: Noviembre 2024

[⬆ Volver arriba](#-savills-audit)

---

[![Made with Love](https://img.shields.io/badge/Made%20with-❤️-red?style=for-the-badge)](https://savills.com)
[![React](https://img.shields.io/badge/Powered%20by-React-61DAFB?style=for-the-badge&logo=react)](https://reactjs.org/)
[![TypeScript](https://img.shields.io/badge/Built%20with-TypeScript-3178C6?style=for-the-badge&logo=typescript)](https://www.typescriptlang.org/)

</div>
