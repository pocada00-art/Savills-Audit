# Pasos Finales para Completar la Implementación

## PASO 1: Renombrar Archivo (CRÍTICO)

Actualmente existe `/components/QuestionnaireScreenNew.tsx` que debe renombrarse a `/components/QuestionnaireScreen.tsx`.

**Opción A - Desde terminal:**
```bash
cd components
mv QuestionnaireScreenNew.tsx QuestionnaireScreen.tsx
```

**Opción B - Desde VS Code:**
1. Click derecho en `QuestionnaireScreenNew.tsx`
2. Seleccionar "Rename"
3. Cambiar nombre a `QuestionnaireScreen.tsx`

## PASO 2: Instalar Dependencias Faltantes

```bash
npm install @supabase/supabase-js jspdf jspdf-autotable
```

## PASO 3: Verificar que App.tsx está Actualizado

El archivo `/App.tsx` ya está actualizado para usar el nuevo QuestionnaireScreen con el parámetro `onBackToMenu`.

Si hay errores de import, verificar que la línea sea:
```typescript
import { QuestionnaireScreen } from "./components/QuestionnaireScreen";
```

## PASO 4: Crear Archivo .env

Crear un archivo `.env` en la raíz del proyecto:

```
VITE_SUPABASE_URL=https://tu-proyecto.supabase.co
VITE_SUPABASE_ANON_KEY=tu-clave-anonima-aqui
```

## PASO 5: Configurar Supabase (Producción)

