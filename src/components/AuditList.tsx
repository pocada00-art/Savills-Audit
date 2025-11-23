import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Badge } from './ui/badge';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from './ui/select';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from './ui/table';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from './ui/dialog';
import {
  Search,
  Download,
  Eye,
  CheckCircle2,
  XCircle,
  AlertCircle,
  Calendar,
  User,
  Building2,
} from 'lucide-react';
import { Separator } from './ui/separator';
import { Progress } from './ui/progress';

export function AuditList() {
  return (
    <div className="container mx-auto px-4 py-8">
      <AuditListContent />
    </div>
  );
}

function AuditListContent() {
  const [searchQuery, setSearchQuery] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');
  const [selectedAudit, setSelectedAudit] = useState<number | null>(null);

  const audits = [
    {
      id: 1,
      mall: 'C.C. Plaza Eboli',
      auditor: 'María García',
      date: '2025-10-28',
      time: '10:30',
      score: 92,
      status: 'completed',
      criticalIssues: 0,
      sections: {
        cleanliness: 95,
        security: 90,
        customer: 92,
        infrastructure: 88,
        accessibility: 95,
      },
    },
    {
      id: 2,
      mall: 'C.C. Tres Aguas',
      auditor: 'Juan Pérez',
      date: '2025-10-27',
      time: '14:00',
      score: 78,
      status: 'completed',
      criticalIssues: 2,
      sections: {
        cleanliness: 80,
        security: 75,
        customer: 82,
        infrastructure: 70,
        accessibility: 83,
      },
    },
    {
      id: 3,
      mall: 'C.C. Luz de Castilla',
      auditor: 'Ana Martínez',
      date: '2025-10-26',
      time: '11:15',
      score: 88,
      status: 'completed',
      criticalIssues: 1,
      sections: {
        cleanliness: 90,
        security: 88,
        customer: 85,
        infrastructure: 87,
        accessibility: 90,
      },
    },
    {
      id: 4,
      mall: 'P.C. Way Dos Hermanas',
      auditor: 'Carlos López',
      date: '2025-10-25',
      time: '16:45',
      score: 65,
      status: 'review',
      criticalIssues: 5,
      sections: {
        cleanliness: 70,
        security: 60,
        customer: 68,
        infrastructure: 55,
        accessibility: 72,
      },
    },
    {
      id: 5,
      mall: 'C.C. Oasiz',
      auditor: 'Laura Fernández',
      date: '2025-10-24',
      time: '09:00',
      score: 85,
      status: 'completed',
      criticalIssues: 1,
      sections: {
        cleanliness: 88,
        security: 85,
        customer: 83,
        infrastructure: 82,
        accessibility: 87,
      },
    },
    {
      id: 6,
      mall: 'P.C. Plaza Nueva',
      auditor: 'Roberto Sánchez',
      date: '2025-10-22',
      time: '13:30',
      score: 90,
      status: 'completed',
      criticalIssues: 0,
      sections: {
        cleanliness: 92,
        security: 89,
        customer: 91,
        infrastructure: 88,
        accessibility: 90,
      },
    },
  ];

  const filteredAudits = audits.filter((audit) => {
    const matchesSearch =
      audit.mall.toLowerCase().includes(searchQuery.toLowerCase()) ||
      audit.auditor.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = filterStatus === 'all' || audit.status === filterStatus;
    return matchesSearch && matchesStatus;
  });

  const getScoreBadge = (score: number) => {
    if (score >= 90) return <Badge className="bg-green-100 text-green-700">Excelente</Badge>;
    if (score >= 75) return <Badge className="bg-yellow-100 text-yellow-700">Bueno</Badge>;
    if (score >= 60) return <Badge className="bg-orange-100 text-orange-700">Regular</Badge>;
    return <Badge className="bg-red-100 text-red-700">Deficiente</Badge>;
  };

  const getStatusBadge = (status: string) => {
    if (status === 'completed') {
      return (
        <Badge variant="default" className="gap-1">
          <CheckCircle2 className="h-3 w-3" />
          Completada
        </Badge>
      );
    }
    if (status === 'review') {
      return (
        <Badge variant="secondary" className="gap-1">
          <AlertCircle className="h-3 w-3" />
          En revisión
        </Badge>
      );
    }
    return (
      <Badge variant="outline" className="gap-1">
        <XCircle className="h-3 w-3" />
        Pendiente
      </Badge>
    );
  };

  const audit = selectedAudit ? audits.find((a) => a.id === selectedAudit) : null;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
        <div>
          <h2 className="text-gray-900">Historial de Auditorías</h2>
          <p className="text-sm text-gray-500">
            {filteredAudits.length} auditorías registradas
          </p>
        </div>
        <Button className="gap-2" variant="outline">
          <Download className="h-4 w-4" />
          Exportar Reporte
        </Button>
      </div>

      {/* Filters */}
      <Card>
        <CardContent className="pt-6">
          <div className="grid md:grid-cols-3 gap-4">
            <div className="md:col-span-2 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
              <Input
                placeholder="Buscar por centro o auditor..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
            <Select value={filterStatus} onValueChange={setFilterStatus}>
              <SelectTrigger>
                <SelectValue placeholder="Filtrar por estado" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Todos los estados</SelectItem>
                <SelectItem value="completed">Completadas</SelectItem>
                <SelectItem value="review">En revisión</SelectItem>
                <SelectItem value="pending">Pendientes</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Audits Table */}
      <Card>
        <CardContent className="pt-6">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Centro Comercial</TableHead>
                <TableHead>Auditor</TableHead>
                <TableHead>Fecha</TableHead>
                <TableHead>Puntuación</TableHead>
                <TableHead>Estado</TableHead>
                <TableHead>Problemas</TableHead>
                <TableHead className="text-right">Acciones</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredAudits.map((audit) => (
                <TableRow key={audit.id}>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <Building2 className="h-4 w-4 text-gray-400" />
                      <span>{audit.mall}</span>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <User className="h-4 w-4 text-gray-400" />
                      <span className="text-sm text-gray-600">{audit.auditor}</span>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2 text-sm text-gray-600">
                      <Calendar className="h-4 w-4 text-gray-400" />
                      {audit.date}
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <span className="text-gray-900">{audit.score}/100</span>
                      {getScoreBadge(audit.score)}
                    </div>
                  </TableCell>
                  <TableCell>{getStatusBadge(audit.status)}</TableCell>
                  <TableCell>
                    {audit.criticalIssues > 0 ? (
                      <Badge variant="destructive" className="gap-1">
                        <AlertCircle className="h-3 w-3" />
                        {audit.criticalIssues}
                      </Badge>
                    ) : (
                      <Badge className="bg-green-100 text-green-700 gap-1">
                        <CheckCircle2 className="h-3 w-3" />
                        Ninguno
                      </Badge>
                    )}
                  </TableCell>
                  <TableCell className="text-right">
                    <Dialog>
                      <DialogTrigger asChild>
                        <Button
                          variant="ghost"
                          size="sm"
                          className="gap-2"
                          onClick={() => setSelectedAudit(audit.id)}
                        >
                          <Eye className="h-4 w-4" />
                          Ver
                        </Button>
                      </DialogTrigger>
                      <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
                        {audit && (
                          <>
                            <DialogHeader>
                              <DialogTitle>Detalles de Auditoría</DialogTitle>
                              <DialogDescription>
                                Auditoría realizada en {audit.mall}
                              </DialogDescription>
                            </DialogHeader>
                            <div className="space-y-6 py-4">
                              {/* Header Info */}
                              <div className="grid grid-cols-2 gap-4">
                                <div>
                                  <div className="text-sm text-gray-500">Centro Comercial</div>
                                  <div className="text-gray-900">{audit.mall}</div>
                                </div>
                                <div>
                                  <div className="text-sm text-gray-500">Auditor</div>
                                  <div className="text-gray-900">{audit.auditor}</div>
                                </div>
                                <div>
                                  <div className="text-sm text-gray-500">Fecha y Hora</div>
                                  <div className="text-gray-900">
                                    {audit.date} a las {audit.time}
                                  </div>
                                </div>
                                <div>
                                  <div className="text-sm text-gray-500">Estado</div>
                                  <div className="mt-1">{getStatusBadge(audit.status)}</div>
                                </div>
                              </div>

                              <Separator />

                              {/* Overall Score */}
                              <div className="bg-gray-50 p-6 rounded-lg">
                                <div className="flex items-center justify-between mb-2">
                                  <h3 className="text-gray-900">Puntuación General</h3>
                                  <div className="flex items-center gap-2">
                                    <span className="text-gray-900">{audit.score}/100</span>
                                    {getScoreBadge(audit.score)}
                                  </div>
                                </div>
                                <Progress value={audit.score} className="h-3" />
                              </div>

                              {/* Sections Scores */}
                              <div>
                                <h3 className="text-gray-900 mb-4">Puntuación por Sección</h3>
                                <div className="space-y-4">
                                  <div>
                                    <div className="flex justify-between text-sm mb-2">
                                      <span className="text-gray-600">Limpieza y Mantenimiento</span>
                                      <span className="text-gray-900">
                                        {audit.sections.cleanliness}%
                                      </span>
                                    </div>
                                    <Progress value={audit.sections.cleanliness} className="h-2" />
                                  </div>
                                  <div>
                                    <div className="flex justify-between text-sm mb-2">
                                      <span className="text-gray-600">Seguridad</span>
                                      <span className="text-gray-900">{audit.sections.security}%</span>
                                    </div>
                                    <Progress value={audit.sections.security} className="h-2" />
                                  </div>
                                  <div>
                                    <div className="flex justify-between text-sm mb-2">
                                      <span className="text-gray-600">Atención al Cliente</span>
                                      <span className="text-gray-900">{audit.sections.customer}%</span>
                                    </div>
                                    <Progress value={audit.sections.customer} className="h-2" />
                                  </div>
                                  <div>
                                    <div className="flex justify-between text-sm mb-2">
                                      <span className="text-gray-600">Infraestructura</span>
                                      <span className="text-gray-900">
                                        {audit.sections.infrastructure}%
                                      </span>
                                    </div>
                                    <Progress value={audit.sections.infrastructure} className="h-2" />
                                  </div>
                                  <div>
                                    <div className="flex justify-between text-sm mb-2">
                                      <span className="text-gray-600">Accesibilidad</span>
                                      <span className="text-gray-900">
                                        {audit.sections.accessibility}%
                                      </span>
                                    </div>
                                    <Progress value={audit.sections.accessibility} className="h-2" />
                                  </div>
                                </div>
                              </div>

                              {/* Critical Issues */}
                              {audit.criticalIssues > 0 && (
                                <div className="bg-red-50 border border-red-200 p-4 rounded-lg">
                                  <div className="flex items-center gap-2 mb-2">
                                    <AlertCircle className="h-5 w-5 text-red-600" />
                                    <h3 className="text-red-900">Problemas Críticos</h3>
                                  </div>
                                  <p className="text-sm text-red-700">
                                    Se encontraron {audit.criticalIssues} problemas críticos que
                                    requieren atención inmediata.
                                  </p>
                                </div>
                              )}

                              {/* Actions */}
                              <div className="flex gap-2 pt-4">
                                <Button variant="outline" className="flex-1 gap-2">
                                  <Download className="h-4 w-4" />
                                  Descargar PDF
                                </Button>
                                <Button className="flex-1">Ver Detalles Completos</Button>
                              </div>
                            </div>
                          </>
                        )}
                      </DialogContent>
                    </Dialog>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>

          {filteredAudits.length === 0 && (
            <div className="py-12 text-center">
              <Search className="h-12 w-12 text-gray-400 mx-auto mb-4" />
              <h3 className="text-gray-900 mb-2">No se encontraron auditorías</h3>
              <p className="text-sm text-gray-500">
                No hay auditorías que coincidan con tus criterios de búsqueda
              </p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
