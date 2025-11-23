import { createClient } from '@supabase/supabase-js';

// Estas son variables de entorno de ejemplo
// En producción, usar variables de entorno reales
const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || 'https://your-project.supabase.co';
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || 'your-anon-key';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

// Tipos de datos para Supabase
export interface Mall {
  id: string;
  name: string;
  address: string;
  phone: string;
  email: string;
  created_at: string;
  updated_at: string;
}

export interface Audit {
  id: string;
  mall_id: string;
  auditor_primary: string;
  auditor_secondary?: string;
  audit_date: string;
  audit_time: string;
  status: 'draft' | 'completed';
  responses: any;
  score?: number;
  created_at: string;
  updated_at: string;
}

export interface AuditPDF {
  id: string;
  audit_id: string;
  file_url: string;
  file_name: string;
  created_at: string;
}

// Funciones para interactuar con Supabase

export async function getMalls() {
  const { data, error } = await supabase
    .from('malls')
    .select('*')
    .order('name');
  
  if (error) throw error;
  return data;
}

export async function createMall(mall: Omit<Mall, 'id' | 'created_at' | 'updated_at'>) {
  const { data, error } = await supabase
    .from('malls')
    .insert([mall])
    .select()
    .single();
  
  if (error) throw error;
  return data;
}

export async function updateMall(id: string, mall: Partial<Mall>) {
  const { data, error } = await supabase
    .from('malls')
    .update(mall)
    .eq('id', id)
    .select()
    .single();
  
  if (error) throw error;
  return data;
}

export async function deleteMall(id: string) {
  const { error } = await supabase
    .from('malls')
    .delete()
    .eq('id', id);
  
  if (error) throw error;
}

export async function getAudits() {
  const { data, error } = await supabase
    .from('audits')
    .select(`
      *,
      mall:malls(*)
    `)
    .order('created_at', { ascending: false });
  
  if (error) throw error;
  return data;
}

export async function createAudit(audit: Omit<Audit, 'id' | 'created_at' | 'updated_at'>) {
  const { data, error } = await supabase
    .from('audits')
    .insert([audit])
    .select()
    .single();
  
  if (error) throw error;
  return data;
}

export async function updateAudit(id: string, audit: Partial<Audit>) {
  const { data, error } = await supabase
    .from('audits')
    .update(audit)
    .eq('id', id)
    .select()
    .single();
  
  if (error) throw error;
  return data;
}

export async function saveAuditPDF(auditId: string, pdfBlob: Blob, fileName: string) {
  // Subir archivo a Supabase Storage
  const filePath = `audit-pdfs/${auditId}/${fileName}`;
  
  const { data: uploadData, error: uploadError } = await supabase.storage
    .from('audit-documents')
    .upload(filePath, pdfBlob, {
      contentType: 'application/pdf',
      upsert: true
    });
  
  if (uploadError) throw uploadError;
  
  // Obtener URL pública del archivo
  const { data: urlData } = supabase.storage
    .from('audit-documents')
    .getPublicUrl(filePath);
  
  // Guardar referencia en la base de datos
  const { data, error } = await supabase
    .from('audit_pdfs')
    .insert([{
      audit_id: auditId,
      file_url: urlData.publicUrl,
      file_name: fileName
    }])
    .select()
    .single();
  
  if (error) throw error;
  return data;
}

export async function getAuditPDFs(auditId: string) {
  const { data, error } = await supabase
    .from('audit_pdfs')
    .select('*')
    .eq('audit_id', auditId)
    .order('created_at', { ascending: false });
  
  if (error) throw error;
  return data;
}
