import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Textarea } from './ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Progress } from './ui/progress';
import { Separator } from './ui/separator';
import { Badge } from './ui/badge';
import { Alert, AlertDescription } from './ui/alert';
import { Save, Send, AlertCircle, ChevronLeft, ChevronRight, Plus, Trash2 } from 'lucide-react';
import { questionnaire, getCategories, Question, getQuestionsByCategory } from '../data/questionnaire';

type ResponseValue = number | string | null;

interface ResponseData {
  [questionId: number]: ResponseValue;
}

interface RepeatableBlockInstance {
  id: string;
  blockType: string;
  responses: ResponseData;
}

const RESPONSE_OPTIONS = [
  { value: null, label: '—', icon: '—', color: 'bg-gray-100 text-gray-600 border-gray-300', description: 'No Aplica' },
  { value: -1, label: '-1', icon: '🚨', color: 'bg-black text-white border-black', description: 'Defecto Importante' },
  { value: 0, label: '0', icon: '❌', color: 'bg-red-100 text-red-700 border-red-300', description: 'No Cumple' },
  { value: 0.5, label: '0.5', icon: '⚠️', color: 'bg-yellow-100 text-yellow-700 border-yellow-300', description: 'Parcial' },
  { value: 1, label: '1', icon: '✅', color: 'bg-green-100 text-green-700 border-green-300', description: 'Cumple' },
  { value: 2, label: '2', icon: '⭐', color: 'bg-amber-100 text-amber-700 border-amber-300', description: 'Excelente' },
];

