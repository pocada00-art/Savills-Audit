# DEBUG - Savills Audit

## Verificación del Login

### Paso 1: Verificar que la aplicación carga
1. Abre el navegador en http://localhost:5173
2. Deberías ver la pantalla de login con:
   - Logo de Savills
   - Título "Savills Audit"
   - Campos de usuario y contraseña
   - Selector de idioma
   - Botón de modo día/noche
   - Panel con usuarios de prueba

### Paso 2: Abrir la consola del navegador
1. Presiona F12 (o Cmd+Option+I en Mac)
2. Ve a la pestaña "Console"
3. No deberías ver errores en rojo

### Paso 3: Intentar login
1. Usuario: `admin`
2. Contraseña: `admin123`
3. Click en "Acceder"
4. En la consola deberías ver:
   ```
   Attempting login with: admin
   Valid user found: {username: "admin", password: "admin123"}
   Login successful
   ```

### Paso 4: Verificar redirección
Después del login exitoso deberías ver:
- Pantalla del menú principal
- Tres tarjetas grandes:
  - Nueva Auditoría (verde)
  - Informes y Comparativas (azul)
  - Configuración (gris)
- Menú hamburguesa en la parte superior izquierda
- Logo de Savills en la parte superior derecha

## Problemas Comunes

### Problema: La pantalla se queda en blanco después del login

**Solución:**
1. Abre la consola (F12)
2. Busca errores en rojo
3. Si ves errores relacionados con `figma:asset`, es un problema con la importación del logo
4. Verifica que el archivo del logo esté correctamente importado

**Solución temporal:**
Si el logo no carga, puedes comentar las líneas de importación y usar un placeholder:

```typescript
// import savillsLogo from 'figma:asset/...';
const savillsLogo = 'data:image/svg+xml,...'; // placeholder
```

### Problema: "Usuario o contraseña incorrectos"

**Causas posibles:**
1. Escribiste mal el usuario o la contraseña
2. Hay espacios al inicio o final
3. Usaste mayúsculas donde no las hay

**Solución:**
- Copia y pega exactamente: `admin` y `admin123`
- Verifica que no haya espacios
- Los usuarios válidos son:
  - admin / admin123
  - auditor / audit123
  - demo / demo

### Problema: El botón "Acceder" no hace nada

**Diagnóstico:**
1. Abre la consola (F12)
2. Click en "Acceder"
3. ¿Ves los mensajes "Attempting login with:"?

**Si NO ves mensajes:**
- El evento submit no se está ejecutando
- Verifica que los campos tengan valores
- Intenta recargar la página (Ctrl+R)

**Si VES los mensajes pero dice "Login failed":**
- Las credenciales son incorrectas
- Verifica que estés usando exactamente: admin / admin123

### Problema: Errores en la consola sobre "ResponseData"

**Solución:**
Esto ya está corregido en la última versión. Si aún lo ves:
1. Asegúrate de tener la última versión del código
2. Verifica que todos los archivos se hayan guardado
3. Recarga la página con Ctrl+Shift+R (hard reload)

## Verificación de Funcionalidades

### ✅ Login
- [ ] La pantalla de login carga correctamente
- [ ] Puedo cambiar el idioma (Español/English)
- [ ] Puedo cambiar entre modo día/noche
- [ ] Veo los usuarios de prueba listados
- [ ] El login con credenciales correctas funciona
- [ ] El login con credenciales incorrectas muestra error

### ✅ Menú Principal
- [ ] Veo tres tarjetas de opciones
- [ ] Puedo abrir el menú lateral (hamburguesa)
- [ ] El logo de Savills aparece en la esquina superior derecha

### ✅ Nueva Auditoría
- [ ] Puedo acceder a "Nueva Auditoría"
- [ ] Veo el formulario de configuración
- [ ] Puedo seleccionar un centro comercial
- [ ] Puedo introducir nombres de auditores
- [ ] Puedo seleccionar fecha y hora
- [ ] El botón "Comenzar Cuestionario" funciona

### ✅ Cuestionario
- [ ] Veo la primera pregunta del cuestionario
- [ ] La franja superior tiene el color de la categoría
- [ ] Veo el logo de Savills en la esquina superior derecha
- [ ] Veo las barras de progreso
- [ ] Veo 6 botones de respuesta con iconos
- [ ] Puedo seleccionar una respuesta
- [ ] Puedo añadir observaciones
- [ ] Puedo adjuntar imágenes
- [ ] Los botones Anterior/Siguiente funcionan
- [ ] Puedo guardar borrador

### ✅ Resumen de Auditoría
- [ ] Después de completar, veo el resumen
- [ ] Veo la puntuación calculada
- [ ] Veo los problemas críticos (si los hay)
- [ ] Puedo volver al inicio

## Comandos Útiles de Debugging

### Ver estado de la aplicación
Ejecuta en la consola del navegador:
```javascript
// Ver si está logueado
localStorage.getItem('audit-progress')

// Limpiar datos guardados
localStorage.clear()
```

### Recargar completamente
```
Ctrl + Shift + R (Windows/Linux)
Cmd + Shift + R (Mac)
```

### Ver todos los logs
```
En la consola: Muestra todos los niveles de log
```

## Contacto para Soporte

Si después de seguir estos pasos aún tienes problemas:

1. Toma una captura de pantalla de la consola con los errores
2. Anota exactamente qué pasos seguiste
3. Indica en qué paso se produce el error
4. Verifica que estés usando la última versión del código

## Archivos Clave para Revisar

Si necesitas hacer cambios:

- `/App.tsx` - Lógica principal y routing
- `/components/Login.tsx` - Pantalla de login
- `/components/MainMenu.tsx` - Menú principal
- `/components/QuestionnaireScreen.tsx` - Cuestionario
- `/styles/globals.css` - Estilos y colores Savills

## Versión

Última actualización: Octubre 2025
Versión: 1.0.1 (con correcciones de login)
