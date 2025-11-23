import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Building2, CheckCircle2, AlertCircle, Clock, TrendingUp } from 'lucide-react';
import { Progress } from './ui/progress';

export function Dashboard() {
  return (
    <div className="container mx-auto px-4 py-8">
      <DashboardContent />
    </div>
  );
}

function DashboardContent() {
  const stats = [
    {
      title: 'Total Centros',
      value: '24',
      icon: Building2,
      change: '+2 este mes',
      color: 'text-blue-600',
      bgColor: 'bg-blue-100',
    },
    {
      title: 'Auditorías Completadas',
      value: '156',
      icon: CheckCircle2,
      change: '+12 esta semana',
      color: 'text-green-600',
      bgColor: 'bg-green-100',
    },
    {
      title: 'Pendientes',
      value: '8',
      icon: Clock,
      change: 'Vencen en 7 días',
      color: 'text-orange-600',
      bgColor: 'bg-orange-100',
    },
    {
      title: 'Problemas Críticos',
      value: '3',
      icon: AlertCircle,
      change: 'Requieren atención',
      color: 'text-red-600',
      bgColor: 'bg-red-100',
    },
  ];

  const recentAudits = [
    {
      id: 1,
      mall: 'Plaza Norte',
      date: '2025-10-28',
      score: 92,
      status: 'completed',
      auditor: 'María García',
    },
    {
      id: 2,
      mall: 'Centro Comercial El Sol',
      date: '2025-10-27',
      score: 78,
      status: 'completed',
      auditor: 'Juan Pérez',
    },
    {
      id: 3,
      mall: 'Mall del Sur',
      date: '2025-10-26',
      score: 88,
      status: 'completed',
      auditor: 'Ana Martínez',
    },
    {
      id: 4,
      mall: 'Galería Plaza',
      date: '2025-10-25',
      score: 65,
      status: 'review',
      auditor: 'Carlos López',
    },
  ];

  const getScoreColor = (score: number) => {
    if (score >= 90) return 'text-green-600';
    if (score >= 75) return 'text-yellow-600';
    return 'text-red-600';
  };

  const getStatusBadge = (status: string) => {
    const variants = {
      completed: { label: 'Completada', variant: 'default' as const },
      review: { label: 'En revisión', variant: 'secondary' as const },
      pending: { label: 'Pendiente', variant: 'outline' as const },
    };
    const { label, variant } = variants[status as keyof typeof variants];
    return <Badge variant={variant}>{label}</Badge>;
  };

  return (
    <div className="space-y-6">
      {/* Stats Grid */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <Card key={index}>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm">{stat.title}</CardTitle>
                <div className={`${stat.bgColor} p-2 rounded-lg`}>
                  <Icon className={`h-4 w-4 ${stat.color}`} />
                </div>
              </CardHeader>
              <CardContent>
                <div className="text-gray-900">{stat.value}</div>
                <p className="text-xs text-gray-500 mt-1">{stat.change}</p>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Performance Overview */}
      <div className="grid gap-4 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Desempeño Mensual</CardTitle>
            <CardDescription>Promedio de calificaciones por categoría</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <div className="flex items-center justify-between text-sm">
                <span className="text-gray-600">Limpieza y Mantenimiento</span>
                <span className="text-gray-900">95%</span>
              </div>
              <Progress value={95} className="h-2" />
            </div>
            <div className="space-y-2">
              <div className="flex items-center justify-between text-sm">
                <span className="text-gray-600">Seguridad</span>
                <span className="text-gray-900">88%</span>
              </div>
              <Progress value={88} className="h-2" />
            </div>
            <div className="space-y-2">
              <div className="flex items-center justify-between text-sm">
                <span className="text-gray-600">Atención al Cliente</span>
                <span className="text-gray-900">92%</span>
              </div>
              <Progress value={92} className="h-2" />
            </div>
            <div className="space-y-2">
              <div className="flex items-center justify-between text-sm">
                <span className="text-gray-600">Infraestructura</span>
                <span className="text-gray-900">78%</span>
              </div>
              <Progress value={78} className="h-2" />
            </div>
            <div className="space-y-2">
              <div className="flex items-center justify-between text-sm">
                <span className="text-gray-600">Accesibilidad</span>
                <span className="text-gray-900">85%</span>
              </div>
              <Progress value={85} className="h-2" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Tendencia de Calificación</CardTitle>
            <CardDescription>Últimos 6 meses</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <TrendingUp className="h-5 w-5 text-green-600" />
                <span className="text-sm text-gray-600">
                  Mejora del 12% en el último trimestre
                </span>
              </div>
              <div className="grid grid-cols-6 gap-2 mt-6">
                {[82, 85, 83, 87, 89, 91].map((value, index) => (
                  <div key={index} className="flex flex-col items-center gap-2">
                    <div className="w-full bg-gray-100 rounded-lg overflow-hidden h-24 flex items-end">
                      <div
                        className="w-full bg-blue-600 rounded-t transition-all"
                        style={{ height: `${value}%` }}
                      />
                    </div>
                    <span className="text-xs text-gray-500">
                      {['May', 'Jun', 'Jul', 'Ago', 'Sep', 'Oct'][index]}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Recent Audits */}
      <Card>
        <CardHeader>
          <CardTitle>Auditorías Recientes</CardTitle>
          <CardDescription>Últimas auditorías realizadas</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {recentAudits.map((audit) => (
              <div
                key={audit.id}
                className="flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
              >
                <div className="flex-1">
                  <h4 className="text-gray-900">{audit.mall}</h4>
                  <p className="text-sm text-gray-500">
                    Auditado por {audit.auditor} • {audit.date}
                  </p>
                </div>
                <div className="flex items-center gap-4">
                  <div className="text-right">
                    <div className={`${getScoreColor(audit.score)}`}>
                      {audit.score}/100
                    </div>
                    <p className="text-xs text-gray-500">Puntuación</p>
                  </div>
                  {getStatusBadge(audit.status)}
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
