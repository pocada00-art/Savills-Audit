import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Progress } from './ui/progress';
import { Badge } from './ui/badge';
import { CheckCircle2, AlertCircle, Download, Home } from 'lucide-react';
import { questionnaire } from '../data/questionnaire';
import { AuditSetupData } from './AuditSetup';

interface QuestionResponse {
  value: number | string | null;
  observations?: string;
  images?: string[];
}

interface ResponseData {
  [questionId: number]: QuestionResponse;
}

interface AuditSummaryProps {
  auditData: AuditSetupData;
  responses: ResponseData;
  onReturnHome: () => void;
}

export function AuditSummary({ auditData, responses, onReturnHome }: AuditSummaryProps) {
  const calculateScore = () => {
    let totalPoints = 0;
    let maxPossiblePoints = 0;

    questionnaire.forEach(question => {
      if (question.coefficient === 'texto') return;

      const responseData = responses[question.id];
      if (!responseData || responseData.value === null || responseData.value === undefined) return;

      const coefficient = question.coefficient as number;
      const responseValue = typeof responseData.value === 'number' ? responseData.value : 0;
      
      const maxQuestionValue = 2; // Maximum value is 2 (Excelente)

      totalPoints += responseValue * coefficient;
      maxPossiblePoints += maxQuestionValue * coefficient;
    });

    if (maxPossiblePoints === 0) return 0;
    return Math.round((totalPoints / maxPossiblePoints) * 100);
  };

  const getCriticalIssues = () => {
    const issues: string[] = [];
    questionnaire.forEach(question => {
      if (question.coefficient === 'texto') return;
      
      const responseData = responses[question.id];
      if (!responseData) return;
      
      const coefficient = question.coefficient as number;
      const responseValue = responseData.value;
      
      if (responseValue === -1 || (responseValue === 0 && coefficient === 2)) {
        issues.push(question.questionES);
      }
    });
    return issues;
  };

  const getResponseStats = () => {
    let answered = 0;
    let total = 0;
    
    questionnaire.forEach(question => {
      total++;
      if (responses[question.id] !== undefined) {
        answered++;
      }
    });
    
    return { answered, total };
  };

  const score = calculateScore();
  const criticalIssues = getCriticalIssues();
  const stats = getResponseStats();

  const getScoreColor = (score: number) => {
    if (score >= 90) return 'text-green-600';
    if (score >= 75) return 'text-yellow-600';
    if (score >= 60) return 'text-orange-600';
    return 'text-red-600';
  };

  const getScoreBadge = (score: number) => {
    if (score >= 90) return { label: 'Excelente', variant: 'default' as const, color: 'bg-green-600' };
    if (score >= 75) return { label: 'Bueno', variant: 'secondary' as const, color: 'bg-yellow-600' };
    if (score >= 60) return { label: 'Regular', variant: 'secondary' as const, color: 'bg-orange-600' };
    return { label: 'Deficiente', variant: 'destructive' as const, color: 'bg-red-600' };
  };

  const scoreBadge = getScoreBadge(score);

  return (
    <div className="min-h-screen bg-background p-6">
      <div className="max-w-4xl mx-auto space-y-6">
        {/* Success header */}
        <Card className="border-green-200 bg-green-50">
          <CardContent className="pt-6 pb-6">
            <div className="flex flex-col items-center text-center">
              <div className="bg-green-600 p-4 rounded-full mb-4">
                <CheckCircle2 className="h-12 w-12 text-white" />
              </div>
              <h1 className="text-2xl text-foreground mb-2">
                ¡Auditoría Completada!
              </h1>
              <p className="text-muted-foreground">
                La auditoría se ha guardado exitosamente
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Audit info */}
        <Card>
          <CardHeader>
            <CardTitle>Información de la Auditoría</CardTitle>
          </CardHeader>
          <CardContent className="grid md:grid-cols-2 gap-4">
            <div>
              <p className="text-sm text-muted-foreground">Centro Comercial</p>
              <p className="text-foreground">{auditData.mall}</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Auditor Principal</p>
              <p className="text-foreground">{auditData.primaryAuditor}</p>
            </div>
            {auditData.secondaryAuditor && (
              <div>
                <p className="text-sm text-muted-foreground">Auditor Secundario</p>
                <p className="text-foreground">{auditData.secondaryAuditor}</p>
              </div>
            )}
            <div>
              <p className="text-sm text-muted-foreground">Fecha y Hora</p>
              <p className="text-foreground">
                {auditData.date.toLocaleDateString('es-ES')} a las {auditData.time}
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Overall score */}
        <Card>
          <CardHeader>
            <CardTitle>Puntuación General</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center justify-between mb-4">
              <div>
                <div className={`text-5xl ${getScoreColor(score)}`}>
                  {score}%
                </div>
                <p className="text-sm text-muted-foreground mt-1">
                  {stats.answered} de {stats.total} preguntas respondidas
                </p>
              </div>
              <Badge className={scoreBadge.color}>
                {scoreBadge.label}
              </Badge>
            </div>
            <Progress value={score} className="h-3" />
          </CardContent>
        </Card>

        {/* Critical issues */}
        {criticalIssues.length > 0 && (
          <Card className="border-red-200 bg-red-50">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-red-900">
                <AlertCircle className="h-5 w-5" />
                Problemas Críticos Detectados
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-red-800 mb-3">
                Se encontraron {criticalIssues.length} problemas que requieren atención inmediata:
              </p>
              <ul className="space-y-2">
                {criticalIssues.slice(0, 10).map((issue, index) => (
                  <li key={index} className="text-sm text-red-900 flex items-start gap-2">
                    <AlertCircle className="h-4 w-4 mt-0.5 flex-shrink-0" />
                    <span>{issue}</span>
                  </li>
                ))}
                {criticalIssues.length > 10 && (
                  <li className="text-sm text-red-800 italic">
                    ... y {criticalIssues.length - 10} problemas más
                  </li>
                )}
              </ul>
            </CardContent>
          </Card>
        )}

        {/* Actions */}
        <div className="flex gap-4">
          <Button
            variant="outline"
            className="flex-1 gap-2"
            size="lg"
          >
            <Download className="h-5 w-5" />
            Descargar Informe PDF
          </Button>
          <Button
            onClick={onReturnHome}
            className="flex-1 gap-2 bg-accent text-accent-foreground hover:bg-accent/90"
            size="lg"
          >
            <Home className="h-5 w-5" />
            Volver al Inicio
          </Button>
        </div>
      </div>
    </div>
  );
}
