# RESUMEN COMPLETO DE AMPLIACIÓN - SAVILLS AUDIT
## Sistema Integral de Auditoría de Centros Comerciales

---

## 📋 ÍNDICE
1. [Descripción General](#descripción-general)
2. [Arquitectura del Sistema](#arquitectura-del-sistema)
3. [Pantallas y Funcionalidades](#pantallas-y-funcionalidades)
4. [Lógicas Implementadas](#lógicas-implementadas)
5. [Funciones Principales](#funciones-principales)
6. [Base de Datos](#base-de-datos)
7. [Sistema de Traducciones](#sistema-de-traducciones)
8. [Guía de Uso](#guía-de-uso)

---

## 📱 DESCRIPCIÓN GENERAL

**Savills Audit** es una aplicación web progresiva (PWA) completa para la gestión y realización de auditorías de centros comerciales. La aplicación permite a los auditores realizar evaluaciones detalladas siguiendo un cuestionario estructurado, gestionar centros comerciales, generar informes profesionales en PDF y analizar resultados históricos.

### Función Principal
Facilitar el proceso de auditoría de centros comerciales mediante:
- Cuestionarios digitales estructurados por categorías
- Sistema de puntuación configurable
- Captura de evidencias fotográficas
- Generación automática de informes PDF
- Análisis comparativo de resultados
- Gestión centralizada de centros comerciales

### Características Clave
- ✅ **100% Responsive**: Funciona en móviles, tablets y desktop
- ✅ **Modo Offline**: Guardado local con sincronización posterior
- ✅ **Bilingüe**: Español e Inglés en toda la aplicación
- ✅ **Tema Dual**: Modo Día y Modo Noche
- ✅ **PWA Ready**: Instalable como app nativa
- ✅ **Auto-guardado**: No se pierde ningún dato
- ✅ **Backend Opcional**: Funciona sin conexión, se sincroniza con Supabase

---

## 🏗️ ARQUITECTURA DEL SISTEMA

### Stack Tecnológico

```
┌─────────────────────────────────────────┐
│         FRONTEND (React + Vite)         │
├─────────────────────────────────────────┤
│  • React 18.x                           │
│  • TypeScript                           │
│  • Tailwind CSS v4                      │
│  • Shadcn/UI Components                 │
│  • Lucide Icons                         │
└─────────────────────────────────────────┘
              ↕ API REST
┌─────────────────────────────────────────┐
│      BACKEND (Supabase - Opcional)      │
├─────────────────────────────────────────┤
│  • PostgreSQL Database                  │
│  • Supabase Auth                        │
│  • Supabase Storage                     │
│  • Row Level Security (RLS)             │
└─────────────────────────────────────────┘
              ↕
┌─────────────────────────────────────────┐
│       STORAGE & GENERATION              │
├─────────────────────────────────────────┤
│  • LocalStorage (Auto-guardado)         │
│  • jsPDF (Generación de PDFs)           │
│  • Supabase Storage (PDFs en nube)      │
└─────────────────────────────────────────┘
```

### Estructura de Carpetas

```
/
├── components/           # Componentes React
│   ├── ui/              # Componentes UI base (Shadcn)
│   ├── Login.tsx        # Pantalla de autenticación
│   ├── MainMenu.tsx     # Menú principal
│   ├── QuestionnaireScreen.tsx  # Cuestionario principal
│   ├── AuditSetup.tsx   # Configuración de auditoría
│   ├── AuditSummary.tsx # Resumen y resultados
│   ├── MallsList.tsx    # Gestión de centros
│   ├── AuditList.tsx    # Historial de auditorías
│   └── Dashboard.tsx    # Panel de análisis
│
├── lib/                 # Librerías y utilidades
│   ├── supabase.ts      # Cliente y funciones Supabase
│   ├── pdfGenerator.ts  # Generación de PDFs
│   └── translations.ts  # Sistema de traducciones
│
├── data/
│   └── questionnaire.ts # Preguntas del cuestionario
│
├── styles/
│   └── globals.css      # Estilos globales y tema
│
└── App.tsx              # Componente raíz y routing
```

---

## 🖥️ PANTALLAS Y FUNCIONALIDADES

### 1. PANTALLA DE LOGIN

**Ruta**: `/`  
**Archivo**: `/components/Login.tsx`

#### Funcionalidades:
- ✅ Autenticación de usuarios
- ✅ Selector de idioma (ES/EN) con botón dedicado
- ✅ Selector de modo (Día/Noche)
- ✅ Usuarios de prueba visibles
- ✅ Validación de credenciales
- ✅ Mensajes de error bilingües
- ✅ Guardado de preferencias

#### Elementos Visuales:
- Logo de Savills prominente
- Formulario centrado con campos validados
- Botones de idioma y tema lado a lado
- Panel con usuarios de prueba
- Mensajes de error claros

#### Usuarios por Defecto:
```
admin / admin123    - Administrador
auditor / audit123  - Auditor
demo / demo         - Demostración
```

---

### 2. MENÚ PRINCIPAL

**Ruta**: `/main-menu`  
**Archivo**: `/components/MainMenu.tsx`

#### Funcionalidades:
- ✅ 3 opciones principales en tarjetas grandes
- ✅ **Botón "Continuar Encuesta"** (si hay auditoría en progreso)
- ✅ Navegación rápida a secciones
- ✅ Menú hamburguesa siempre visible
- ✅ Indicador visual de auditoría pendiente

#### Opciones del Menú:
1. **Nueva Auditoría** (Verde)
   - Iniciar nuevo cuestionario
   - Icon: PlusCircle

2. **Informes y Comparativas** (Azul)
   - Ver reportes históricos
   - Icon: BarChart3

3. **Configuración** (Gris)
   - Ajustes de aplicación
   - Icon: Settings

#### Botón "Continuar Encuesta":
```
┌────────────────────────────────────────────┐
│ 🎯 Encuesta en Progreso                   │
│ Tienes una encuesta sin finalizar.        │
│ Continúa donde lo dejaste.                │
│                    [Continuar Encuesta]    │
└────────────────────────────────────────────┘
```

---

### 3. GESTIÓN DE CENTROS COMERCIALES

**Ruta**: `/malls`  
**Archivo**: `/components/MallsList.tsx`

#### Funcionalidades Principales:

##### ✅ Agregar Nuevo Centro
- Formulario completo con validación
- Campos: Nombre, Dirección, Teléfono, Email
- **Datos del Gerente**: Nombre y Contacto
- **Foto de Portada**: Upload con preview
- Guardado en base de datos

##### ✅ Ver Detalles
- Modal con información completa
- Visualización de foto de portada
- Datos de contacto
- Información del gerente
- Historial de auditorías
- Puntuación promedio

##### ✅ Editar Centro
- Modificar toda la información
- Actualizar foto de portada
- Cambiar datos del gerente
- Guardado instantáneo

##### ✅ Eliminar Centro
- Confirmación con AlertDialog
- Mensaje: "¿Está seguro de que desea eliminar [Centro]?"
- Advertencia: "Esta acción eliminará el centro y todos los datos asociados"
- Eliminación permanente

##### ✅ Iniciar Nueva Auditoría
- Botón directo desde la tarjeta del centro
- Pre-selección del centro
- Navegación a configuración de auditoría

#### Campos del Centro:
```typescript
interface Mall {
  id: string;
  name: string;              // Nombre del centro
  address: string;           // Dirección completa
  phone: string;             // Teléfono
  email: string;             // Email
  managerName: string;       // *** NUEVO: Nombre del gerente
  managerContact: string;    // *** NUEVO: Contacto del gerente
  coverImage: string;        // *** NUEVO: Foto de portada
  lastAuditDate: string;     // Última auditoría
  lastAuditScore: number;    // Puntuación última auditoría
  totalStores: number;       // Total de tiendas
}
```

#### Vista de Tarjeta:
```
┌─────────────────────────────────────┐
│    [Foto de Portada del Centro]    │
├─────────────────────────────────────┤
│ 🏢 Plaza Mayor Shopping Center      │
├─────────────────────────────────────┤
│ 📍 Av. Principal 123, Madrid        │
│ 📞 +34 91 123 4567                  │
│ 👤 Carlos García (Gerente)          │
├─────────────────────────────────────┤
│ Última Puntuación: 85%              │
├─────────────────────────────────────┤
│ [Ver] [Editar] [Auditar]           │
│ [Eliminar]                          │
└─────────────────────────────────────┘
```

---

### 4. CONFIGURACIÓN DE AUDITORÍA

**Ruta**: `/audit-setup`  
**Archivo**: `/components/AuditSetup.tsx`

#### Funcionalidades:
- ✅ Selector de centro comercial
- ✅ Nombre del auditor principal (requerido)
- ✅ Nombre del auditor secundario (opcional)
- ✅ Fecha de auditoría (date picker)
- ✅ Hora de auditoría (time picker)
- ✅ Validación de campos obligatorios
- ✅ Botón "Comenzar Cuestionario"

#### Flujo:
```
1. Seleccionar Centro → 
2. Introducir Auditores → 
3. Seleccionar Fecha/Hora → 
4. Comenzar Cuestionario
```

---

### 5. CUESTIONARIO PRINCIPAL

**Ruta**: `/questionnaire`  
**Archivo**: `/components/QuestionnaireScreen.tsx`

#### Funcionalidades Implementadas:

##### 🎯 Navegación Avanzada
- ✅ **Menú Hamburguesa Completo**: Siempre visible con TODAS las opciones
- ✅ **Selector de Categorías**: Saltar a cualquier categoría
- ✅ **Volver al Menú**: Guardado automático de progreso
- ✅ **Progreso Visual**: Barra de categoría y barra total

##### 📝 Pregunta Inicial de Categoría
Cuando el usuario llega a una nueva categoría:
```
┌──────────────────────────────────────────┐
│ ¿Quieres responder a las cuestiones de  │
│ la categoría: PARKING?                   │
│                                          │
│         [NO]          [SÍ]              │
└──────────────────────────────────────────┘
```

- **SI**: Se muestran las preguntas de la categoría
- **NO**: Se salta toda la categoría y se marca como "No Aplica"

##### 🔄 Bloques Repetibles
Bloques: `parking`, `acceso`, `Nivel`, `aseos`, `PMR`, `bebes`

**Funcionamiento**:
1. Usuario responde todas las preguntas del bloque "Parking 1"
2. Al finalizar el bloque, aparece diálogo:
```
┌──────────────────────────────────────────┐
│ ¿Existe alguna unidad adicional de       │
│ parking?                                 │
│                                          │
│         [NO]          [SÍ]              │
└──────────────────────────────────────────┘
```

3. Si **SÍ**: Se duplica el bloque completo → "Parking 2"
   - Todas las preguntas se repiten
   - Respuestas independientes
   - Nombre del bloque actualizado: "Parking 2", "Parking 3"...
   
4. Si **NO**: Continúa a la siguiente categoría

5. **Cálculo de puntuación**: TODAS las respuestas de TODOS los bloques repetidos se incluyen

##### 📊 Sistema de Puntuación
6 opciones de respuesta:

| Icono | Valor | Color | Descripción ES | Descripción EN |
|-------|-------|-------|---------------|----------------|
| — | null | Gris | No Aplica | N/A |
| 🚨 | -1 | Negro | Defecto Importante | Critical Defect |
| ❌ | 0 | Rojo | No Cumple | Fail |
| ⚠️ | 0.5 | Amarillo | Parcial | Partial |
| ✅ | 1 | Verde | Cumple | Pass |
| ⭐ | 2 | Dorado | Excelente | Excellent |

**Mejoras Visuales**:
- ✅ Botones compactos ajustados al icono con margen ligero
- ✅ Todos los botones responden correctamente (incluidos N/A, Defecto y Excelente)
- ✅ Feedback visual inmediato con ring y scale al seleccionar
- ✅ Colores diferenciados para modo claro y oscuro

##### 📝 Área de Preguntas
- ✅ **Espacio constante**: Altura fija para evitar desplazamientos
- ✅ **Marco visual**: Borde alrededor similar a los botones
- ✅ **Scroll interno**: Si la pregunta es muy larga
- ✅ **Texto responsive**: Se adapta al tamaño de pantalla

```css
.question-area {
  min-height: 120px;
  max-height: 200px;
  border: 2px solid var(--border);
  border-radius: 0.75rem;
  padding: 1rem;
  overflow-y: auto;
}
```

##### 📷 Captura de Evidencias
- ✅ **Tomar Foto**: Acceso directo a cámara
- ✅ **Desde Galería**: Seleccionar imagen existente
- ✅ **Vista Previa**: Grid 3 columnas
- ✅ **Eliminar Imagen**: Botón hover en cada imagen
- ✅ **Múltiples Imágenes**: Sin límite por pregunta
- ✅ **Formato Base64**: Guardado local

##### 💾 Auto-Guardado
```javascript
// Se guarda CADA cambio automáticamente
useEffect(() => {
  localStorage.setItem('audit-progress', JSON.stringify({
    auditData,
    responses,
    categorySkips,
    repeatableBlocks,
    currentQuestionIndex
  }));
}, [responses, currentQuestionIndex]);
```

##### ⚠️ Preguntas Sin Responder
Al intentar finalizar:
```
┌──────────────────────────────────────────┐
│ ⚠️ Preguntas sin responder               │
│                                          │
│ Aún quedan 15 preguntas sin responder   │
│ en categorías que elegiste responder.    │
│                                          │
│ ¿Deseas continuar y finalizar la        │
│ auditoría?                               │
│                                          │
│  [Volver a responder]  [Continuar]      │
└──────────────────────────────────────────┘
```

- Lista solo preguntas de categorías NO saltadas
- Opción de volver a responder
- Opción de finalizar de todos modos
- Se repite hasta completar o confirmar

---

### 6. MENÚ LATERAL (Hamburguesa)

**Visible en**: TODAS las pantallas  
**Incluido**: Cuestionario, Dashboard, Configuración, etc.

#### Contenido Completo:

##### En TODAS las pantallas:
```
┌────────────────────────────────────┐
│ 🏢 Savills Audit                  │
├────────────────────────────────────┤
│ 🏠 Inicio                          │
│ 📊 Dashboard                       │
│ ➕ Nueva Auditoría                 │
│ 📋 Historial                       │
│ 🏢 Centros Comerciales             │
│ 📈 Informes                        │
│ ⚙️ Configuración                   │
├────────────────────────────────────┤
│ ☀️ Modo Día / 🌙 Modo Noche       │
│ 🌍 Español / 🇬🇧 English          │
├────────────────────────────────────┤
│ 🚪 Cerrar Sesión                   │
├────────────────────────────────────┤
│ Usuario: admin                     │
│ Idioma: Español                    │
└────────────────────────────────────┘
```

##### Adicional en Cuestionario:
```
┌────────────────────────────────────┐
│ ... (Menú normal arriba) ...       │
├────────────────────────────────────┤
│ CATEGORÍAS DEL CUESTIONARIO        │
├────────────────────────────────────┤
│ 🔵 Llegada al Centro               │
│ 🟣 Parking                         │
│ 🟢 Entrada del Centro              │
│ 🟡 Centro Comercial                │
│ 🔷 Aseos                           │
│ 🔶 Recepción                       │
│ 🟦 Servicios para Niños            │
│ 🟪 Áreas de Descanso               │
└────────────────────────────────────┘
```

---

### 7. RESUMEN DE AUDITORÍA

**Ruta**: `/audit-summary`  
**Archivo**: `/components/AuditSummary.tsx`

#### Funcionalidades:
- ✅ Cálculo automático de puntuación
- ✅ Visualización de estadísticas
- ✅ Lista de problemas críticos
- ✅ **Descarga de PDF funcional**
- ✅ Guardado en Supabase Storage
- ✅ Opción de volver al inicio

#### Cálculo de Puntuación:
```
Fórmula:
Score = (Σ(Valor × Coeficiente) / Σ(Máximo × Coeficiente)) × 100

Donde:
- Valor = Respuesta seleccionada (-1, 0, 0.5, 1, 2)
- Coeficiente = Importancia de la pregunta (1 o 2)
- Máximo = 2 (siempre)
- Se excluyen preguntas "No Aplica" y categorías saltadas
```

#### Problemas Críticos:
Se marcan como críticos:
- Respuestas con valor `-1` (Defecto Importante)
- Respuestas con valor `0` Y coeficiente `2`

---

### 8. GENERACIÓN DE PDF

**Archivo**: `/lib/pdfGenerator.ts`

#### Funcionalidades del PDF:
- ✅ **Header Savills**: Logo y colores corporativos
- ✅ **Información General**: Centro, auditores, fecha
- ✅ **Puntuación Global**: Con clasificación (Excelente/Bueno/Regular/Deficiente)
- ✅ **Detalles por Categoría**: Tabla completa de respuestas
- ✅ **Observaciones**: Incluidas en el PDF
- ✅ **Problemas Críticos**: Sección destacada
- ✅ **Bilingüe**: Español o Inglés
- ✅ **Múltiples Páginas**: Con numeración
- ✅ **Footer**: Número de página

#### Estructura del PDF:
```
[Página 1]
┌─────────────────────────────────────┐
│ SAVILLS AUDIT                        │
│ Informe de Auditoría                │
├─────────────────────────────────────┤
│ Centro: Plaza Mayor                 │
│ Auditor: Carlos García              │
│ Fecha: 15/10/2024                   │
├─────────────────────────────────────┤
│   PUNTUACIÓN GENERAL: 85%           │
│   Clasificación: Bueno              │
├─────────────────────────────────────┤

[Página 2+]
┌─────────────────────────────────────┐
│ DETALLE DE RESPUESTAS               │
├─────────────────────────────────────┤
│ ━━━━ PARKING ━━━━                   │
│ Pregunta | Respuesta | Observ.     │
│ ...      | ...       | ...         │
├─────────────────────────────────────┤
│ ━━━━ ENTRADA ━━━━                   │
│ ...                                 │
└─────────────────────────────────────┘

[Última Página]
┌─────────────────────────────────────┐
│ PROBLEMAS CRÍTICOS                  │
├─────────────────────────────────────┤
│ 1. Parking - Iluminación deficiente│
│ 2. Aseos - Limpieza inadecuada     │
├─────────────────────────────────────┤
│ Firma del Auditor Principal         │
│ _______________________             │
└─────────────────────────────────────┘
```

#### Guardado del PDF:
```javascript
// 1. Generar PDF
const pdfBlob = await generateAuditPDF(auditData, responses, score, language);

// 2. Descargar localmente
downloadPDF(pdfBlob, `audit_${mallName}_${date}.pdf`);

// 3. Guardar en Supabase
await saveAuditPDF(auditId, pdfBlob, fileName);

// 4. Disponible en "Informes"
```

---

## 🧠 LÓGICAS IMPLEMENTADAS

### 1. LÓGICA DE BLOQUES REPETIBLES

```typescript
// Bloques definidos
const REPEATABLE_BLOCKS = ['parking', 'acceso', 'Nivel', 'aseos', 'PMR', 'bebes'];

// Estado de repeticiones
const [repeatableBlocks, setRepeatableBlocks] = useState<{
  [blockKey: string]: number // número de instancia actual
}>({});

// Al finalizar un bloque
const handleNext = () => {
  if (currentQuestion.repeatableBlock && REPEATABLE_BLOCKS.includes(...)) {
    const nextQuestion = questionnaire[currentQuestionIndex + 1];
    const isLastOfBlock = !nextQuestion || 
                          nextQuestion.repeatableBlock !== currentQuestion.repeatableBlock;
    
    if (isLastOfBlock) {
      setShowRepeatDialog(true); // Pregunta: ¿Existe otra unidad?
      return;
    }
  }
  // Continuar normal
};

// Si responde SÍ
const handleRepeatBlock = (repeat: boolean) => {
  if (repeat) {
    const blockName = currentQuestion.repeatableBlock;
    const instanceCount = repeatableBlocks[blockName] || 1;
    
    // Incrementar contador
    setRepeatableBlocks(prev => ({ 
      ...prev, 
      [blockName]: instanceCount + 1 
    }));
    
    // Volver al inicio del bloque
    const firstBlockQuestion = questionnaire.findIndex(
      q => q.repeatableBlock === blockName
    );
    setCurrentQuestionIndex(firstBlockQuestion);
  }
};

// Mostrar en header
<h2>
  {currentCategory}
  {blockInstance && ` - Instancia ${blockInstance}`}
</h2>
```

**Resultado**: "Parking - Instancia 2", "Aseos - Instancia 3", etc.

---

### 2. LÓGICA DE CATEGORÍAS SALTADAS

```typescript
const [categorySkips, setCategorySkips] = useState<{
  [category: string]: boolean
}>({});

// Pregunta inicial de categoría
useEffect(() => {
  if (isNewCategory && !categorySkips[currentCategory]) {
    setShowCategoryDialog(true);
  }
}, [currentQuestionIndex]);

// Si responde NO
const handleCategoryResponse = (answer: boolean) => {
  if (!answer) {
    // Marcar categoría como saltada
    setCategorySkips(prev => ({ ...prev, [currentCategory]: true }));
    
    // Saltar a siguiente categoría
    const nextCategoryIndex = questionnaire.findIndex((q, idx) => 
      idx > currentQuestionIndex && 
      q.categoryES !== currentCategory
    );
    setCurrentQuestionIndex(nextCategoryIndex);
  }
};

// Al calcular puntuación
const calculateScore = () => {
  questionnaire.forEach(question => {
    const category = language === 'es' ? question.categoryES : question.categoryEN;
    
    // Excluir categorías saltadas
    if (categorySkips[category]) return;
    
    // Resto del cálculo...
  });
};
```

---

### 3. LÓGICA DE PREGUNTAS SIN RESPONDER

```typescript
const checkUnansweredAndFinish = () => {
  // Filtrar preguntas sin responder
  const unanswered = questionnaire.filter(q => 
    !responses[q.id] &&              // Sin respuesta
    q.coefficient !== 'texto' &&     // No es pregunta abierta
    !categorySkips[q.categoryES]     // Categoría NO saltada
  );
  
  if (unanswered.length > 0) {
    // Mostrar diálogo con contador
    setShowUnansweredDialog(true);
    // Lista de preguntas sin responder
    setUnansweredQuestions(unanswered);
  } else {
    // Finalizar auditoría
    onComplete(responses);
  }
};

// En el diálogo
<Dialog>
  <DialogTitle>Preguntas sin responder</DialogTitle>
  <DialogDescription>
    Aún quedan {unansweredQuestions.length} preguntas sin responder
    en categorías que elegiste responder.
  </DialogDescription>
  <Button onClick={() => setShowUnansweredDialog(false)}>
    Volver a responder
  </Button>
  <Button onClick={() => onComplete(responses)}>
    Continuar de todos modos
  </Button>
</Dialog>
```

---

### 4. LÓGICA DE AUTO-GUARDADO

```typescript
// Guardar en cada cambio
useEffect(() => {
  const saveData = {
    auditData,
    responses,
    categorySkips,
    repeatableBlocks,
    currentQuestionIndex,
    timestamp: new Date().toISOString()
  };
  
  localStorage.setItem('audit-progress', JSON.stringify(saveData));
  
  // Opcional: Sincronizar con Supabase
  if (isOnline) {
    debounce(() => {
      supabase.from('audits').upsert({
        id: auditData.id,
        status: 'draft',
        responses: saveData
      });
    }, 2000);
  }
}, [responses, currentQuestionIndex, categorySkips, repeatableBlocks]);

// Cargar al iniciar
useEffect(() => {
  const saved = localStorage.getItem('audit-progress');
  if (saved) {
    const data = JSON.parse(saved);
    setResponses(data.responses);
    setCategorySkips(data.categorySkips);
    setRepeatableBlocks(data.repeatableBlocks);
    setCurrentQuestionIndex(data.currentQuestionIndex);
  }
}, []);

// Detectar en MainMenu
const [hasInProgressAudit, setHasInProgressAudit] = useState(false);

useEffect(() => {
  const savedAudit = localStorage.getItem('audit-progress');
  setHasInProgressAudit(!!savedAudit);
}, []);
```

---

### 5. LÓGICA DE REDIMENSIONAMIENTO CONSTANTE

```css
/* Área de pregunta con altura fija */
.question-container {
  min-height: 120px;
  max-height: 200px;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 1.5rem;
  border: 2px solid var(--border);
  border-radius: 0.75rem;
  overflow-y: auto;
  background: var(--card);
}

.question-text {
  text-align: center;
  line-height: 1.6;
  overflow-wrap: break-word;
  word-wrap: break-word;
  hyphens: auto;
}
```

```typescript
// En React
<div className="question-container">
  <div className="question-text">
    <h3 className="text-xl">
      {language === 'es' ? question.questionES : question.questionEN}
    </h3>
  </div>
</div>
```

---

## ⚙️ FUNCIONES PRINCIPALES

### 1. Cálculo de Puntuación
```typescript
function calculateAuditScore(
  responses: ResponseData,
  questionnaire: Question[],
  categorySkips: CategorySkip
): number {
  let totalPoints = 0;
  let maxPossiblePoints = 0;

  questionnaire.forEach(question => {
    // Excluir preguntas de texto
    if (question.coefficient === 'texto') return;
    
    // Excluir categorías saltadas
    if (categorySkips[question.categoryES]) return;
    
    const response = responses[question.id];
    if (!response || response.value === null) return;
    
    const coefficient = question.coefficient as number;
    const value = response.value as number;
    const maxValue = 2; // Siempre 2 (Excelente)
    
    totalPoints += value * coefficient;
    maxPossiblePoints += maxValue * coefficient;
  });

  if (maxPossiblePoints === 0) return 0;
  
  return Math.round((totalPoints / maxPossiblePoints) * 100);
}
```

### 2. Generación de PDF
```typescript
async function generateAuditPDF(
  auditData: AuditSetupData,
  responses: ResponseData,
  score: number,
  language: 'es' | 'en'
): Promise<Blob> {
  const doc = new jsPDF();
  
  // Header con branding Savills
  doc.setFillColor(0, 42, 84);
  doc.rect(0, 0, pageWidth, 30, 'F');
  doc.setTextColor(255, 255, 255);
  doc.text('SAVILLS AUDIT', pageWidth / 2, 15, { align: 'center' });
  
  // Información general
  autoTable(doc, {
    body: [
      ['Centro:', auditData.mall],
      ['Auditor:', auditData.auditorPrimary],
      ['Fecha:', auditData.date],
      ['Puntuación:', `${score}%`]
    ]
  });
  
  // Detalles por categoría
  categories.forEach(category => {
    const categoryQuestions = questionnaire.filter(
      q => q.categoryES === category
    );
    
    autoTable(doc, {
      head: [['Pregunta', 'Respuesta', 'Observaciones']],
      body: categoryQuestions.map(q => [
        q.questionES,
        getResponseLabel(responses[q.id].value),
        responses[q.id].observations || ''
      ])
    });
  });
  
  // Problemas críticos
  const critical = getCriticalIssues(responses, questionnaire);
  if (critical.length > 0) {
    doc.addPage();
    doc.text('PROBLEMAS CRÍTICOS', 14, 20);
    autoTable(doc, {
      head: [['#', 'Categoría', 'Problema']],
      body: critical.map((item, idx) => [
        idx + 1,
        item.category,
        item.question
      ])
    });
  }
  
  return doc.output('blob');
}
```

### 3. Gestión de Supabase
```typescript
// Guardar auditoría
async function saveAudit(audit: Audit): Promise<string> {
  const { data, error } = await supabase
    .from('audits')
    .insert([audit])
    .select()
    .single();
    
  if (error) throw error;
  return data.id;
}

// Guardar PDF
async function saveAuditPDF(
  auditId: string,
  pdfBlob: Blob,
  fileName: string
): Promise<string> {
  const filePath = `audit-pdfs/${auditId}/${fileName}`;
  
  // Upload a Storage
  const { error: uploadError } = await supabase.storage
    .from('audit-documents')
    .upload(filePath, pdfBlob);
    
  if (uploadError) throw uploadError;
  
  // Obtener URL pública
  const { data: urlData } = supabase.storage
    .from('audit-documents')
    .getPublicUrl(filePath);
    
  // Guardar referencia en DB
  await supabase.from('audit_pdfs').insert([{
    audit_id: auditId,
    file_url: urlData.publicUrl,
    file_name: fileName
  }]);
  
  return urlData.publicUrl;
}
```

---

## 🗄️ BASE DE DATOS

### Esquema Supabase

```sql
-- Tabla de centros comerciales
CREATE TABLE malls (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  address TEXT NOT NULL,
  phone TEXT,
  email TEXT,
  manager_name TEXT,         -- *** NUEVO
  manager_contact TEXT,       -- *** NUEVO
  cover_image TEXT,           -- *** NUEVO (URL de Storage)
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Tabla de auditorías
CREATE TABLE audits (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  mall_id UUID REFERENCES malls(id) ON DELETE CASCADE,
  auditor_primary TEXT NOT NULL,
  auditor_secondary TEXT,
  audit_date DATE NOT NULL,
  audit_time TIME NOT NULL,
  status TEXT CHECK (status IN ('draft', 'completed')) DEFAULT 'draft',
  responses JSONB NOT NULL,                    -- Todas las respuestas
  category_skips JSONB DEFAULT '{}',          -- Categorías saltadas
  repeatable_blocks JSONB DEFAULT '{}',       -- Bloques repetidos
  score NUMERIC,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Tabla de PDFs generados
CREATE TABLE audit_pdfs (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  audit_id UUID REFERENCES audits(id) ON DELETE CASCADE,
  file_url TEXT NOT NULL,
  file_name TEXT NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Índices para performance
CREATE INDEX idx_audits_mall_id ON audits(mall_id);
CREATE INDEX idx_audits_date ON audits(audit_date DESC);
CREATE INDEX idx_audit_pdfs_audit_id ON audit_pdfs(audit_id);

-- Row Level Security
ALTER TABLE malls ENABLE ROW LEVEL SECURITY;
ALTER TABLE audits ENABLE ROW LEVEL SECURITY;
ALTER TABLE audit_pdfs ENABLE ROW LEVEL SECURITY;

-- Políticas de acceso
CREATE POLICY "Allow authenticated users" ON malls
  FOR ALL USING (auth.role() = 'authenticated');
  
CREATE POLICY "Allow authenticated users" ON audits
  FOR ALL USING (auth.role() = 'authenticated');
  
CREATE POLICY "Allow authenticated users" ON audit_pdfs
  FOR ALL USING (auth.role() = 'authenticated');
```

### Storage Buckets
```sql
-- Bucket para imágenes de portada de centros
INSERT INTO storage.buckets (id, name, public)
VALUES ('mall-covers', 'mall-covers', true);

-- Bucket para documentos PDF de auditorías
INSERT INTO storage.buckets (id, name, public)
VALUES ('audit-documents', 'audit-documents', true);

-- Políticas de Storage
CREATE POLICY "Allow authenticated upload" ON storage.objects
  FOR INSERT WITH CHECK (
    bucket_id IN ('mall-covers', 'audit-documents') AND
    auth.role() = 'authenticated'
  );

CREATE POLICY "Allow public read" ON storage.objects
  FOR SELECT USING (
    bucket_id IN ('mall-covers', 'audit-documents')
  );
```

---

## 🌍 SISTEMA DE TRADUCCIONES

### Archivo: `/lib/translations.ts`

```typescript
export const translations = {
  es: {
    // Login
    login: {
      title: 'Savills Audit',
      subtitle: 'Aplicación para auditoría de centros comerciales',
      username: 'Usuario',
      password: 'Contraseña',
      access: 'Acceder',
      // ...
    },
    
    // Questionnaire
    questionnaire: {
      category: 'Categoría',
      question: 'Pregunta',
      previous: 'Anterior',
      next: 'Siguiente',
      finish: 'Finalizar',
      categoryQuestion: '¿Quieres responder a las cuestiones de la categoría:',
      repeatBlockQuestion: '¿Existe alguna unidad adicional de',
      // ...
    },
    
    // Malls
    mallsList: {
      title: 'Centros Comerciales',
      addNew: 'Añadir Nuevo Centro',
      managerName: 'Nombre del Gerente',
      managerContact: 'Contacto del Gerente',
      coverImage: 'Foto de Portada',
      // ...
    }
  },
  
  en: {
    // English translations...
  }
};

// Función helper
export function t(lang: 'es' | 'en', key: string): string {
  const keys = key.split('.');
  let value: any = translations[lang];
  
  for (const k of keys) {
    value = value?.[k];
  }
  
  return value || key;
}
```

### Uso en Componentes
```typescript
// Importar
import { t } from '../lib/translations';

// Usar
<Button>
  {t(language, 'questionnaire.next')}
</Button>

<h1>{t(language, 'mallsList.title')}</h1>
```

---

## 📖 GUÍA DE USO

### Flujo Completo de Auditoría

```
1. LOGIN
   ↓
2. MENÚ PRINCIPAL
   ├─→ [Continuar Encuesta] (si existe)
   └─→ [Nueva Auditoría]
       ↓
3. CONFIGURACIÓN
   - Seleccionar Centro
   - Auditores
   - Fecha/Hora
   ↓
4. CUESTIONARIO
   │
   ├─→ Para cada CATEGORÍA:
   │   ├─→ ¿Quieres responder? [SÍ/NO]
   │   │   ├─→ SÍ: Mostrar preguntas
   │   │   └─→ NO: Saltar categoría
   │   │
   │   ├─→ Para cada PREGUNTA:
   │   │   ├─→ Seleccionar respuesta (-1, 0, 0.5, 1, 2, N/A)
   │   │   ├─→ Añadir observaciones (opcional)
   │   │   └─→ Adjuntar imágenes (opcional)
   │   │
   │   └─→ Si es BLOQUE REPETIBLE:
   │       └─→ ¿Existe otra unidad? [SÍ/NO]
   │           ├─→ SÍ: Repetir bloque
   │           └─→ NO: Continuar
   │
   ├─→ NAVEGACIÓN:
   │   ├─→ [←Anterior] [Siguiente→]
   │   ├─→ [Menú] → Cambiar categoría
   │   └─→ [Menú] → Volver al menú (auto-guarda)
   │
   └─→ AL FINALIZAR:
       ├─→ ¿Hay preguntas sin responder?
       │   ├─→ SÍ: [Volver] o [Continuar]
       │   └─→ NO: Ir a Resumen
       ↓
5. RESUMEN
   - Ver puntuación
   - Ver problemas críticos
   - [Descargar PDF]
   - [Volver al Inicio]
   ↓
6. PDF GENERADO
   - Descarga local
   - Guardado en Supabase
   - Disponible en "Informes"
```

### Gestión de Centros

```
LISTA DE CENTROS
├─→ [Buscar] - Filtrar por nombre/dirección
├─→ [+ Añadir Nuevo Centro]
│   └─→ Formulario completo
│       ├─→ Foto de portada
│       ├─→ Datos del centro
│       └─→ Datos del gerente
│
└─→ Para cada CENTRO:
    ├─→ [Ver Detalles] - Modal informativo
    ├─→ [Editar] - Modificar información
    ├─→ [Auditar] - Nueva auditoría pre-configurada
    └─→ [Eliminar] - Con confirmación
```

---

## 🎨 TEMAS Y COLORES

### Modo Claro (Optimizado)
```css
--background: #f8fafc;        /* Fondo principal suave */
--foreground: #002A54;        /* Texto azul Savills */
--card: #ffffff;              /* Tarjetas blancas */
--border: #d1dce6;            /* Bordes definidos */
--accent: #FFCC00;            /* Amarillo Savills */
```

### Modo Oscuro
```css
--background: #001529;        /* Azul oscuro profundo */
--foreground: #f0f0f0;        /* Texto claro */
--card: #002a54;              /* Tarjetas azul oscuro */
--border: #004d7a;            /* Bordes azulados */
--accent: #FFCC00;            /* Amarillo Savills */
```

---

## 📊 RESUMEN DE MEJORAS IMPLEMENTADAS

### ✅ COMPLETADAS

1. ✅ **Bloques Repetibles** - Funcional con duplicación completa
2. ✅ **Redimensionamiento Constante** - Área de preguntas con altura fija
3. ✅ **Botones Optimizados** - Ajustados, todos funcionan correctamente
4. ✅ **Continuar Encuesta** - Botón en menú principal
5. ✅ **Preguntas Sin Responder** - Detección y diálogo de confirmación
6. ✅ **Traducción Completa** - TODO el texto en ES/EN
7. ✅ **Menú Lateral Completo** - Todas las opciones en todas las pantallas
8. ✅ **Gestión de Centros**:
   - ✅ Agregar con foto y gerente
   - ✅ Ver detalles
   - ✅ Editar
   - ✅ Eliminar con confirmación
   - ✅ Iniciar auditoría
9. ✅ **Login Mejorado** - Botón dedicado de idioma
10. ✅ **Generación de PDF** - Funcional y profesional

---

## 📦 ARCHIVOS CLAVE

```
/components/Login.tsx              - Autenticación con idioma
/components/MainMenu.tsx           - Menú con "Continuar Encuesta"
/components/MallsList.tsx          - Gestión completa de centros
/components/QuestionnaireScreen.tsx - Cuestionario con todas las lógicas
/components/AuditSummary.tsx       - Resumen y PDF
/lib/translations.ts               - Sistema de traducciones
/lib/pdfGenerator.ts               - Generación de PDFs
/lib/supabase.ts                   - Cliente y funciones backend
/data/questionnaire.ts             - Preguntas del cuestionario
/styles/globals.css                - Temas y colores
/App.tsx                           - Routing y estado global
```

---

## 🚀 PRÓXIMOS PASOS (Opcional)

### Funcionalidades Futuras
- [ ] Dashboard con gráficos interactivos (Recharts)
- [ ] Comparativas entre centros
- [ ] Exportación a Excel
- [ ] Notificaciones push
- [ ] Modo completamente offline
- [ ] Sincronización bidireccional
- [ ] Sistema de permisos por rol
- [ ] Auditorías programadas
- [ ] Plantillas de cuestionarios personalizables
- [ ] Análisis con IA/ML

---

## 📞 INFORMACIÓN TÉCNICA

### Requerimientos
- Node.js 18+
- npm o yarn
- Navegador moderno (Chrome, Firefox, Safari, Edge)
- Conexión a internet (opcional con Supabase)

### Dependencias Principales
```json
{
  "react": "^18.2.0",
  "typescript": "^5.0.0",
  "tailwindcss": "^4.0.0",
  "@supabase/supabase-js": "^2.38.0",
  "jspdf": "^2.5.1",
  "jspdf-autotable": "^3.8.0",
  "lucide-react": "latest"
}
```

### Compatibilidad
- ✅ Chrome 90+
- ✅ Firefox 88+
- ✅ Safari 14+
- ✅ Edge 90+
- ✅ iOS Safari 14+
- ✅ Chrome Android 90+

---

## 📄 LICENCIA Y CRÉDITOS

**Desarrollado por**: Pedro Bermejo  
**Cliente**: Savills  
**Versión**: 1.0.0  
**Fecha**: Noviembre 2024

---

**FIN DEL DOCUMENTO**

Este resumen documenta TODAS las funcionalidades, pantallas, lógicas y funciones implementadas en la aplicación Savills Audit.
