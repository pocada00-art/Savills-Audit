# Configuración de Supabase para Savills Audit

## 📋 Prerequisitos

1. Cuenta en [Supabase](https://supabase.com)
2. Proyecto creado en Supabase

## 🔧 Configuración Inicial

### 1. Crear las tablas en Supabase

Ejecuta el siguiente SQL en el editor SQL de Supabase:

```sql
-- Crear tabla de centros comerciales
CREATE TABLE malls (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name TEXT NOT NULL,
  address TEXT NOT NULL,
  phone TEXT,
  email TEXT,
  manager_name TEXT,
  manager_contact TEXT,
  cover_image TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Crear tabla de auditorías
CREATE TABLE audits (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  mall_id UUID REFERENCES malls(id) ON DELETE CASCADE,
  auditor_primary TEXT NOT NULL,
  auditor_secondary TEXT,
  audit_date DATE NOT NULL,
  audit_time TIME NOT NULL,
  status TEXT CHECK (status IN ('draft', 'completed')) DEFAULT 'draft',
  responses JSONB,
  category_skips JSONB,
  repeatable_blocks JSONB,
  score NUMERIC(5,2),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Crear tabla de PDFs de auditorías
CREATE TABLE audit_pdfs (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  audit_id UUID REFERENCES audits(id) ON DELETE CASCADE,
  file_url TEXT NOT NULL,
  file_name TEXT NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Crear índices para mejorar el rendimiento
CREATE INDEX idx_audits_mall_id ON audits(mall_id);
CREATE INDEX idx_audits_date ON audits(audit_date DESC);
CREATE INDEX idx_audit_pdfs_audit_id ON audit_pdfs(audit_id);

-- Habilitar Row Level Security (RLS)
ALTER TABLE malls ENABLE ROW LEVEL SECURITY;
ALTER TABLE audits ENABLE ROW LEVEL SECURITY;
ALTER TABLE audit_pdfs ENABLE ROW LEVEL SECURITY;

-- Políticas de seguridad (permite acceso público por ahora - ajustar según necesidades)
CREATE POLICY "Permitir lectura pública de malls" ON malls FOR SELECT USING (true);
CREATE POLICY "Permitir inserción pública de malls" ON malls FOR INSERT WITH CHECK (true);
CREATE POLICY "Permitir actualización pública de malls" ON malls FOR UPDATE USING (true);
CREATE POLICY "Permitir eliminación pública de malls" ON malls FOR DELETE USING (true);

CREATE POLICY "Permitir lectura pública de audits" ON audits FOR SELECT USING (true);
CREATE POLICY "Permitir inserción pública de audits" ON audits FOR INSERT WITH CHECK (true);
CREATE POLICY "Permitir actualización pública de audits" ON audits FOR UPDATE USING (true);

CREATE POLICY "Permitir lectura pública de audit_pdfs" ON audit_pdfs FOR SELECT USING (true);
CREATE POLICY "Permitir inserción pública de audit_pdfs" ON audit_pdfs FOR INSERT WITH CHECK (true);

-- Función para actualizar updated_at automáticamente
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Triggers para actualizar updated_at
CREATE TRIGGER update_malls_updated_at
  BEFORE UPDATE ON malls
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_audits_updated_at
  BEFORE UPDATE ON audits
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();
```

### 2. Crear Storage Bucket para PDFs

1. Ve a **Storage** en el panel de Supabase
2. Crea un nuevo bucket llamado `audit-documents`
3. Configura como **público** si quieres que los PDFs sean accesibles
4. O configura políticas RLS personalizadas si necesitas más seguridad

```sql
-- Política de Storage para audit-documents (si es necesario)
CREATE POLICY "Permitir subida de documentos" ON storage.objects
  FOR INSERT WITH CHECK (bucket_id = 'audit-documents');

CREATE POLICY "Permitir lectura de documentos" ON storage.objects
  FOR SELECT USING (bucket_id = 'audit-documents');
```

### 3. Configurar Variables de Entorno

1. Copia el archivo `.env.example` a `.env`:
   ```bash
   cp .env.example .env
   ```

2. Obtén tus credenciales de Supabase:
   - Ve a **Project Settings** → **API**
   - Copia el **Project URL** y pégalo en `VITE_SUPABASE_URL`
   - Copia el **anon/public key** y pégalo en `VITE_SUPABASE_ANON_KEY`

3. Tu archivo `.env` debería verse así:
   ```env
   VITE_SUPABASE_URL=https://xxxxxxxxxxxxx.supabase.co
   VITE_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
   ```

### 4. Instalar Dependencias

Si aún no están instaladas:

```bash
npm install @supabase/supabase-js
```

## 🔄 Migración de Datos Existentes

Si ya tienes datos en `localStorage`, puedes migrarlos a Supabase:

### Migrar Centros Comerciales

```typescript
import { supabase, createMall } from './lib/supabase';

async function migrateMallsToSupabase() {
  const localMalls = localStorage.getItem('savills-malls');
  if (localMalls) {
    const malls = JSON.parse(localMalls);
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
    console.log('Centros comerciales migrados exitosamente');
  }
}
```

### Migrar Auditorías

```typescript
import { createAudit } from './lib/supabase';

async function migrateAuditsToSupabase() {
  const localAudits = localStorage.getItem('audits');
  if (localAudits) {
    const audits = JSON.parse(localAudits);
    for (const audit of audits) {
      await createAudit({
        mall_id: audit.mallId, // Necesitas mapear el ID del mall
        auditor_primary: audit.primaryAuditor,
        auditor_secondary: audit.secondaryAuditor,
        audit_date: audit.date,
        audit_time: audit.time,
        status: audit.status || 'completed',
        responses: audit.responses,
        score: audit.score
      });
    }
    console.log('Auditorías migradas exitosamente');
  }
}
```

## 📝 Uso en la Aplicación

### Ejemplo: Cargar Centros Comerciales

```typescript
import { getMalls } from './lib/supabase';

useEffect(() => {
  async function loadMalls() {
    try {
      const malls = await getMalls();
      setMalls(malls);
    } catch (error) {
      console.error('Error loading malls:', error);
      // Fallback a localStorage si Supabase falla
      const localMalls = localStorage.getItem('savills-malls');
      if (localMalls) {
        setMalls(JSON.parse(localMalls));
      }
    }
  }
  loadMalls();
}, []);
```

### Ejemplo: Guardar Nueva Auditoría

```typescript
import { createAudit } from './lib/supabase';

const handleCompleteAudit = async (responses: ResponseData) => {
  try {
    const audit = await createAudit({
      mall_id: mallId,
      auditor_primary: auditData.primaryAuditor,
      auditor_secondary: auditData.secondaryAuditor,
      audit_date: auditData.date.toISOString().split('T')[0],
      audit_time: auditData.time,
      status: 'completed',
      responses: responses,
      category_skips: categorySkips,
      repeatable_blocks: repeatableBlocks,
      score: calculateScore(responses)
    });
    
    console.log('Auditoría guardada:', audit);
    onComplete(responses);
  } catch (error) {
    console.error('Error saving audit:', error);
    // Fallback: guardar en localStorage
    localStorage.setItem('last-audit', JSON.stringify({ auditData, responses }));
  }
};
```

## 🔐 Seguridad

### Configuración Recomendada para Producción

1. **Habilitar autenticación de usuarios**:
   ```sql
   -- Cambiar políticas RLS para requerir autenticación
   CREATE POLICY "Usuarios autenticados pueden ver malls" ON malls
     FOR SELECT USING (auth.role() = 'authenticated');
   
   CREATE POLICY "Usuarios autenticados pueden crear audits" ON audits
     FOR INSERT WITH CHECK (auth.role() = 'authenticated');
   ```

2. **Agregar roles y permisos**:
   - Administradores: pueden crear/editar/eliminar centros
   - Auditores: solo pueden crear/ver auditorías
   - Lectores: solo pueden ver datos

3. **Validación de datos**:
   - Usar `CHECK` constraints en las columnas
   - Validar en el cliente antes de enviar a Supabase

## 🧪 Testing

### Verificar Conexión

```typescript
import { supabase } from './lib/supabase';

async function testConnection() {
  const { data, error } = await supabase.from('malls').select('count');
  if (error) {
    console.error('Error de conexión:', error);
  } else {
    console.log('Conexión exitosa!', data);
  }
}
```

## 📊 Monitoreo

Supabase proporciona:
- Dashboard de métricas
- Logs de API
- Monitor de performance
- Alerts configurables

Accede a **Project Settings** → **Database** → **Performance** para ver el uso.

## 🆘 Troubleshooting

### Error: "relation 'malls' does not exist"
- Verifica que ejecutaste el SQL de creación de tablas
- Revisa el esquema en el editor SQL de Supabase

### Error: "Invalid API key"
- Verifica que `.env` está correctamente configurado
- Asegúrate de usar `VITE_` como prefijo en Vite
- Reinicia el servidor de desarrollo después de cambiar `.env`

### Error: "Row Level Security policy violation"
- Verifica que las políticas RLS están configuradas
- Para desarrollo, puedes desactivar RLS temporalmente (no recomendado en producción)

## 📚 Recursos

- [Documentación de Supabase](https://supabase.com/docs)
- [Guía de Row Level Security](https://supabase.com/docs/guides/auth/row-level-security)
- [Supabase Storage](https://supabase.com/docs/guides/storage)
- [Supabase JS Client](https://supabase.com/docs/reference/javascript/introduction)

## ✅ Checklist de Configuración

- [ ] Proyecto creado en Supabase
- [ ] Tablas creadas (malls, audits, audit_pdfs)
- [ ] Índices creados
- [ ] RLS habilitado y políticas configuradas
- [ ] Storage bucket `audit-documents` creado
- [ ] Variables de entorno configuradas en `.env`
- [ ] Dependencias instaladas (`@supabase/supabase-js`)
- [ ] Conexión probada exitosamente
- [ ] Datos migrados de localStorage (opcional)

---

**Nota**: Esta aplicación está configurada para funcionar tanto con localStorage como con Supabase, permitiendo un fallback automático si Supabase no está disponible.