1. Ir a [https://supabase.com](https://supabase.com)
2. Crear un nuevo proyecto
3. En el SQL Editor, ejecutar el script de `/IMPLEMENTATION_STATUS.md` (Paso 5)
4. Copiar URL y Anon Key al archivo `.env`

## PASO 6: Probar la Aplicación

```bash
npm run dev
```

### Verificaciones:

#### Login
- [ ] Puedes hacer login con usuario/contraseña
- [ ] El idioma cambia correctamente
- [ ] El modo día/noche funciona

#### Menú Principal
- [ ] Se muestran las 3 opciones principales
- [ ] El menú hamburguesa aparece arriba a la izquierda
- [ ] El logo de Savills aparece arriba a la derecha

#### Nueva Auditoría - Configuración
- [ ] Puedes seleccionar un centro comercial
- [ ] Puedes introducir nombres de auditores
- [ ] Puedes seleccionar fecha y hora
- [ ] El botón "Comenzar Cuestionario" funciona

#### Cuestionario
- [ ] Aparece pregunta inicial de categoría "¿Quieres responder a...?"
- [ ] Los 6 botones de respuesta funcionan correctamente
- [ ] El campo de observaciones aparece
- [ ] Puedes adjuntar imágenes (cámara/galería)
- [ ] El menú hamburguesa está visible arriba a la izquierda
- [ ] Puedes seleccionar otra categoría desde el menú
- [ ] Puedes volver al menú principal
- [ ] El auto-guardado funciona
- [ ] Al finalizar un bloque repetible pregunta si hay más instancias
- [ ] Al finalizar todo el cuestionario, detecta preguntas sin responder

#### Resumen
- [ ] Se muestra la puntuación calculada
- [ ] Se muestran los problemas críticos (si los hay)
- [ ] El botón "Descargar PDF" genera y descarga el PDF

#### Centros Comerciales
- [ ] Lista de centros se muestra correctamente
- [ ] Puedes añadir un nuevo centro
- [ ] Puedes editar un centro
- [ ] Puedes eliminar un centro (con confirmación)

#### Traducción
- [ ] Cambiando el idioma a EN, TODA la interfaz cambia
- [ ] Login en inglés
- [ ] Cuestionario en inglés
- [ ] Resumen en inglés
- [ ] Todas las pantallas en inglés

## PASO 7: Correcciones Comunes

### Error: Cannot find module '../lib/translations'

Verificar que existe el archivo `/lib/translations.ts`.
Si no existe, el contenido está en `/IMPLEMENTATION_STATUS.md`.

### Error: Cannot find module 'jspdf'

```bash
npm install jspdf jspdf-autotable
npm install --save-dev @types/jspdf-autotable
```

### Error: Supabase connection failed

Verificar:
1. Archivo `.env` existe y tiene las credenciales correctas
2. El proyecto de Supabase está activo
3. Las tablas fueron creadas correctamente

### Los PDFs no se descargan

Verificar:
1. `jspdf` y `jspdf-autotable` están instalados
2. El componente AuditSummary está actualizado con la función de PDF

## PASO 8: Actualizar Componentes Faltantes

### Login Component

Cambiar textos hardcodeados por traducciones:

```typescript
// Importar
import { t } from '../lib/translations';

// Cambiar
<Label htmlFor="username">Usuario</Label>
// Por
<Label htmlFor="username">{t(language, 'login.username')}</Label>
```

Aplicar lo mismo en todos los componentes.

### MainMenu Component

Cambiar:
```typescript
<h3>Nueva Auditoría</h3>
// Por
<h3>{t(language, 'mainMenu.newAuditTitle')}</h3>
```

### AuditSummary Component

Añadir generación de PDF:

```typescript
import { generateAuditPDF, downloadPDF } from '../lib/pdfGenerator';

const handleDownloadPDF = async () => {
  try {
    const pdfBlob = await generateAuditPDF(auditData, responses, score, language);
    const fileName = `audit_${auditData.mall}_${auditData.date}.pdf`;
    downloadPDF(pdfBlob, fileName);
    alert(t(language, 'summary.pdfGenerated'));
  } catch (error) {
    console.error('Error:', error);
  }
};
```

### MallsList Component

Añadir funcionalidad de eliminar (ver `/IMPLEMENTATION_STATUS.md` Paso 6).

## PASO 9: Testing Completo

Ejecutar test manual completo:

1. **Flujo completo de auditoría:**
   - Login → Nueva Auditoría → Configurar → Cuestionario → Finalizar → PDF

2. **Cambio de idioma:**
   - Probar en ES
   - Cambiar a EN
   - Verificar que TODO cambia

3. **Bloques repetibles:**
   - Ir a categoría "Parking"
   - Responder todas las preguntas del parking
   - Debe preguntar "¿Existe alguna unidad adicional de parking?"
   - Responder SÍ
   - Debe volver al inicio del bloque de parking
   - Responder de nuevo
   - Responder NO
   - Debe continuar a la siguiente categoría

4. **Navegación:**
   - Desde el cuestionario, abrir menú hamburguesa
   - Seleccionar otra categoría
   - Verificar que salta correctamente
   - Volver al menú principal
   - Verificar que se guarda el progreso

5. **Preguntas sin responder:**
   - Dejar algunas preguntas sin responder
   - Intentar finalizar
   - Debe mostrar diálogo advirtiendo
   - Poder volver atrás o continuar

## PASO 10: Despliegue a Producción

### Opción 1: Vercel (Recomendado)

```bash
# Instalar Vercel CLI
npm install -g vercel

# Desplegar
vercel

# Configurar variables de entorno en Vercel dashboard
# VITE_SUPABASE_URL
# VITE_SUPABASE_ANON_KEY
```

### Opción 2: Netlify

```bash
npm run build
netlify deploy --prod --dir=dist
```

### Opción 3: Servidor Propio

```bash
npm run build
# Subir carpeta dist/ a tu servidor
```

## PASO 11: Configuración Final de Producción

1. **Dominio personalizado:**
   - audit.savills.com
   - Configurar DNS

2. **HTTPS:**
   - Vercel/Netlify lo hacen automáticamente
   - Para servidor propio, configurar Let's Encrypt

3. **Monitoreo:**
   - Vercel Analytics (gratis)
   - Google Analytics
   - Sentry para errores

4. **Backups:**
   - Supabase hace backups automáticos
   - Configurar backups diarios en producción

## Checklist Final

Antes de dar por terminado:

- [ ] Todas las dependencias instaladas
- [ ] Archivo renombrado correctamente
- [ ] Supabase configurado
- [ ] Variables de entorno configuradas
- [ ] Todos los componentes usan traducciones
- [ ] PDF se genera correctamente
- [ ] Eliminación de centros funciona
- [ ] Bloques repetibles funcionan
- [ ] Navegación entre categorías funciona
- [ ] Auto-guardado funciona
- [ ] Menú hamburguesa siempre visible
- [ ] Aplicación desplegada en producción
- [ ] Dominio configurado
- [ ] HTTPS habilitado

## Soporte

Si encuentras problemas:

1. Revisar `/DEBUG.md`
2. Revisar `/IMPLEMENTATION_STATUS.md`
3. Revisar console del navegador (F12)
4. Revisar logs de Supabase
5. Verificar que todas las dependencias están instaladas

## Recursos Adicionales

- [Documentación Supabase](https://supabase.com/docs)
- [Documentación jsPDF](https://github.com/parallax/jsPDF)
- [Documentación React](https://react.dev)
- [Documentación Tailwind CSS](https://tailwindcss.com)

## Notas Importantes

- El sistema de autenticación actual es simple (hardcoded users). En producción, usar Supabase Auth.
- Los PDFs se generan en el cliente. Para volúmenes altos, considerar generación en servidor.
- El auto-guardado usa localStorage. Con Supabase, se puede sincronizar en la nube.
- Las imágenes se guardan como base64. Para producción, subir a Supabase Storage.

---

**¡La aplicación está lista para producción una vez completados estos pasos!**
