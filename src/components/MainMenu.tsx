import { useEffect, useState } from 'react';
import { Card, CardContent } from './ui/card';
import { Button } from './ui/button';
import { PlusCircle, BarChart3, Settings, PlayCircle, FileText, Building2, LayoutDashboard } from 'lucide-react';
import { t } from '../lib/translations';

interface MainMenuProps {
  onNavigate: (screen: 'audit-setup' | 'reports' | 'settings' | 'dashboard' | 'audits' | 'malls') => void;
  onContinueAudit?: () => void;
  language: 'es' | 'en';
}

export function MainMenu({ onNavigate, onContinueAudit, language }: MainMenuProps) {
  const [hasInProgressAudit, setHasInProgressAudit] = useState(false);

  useEffect(() => {
    const savedAudit = localStorage.getItem('audit-progress');
    setHasInProgressAudit(!!savedAudit);
  }, []);

  const menuItems = [
    {
      id: 'audit-setup' as const,
      titleES: 'Nueva Auditoría',
      titleEN: 'New Audit',
      descriptionES: 'Iniciar un nuevo cuestionario de auditoría',
      descriptionEN: 'Start a new audit questionnaire',
      icon: PlusCircle,
      color: 'bg-green-500 hover:bg-green-600',
    },
    {
      id: 'dashboard' as const,
      titleES: 'Dashboard',
      titleEN: 'Dashboard',
      descriptionES: 'Panel de control y estadísticas',
      descriptionEN: 'Control panel and statistics',
      icon: LayoutDashboard,
      color: 'bg-blue-500 hover:bg-blue-600',
    },
    {
      id: 'audits' as const,
      titleES: 'Historial',
      titleEN: 'History',
      descriptionES: 'Ver auditorías anteriores',
      descriptionEN: 'View previous audits',
      icon: FileText,
      color: 'bg-purple-500 hover:bg-purple-600',
    },
    {
      id: 'malls' as const,
      titleES: 'Centros Comerciales',
      titleEN: 'Shopping Centers',
      descriptionES: 'Gestionar centros comerciales',
      descriptionEN: 'Manage shopping centers',
      icon: Building2,
      color: 'bg-orange-500 hover:bg-orange-600',
    },
    {
      id: 'reports' as const,
      titleES: 'Informes y Comparativas',
      titleEN: 'Reports and Analytics',
      descriptionES: 'Ver reportes y análisis de auditorías',
      descriptionEN: 'View reports and audit analytics',
      icon: BarChart3,
      color: 'bg-indigo-500 hover:bg-indigo-600',
    },
    {
      id: 'settings' as const,
      titleES: 'Configuración',
      titleEN: 'Settings',
      descriptionES: 'Ajustes de la aplicación',
      descriptionEN: 'Application settings',
      icon: Settings,
      color: 'bg-gray-500 hover:bg-gray-600',
    },
  ];

  return (
    <div className="min-h-screen bg-background p-6">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-3xl text-foreground mb-2">Savills Audit</h1>
          <p className="text-muted-foreground">
            {language === 'es' ? 'Selecciona una opción para comenzar' : 'Select an option to begin'}
          </p>
        </div>

        {/* Continuar Encuesta Button */}
        {hasInProgressAudit && onContinueAudit && (
          <Card className="mb-6 border-2 border-accent bg-accent/5">
            <CardContent className="pt-4 pb-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <PlayCircle className="h-8 w-8 text-accent" />
                  <div>
                    <h3 className="text-lg text-foreground">
                      {language === 'es' ? 'Encuesta en Progreso' : 'Survey in Progress'}
                    </h3>
                    <p className="text-sm text-muted-foreground">
                      {language === 'es' 
                        ? 'Tienes una encuesta sin finalizar. Continúa donde lo dejaste.'
                        : 'You have an unfinished survey. Continue where you left off.'
                      }
                    </p>
                  </div>
                </div>
                <Button 
                  onClick={onContinueAudit}
                  className="bg-accent text-accent-foreground hover:bg-accent/90"
                >
                  {language === 'es' ? 'Continuar Encuesta' : 'Continue Survey'}
                </Button>
              </div>
            </CardContent>
          </Card>
        )}

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const title = language === 'es' ? item.titleES : item.titleEN;
            const description = language === 'es' ? item.descriptionES : item.descriptionEN;
            
            return (
              <Card
                key={item.id}
                className="cursor-pointer hover:shadow-lg transition-all hover:-translate-y-1 border-2 border-transparent hover:border-accent"
                onClick={() => onNavigate(item.id)}
              >
                <CardContent className="pt-6 pb-6">
                  <div className="flex flex-col items-center text-center space-y-4">
                    <div className={`${item.color} p-6 rounded-2xl transition-colors`}>
                      <Icon className="h-12 w-12 text-white" />
                    </div>
                    <div>
                      <h3 className="text-lg text-foreground mb-2">{title}</h3>
                      <p className="text-sm text-muted-foreground">{description}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </div>
  );
}