export function NewAudit() {
  const [currentCategoryIndex, setCurrentCategoryIndex] = useState(0);
  const [responses, setResponses] = useState<ResponseData>({});
  const [repeatableBlocks, setRepeatableBlocks] = useState<RepeatableBlockInstance[]>([]);
  const [selectedMall, setSelectedMall] = useState('');
  const [auditor, setAuditor] = useState('');
  const [auditDate, setAuditDate] = useState('2025-10-29');
  const [auditTime, setAuditTime] = useState('');

  const categories = getCategories();
  const currentCategory = categories[currentCategoryIndex];
  const categoryQuestions = getQuestionsByCategory(currentCategory);
  const progress = ((currentCategoryIndex + 1) / categories.length) * 100;

  // Filtrar preguntas principales (sin bloque repetible) y las que tienen bloques
  const mainQuestions = categoryQuestions.filter(q => !q.repeatableBlock);
  const repeatableBlockTypes = [...new Set(categoryQuestions.filter(q => q.repeatableBlock).map(q => q.repeatableBlock))];

  const handleResponse = (questionId: number, value: ResponseValue) => {
    setResponses(prev => ({
      ...prev,
      [questionId]: value
    }));
  };

  const handleRepeatableResponse = (blockId: string, questionId: number, value: ResponseValue) => {
    setRepeatableBlocks(prev =>
      prev.map(block =>
        block.id === blockId
          ? { ...block, responses: { ...block.responses, [questionId]: value } }
          : block
      )
    );
  };

  const addRepeatableBlock = (blockType: string) => {
    const newBlock: RepeatableBlockInstance = {
      id: `${blockType}-${Date.now()}`,
      blockType,
      responses: {}
    };
    setRepeatableBlocks(prev => [...prev, newBlock]);
  };

  const removeRepeatableBlock = (blockId: string) => {
    setRepeatableBlocks(prev => prev.filter(block => block.id !== blockId));
  };

  const calculateScore = (questionsToEvaluate: Question[], responsesData: ResponseData) => {
    let totalPoints = 0;
    let maxPossiblePoints = 0;

    questionsToEvaluate.forEach(question => {
      if (question.coefficient === 'texto') return; // Skip text questions

      const response = responsesData[question.id];
      
      // Skip questions marked as "No Aplica" (null)
      if (response === null || response === undefined) return;

      const coefficient = question.coefficient as number;
      const responseValue = typeof response === 'number' ? response : 0;
      
      // Determine max possible value for this question (1 or 2)
      const maxQuestionValue = RESPONSE_OPTIONS
        .filter(opt => opt.value !== null && typeof opt.value === 'number')
        .reduce((max, opt) => Math.max(max, opt.value as number), 0);

      totalPoints += responseValue * coefficient;
      maxPossiblePoints += maxQuestionValue * coefficient;
    });

    if (maxPossiblePoints === 0) return 0;
    return Math.round((totalPoints / maxPossiblePoints) * 100);
  };

  const calculateCategoryScore = () => {
    const allCategoryResponses = { ...responses };
    
    // Add responses from repeatable blocks of this category
    repeatableBlocks
      .filter(block => {
        const blockQuestions = categoryQuestions.filter(q => q.repeatableBlock === block.blockType);
        return blockQuestions.length > 0;
      })
      .forEach(block => {
        Object.assign(allCategoryResponses, block.responses);
      });

    return calculateScore(categoryQuestions, allCategoryResponses);
  };

  const calculateOverallScore = () => {
    const allResponses = { ...responses };
    
    // Add all repeatable block responses
    repeatableBlocks.forEach(block => {
      Object.assign(allResponses, block.responses);
    });

    return calculateScore(questionnaire, allResponses);
  };

  const getCriticalIssues = () => {
    const issues: string[] = [];
    const allResponses = { ...responses };
    
    repeatableBlocks.forEach(block => {
      Object.assign(allResponses, block.responses);
    });

    questionnaire.forEach(question => {
      if (question.coefficient === 'texto') return;
      
      const response = allResponses[question.id];
      const coefficient = question.coefficient as number;
      
      // Critical if response is -1 or (0 and coefficient is 2)
      if (response === -1 || (response === 0 && coefficient === 2)) {
        issues.push(question.questionES);
      }
    });

    return issues;
  };

  const renderQuestion = (question: Question, responseData: ResponseData, onResponseChange: (id: number, value: ResponseValue) => void) => {
    const isTextQuestion = question.coefficient === 'texto';
    const currentResponse = responseData[question.id];

    return (
      <div key={question.id} className="space-y-3 p-4 bg-gray-50 rounded-lg">
        <div className="space-y-1">
          <div className="flex items-start justify-between gap-4">
            <p className="text-sm text-gray-900 flex-1">{question.questionES}</p>
            {!isTextQuestion && question.coefficient === 2 && (
              <Badge variant="destructive" className="text-xs flex-shrink-0">
                x2
              </Badge>
            )}
          </div>
          <p className="text-xs text-gray-500">{question.questionEN}</p>
          {question.themeES && (
            <p className="text-xs text-blue-600">Tema: {question.themeES}</p>
          )}
        </div>

        {isTextQuestion ? (
          <Textarea
            value={(currentResponse as string) || ''}
            onChange={(e) => onResponseChange(question.id, e.target.value)}
            placeholder="Escribe tu respuesta..."
            rows={3}
            className="w-full"
          />
        ) : (
          <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
            {RESPONSE_OPTIONS.map((option) => {
              const isSelected = currentResponse === option.value;
              return (
                <button
                  key={`${question.id}-${option.value}`}
                  onClick={() => onResponseChange(question.id, option.value)}
                  className={`
                    flex flex-col items-center justify-center p-3 rounded-lg border-2 transition-all
                    ${isSelected ? option.color + ' ring-2 ring-offset-2 ring-blue-500' : 'bg-white border-gray-200 hover:border-gray-300'}
                  `}
                  title={option.description}
                >
                  <span className="text-xl mb-1">{option.icon}</span>
                  <span className="text-xs">{option.label}</span>
                </button>
              );
            })}
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <Card>
        <CardHeader>
          <CardTitle>Nueva Auditoría</CardTitle>
          <CardDescription>
            Completa el cuestionario de auditoría del centro comercial
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="mall-select">Centro Comercial</Label>
              <Select value={selectedMall} onValueChange={setSelectedMall}>
                <SelectTrigger id="mall-select">
                  <SelectValue placeholder="Selecciona un centro" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="1">C.C. Plaza Eboli</SelectItem>
                  <SelectItem value="2">C.C: Tres Aguas</SelectItem>
                  <SelectItem value="3">P.C. Way Dos Hermanas</SelectItem>
                  <SelectItem value="4">P.C.Plaza Nueva</SelectItem>
                  <SelectItem value="5">C.C. Oasiz</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="auditor">Auditor</Label>
              <Input
                id="auditor"
                placeholder="Nombre del auditor"
                value={auditor}
                onChange={(e) => setAuditor(e.target.value)}
              />
            </div>
          </div>
          <div className="grid md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="date">Fecha</Label>
              <Input
                id="date"
                type="date"
                value={auditDate}
                onChange={(e) => setAuditDate(e.target.value)}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="time">Hora</Label>
              <Input
                id="time"
                type="time"
                value={auditTime}
                onChange={(e) => setAuditTime(e.target.value)}
              />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Progress */}
      <Card>
        <CardContent className="pt-6">
          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-gray-600">Progreso de la auditoría</span>
              <span className="text-gray-900">
                {currentCategoryIndex + 1} de {categories.length} categorías
              </span>
            </div>
            <Progress value={progress} className="h-2" />
            <div className="flex justify-between text-xs text-gray-500">
              <span>{currentCategory}</span>
              <span>{Math.round(progress)}%</span>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Legend */}
      <Card>
        <CardHeader>
          <CardTitle className="text-sm">Leyenda de Respuestas</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-2">
            {RESPONSE_OPTIONS.map((option) => (
              <div key={option.label} className={`flex flex-col items-center p-2 rounded-lg border ${option.color}`}>
                <span className="text-xl mb-1">{option.icon}</span>
                <span className="text-xs text-center">{option.description}</span>
                <span className="text-xs opacity-75">{option.label}</span>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Main Questions Section */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle>{currentCategory}</CardTitle>
              <CardDescription>
                Responde las siguientes preguntas
              </CardDescription>
            </div>
            <Badge variant="outline" className="text-base px-4 py-2">
              {calculateCategoryScore()}%
            </Badge>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          {mainQuestions.length > 0 ? (
            mainQuestions.map((question) => renderQuestion(question, responses, handleResponse))
          ) : (
            <p className="text-sm text-gray-500 text-center py-8">
              No hay preguntas principales en esta categoría
            </p>
          )}
        </CardContent>
      </Card>

      {/* Repeatable Blocks */}
      {repeatableBlockTypes.map((blockType) => {
        const blockQuestions = categoryQuestions.filter(q => q.repeatableBlock === blockType);
        const blockInstances = repeatableBlocks.filter(b => b.blockType === blockType);

        return (
          <div key={blockType} className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-gray-900">Sección Repetible: {blockType}</h3>
              <Button
                variant="outline"
                size="sm"
                onClick={() => addRepeatableBlock(blockType!)}
                className="gap-2"
              >
                <Plus className="h-4 w-4" />
                Agregar {blockType}
              </Button>
            </div>

            {blockInstances.map((blockInstance, index) => (
              <Card key={blockInstance.id} className="border-blue-200">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-base">
                      {blockType} #{index + 1}
                    </CardTitle>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => removeRepeatableBlock(blockInstance.id)}
                      className="text-red-600 hover:text-red-700 hover:bg-red-50"
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  {blockQuestions.map((question) =>
                    renderQuestion(
                      question,
                      blockInstance.responses,
                      (id, value) => handleRepeatableResponse(blockInstance.id, id, value)
                    )
                  )}
                </CardContent>
              </Card>
            ))}

            {blockInstances.length === 0 && (
              <Card className="border-dashed">
                <CardContent className="py-8 text-center">
                  <p className="text-sm text-gray-500 mb-4">
                    No hay instancias de "{blockType}" agregadas
                  </p>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => addRepeatableBlock(blockType!)}
                    className="gap-2"
                  >
                    <Plus className="h-4 w-4" />
                    Agregar primera instancia
                  </Button>
                </CardContent>
              </Card>
            )}
          </div>
        );
      })}

      {/* Navigation */}
      <Card>
        <CardContent className="pt-6">
          <div className="flex gap-2">
            <Button
              variant="outline"
              onClick={() => setCurrentCategoryIndex(Math.max(0, currentCategoryIndex - 1))}
              disabled={currentCategoryIndex === 0}
              className="flex-1 gap-2"
            >
              <ChevronLeft className="h-4 w-4" />
              Anterior
            </Button>
            {currentCategoryIndex < categories.length - 1 ? (
              <Button
                onClick={() => setCurrentCategoryIndex(currentCategoryIndex + 1)}
                className="flex-1 gap-2"
              >
                Siguiente
                <ChevronRight className="h-4 w-4" />
              </Button>
            ) : (
              <Button
                variant="default"
                onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                className="flex-1"
              >
                Ver Resumen Final
              </Button>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Summary */}
      <Card>
        <CardHeader>
          <CardTitle>Resumen de Auditoría</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {categories.map((category, index) => {
              const catQuestions = getQuestionsByCategory(category);
              const catResponses = { ...responses };
              
              repeatableBlocks.forEach(block => {
                const blockBelongsToCategory = catQuestions.some(q => q.repeatableBlock === block.blockType);
                if (blockBelongsToCategory) {
                  Object.assign(catResponses, block.responses);
                }
              });
              
              const score = calculateScore(catQuestions, catResponses);
              
              return (
                <button
                  key={category}
                  onClick={() => setCurrentCategoryIndex(index)}
                  className={`p-4 text-left rounded-lg border-2 transition-all ${
                    index === currentCategoryIndex
                      ? 'border-blue-500 bg-blue-50'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <div className="text-xs text-gray-500 mb-1">Categoría {index + 1}</div>
                  <div className="text-sm text-gray-900 mb-2 line-clamp-2">{category}</div>
                  <div className="text-lg text-blue-600">{score}%</div>
                </button>
              );
            })}
          </div>

          <Separator />

          <div className="flex items-center justify-between p-4 bg-blue-50 rounded-lg">
            <div>
              <div className="text-sm text-gray-600">Puntuación General</div>
              <div className="text-3xl text-blue-600">{calculateOverallScore()}%</div>
            </div>
            {getCriticalIssues().length > 0 && (
              <Badge variant="destructive" className="gap-1 text-base px-4 py-2">
                <AlertCircle className="h-4 w-4" />
                {getCriticalIssues().length} críticos
              </Badge>
            )}
          </div>

          {getCriticalIssues().length > 0 && (
            <Alert variant="destructive">
              <AlertCircle className="h-4 w-4" />
              <AlertDescription>
                <div className="space-y-2">
                  <p className="font-medium">
                    Se encontraron {getCriticalIssues().length} problemas críticos:
                  </p>
                  <ul className="list-disc list-inside text-sm space-y-1">
                    {getCriticalIssues().slice(0, 5).map((issue, index) => (
                      <li key={index} className="text-xs">{issue}</li>
                    ))}
                    {getCriticalIssues().length > 5 && (
                      <li className="text-xs italic">
                        y {getCriticalIssues().length - 5} problemas más...
                      </li>
                    )}
                  </ul>
                </div>
              </AlertDescription>
            </Alert>
          )}

          <div className="flex gap-2 pt-4">
            <Button variant="outline" className="flex-1 gap-2">
              <Save className="h-4 w-4" />
              Guardar Borrador
            </Button>
            <Button className="flex-1 gap-2">
              <Send className="h-4 w-4" />
              Enviar Auditoría
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
