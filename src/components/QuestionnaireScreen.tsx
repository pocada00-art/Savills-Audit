import { useState, useRef, useEffect } from 'react';
import { Card, CardContent } from './ui/card';
import { Button } from './ui/button';
import { Textarea } from './ui/textarea';
import { Label } from './ui/label';
import { Progress } from './ui/progress';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from './ui/dialog';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from './ui/sheet';
import { ChevronLeft, ChevronRight, Save, Camera, Image as ImageIcon, X, Menu, Home as HomeIcon, List } from 'lucide-react';
import { questionnaire, Question, getCategories } from '../data/questionnaire';
import { AuditSetupData } from './AuditSetup';
import savillsLogo from 'figma:asset/f3db017007851c6d0487982fbce88c2ae225c294.png';
import { t } from '../lib/translations';

type ResponseValue = number | string | null;

interface QuestionResponse {
  value: ResponseValue;
  observations?: string;
  images?: string[];
}

interface ResponseData {
  [questionId: number]: QuestionResponse;
}

interface CategorySkip {
  [category: string]: boolean;
}

interface RepeatableBlocks {
  [blockKey: string]: number;
}

const RESPONSE_OPTIONS = [
  { value: null, label: '—', icon: '—', descriptionES: 'N/A', descriptionEN: 'N/A' },
  { value: -1, label: '-1', icon: '🚨', descriptionES: 'Defecto', descriptionEN: 'Defect' },
  { value: 0, label: '0', icon: '❌', descriptionES: 'No Cumple', descriptionEN: 'Fail' },
  { value: 0.5, label: '0.5', icon: '⚠️', descriptionES: 'Parcial', descriptionEN: 'Partial' },
  { value: 1, label: '1', icon: '✅', descriptionES: 'Cumple', descriptionEN: 'Pass' },
  { value: 2, label: '2', icon: '⭐', descriptionES: 'Excelente', descriptionEN: 'Excellent' },
];

const CATEGORY_COLORS: { [key: string]: string } = {
  'Llegada al centro': '#3b82f6',
  'Parking': '#8b5cf6',
  'Entrada del Centro': '#10b981',
  'Centro Comercial': '#f59e0b',
  'Aseos': '#06b6d4',
  'Recepción': '#ec4899',
  'Servicios para Niños': '#14b8a6',
  'Áreas de Descanso': '#6366f1',
};

const REPEATABLE_BLOCKS = ['parking', 'acceso', 'Nivel', 'aseos', 'PMR', 'bebes'];

interface QuestionnaireScreenProps {
  auditData: AuditSetupData;
  onComplete: (responses: ResponseData) => void;
  onBackToMenu: () => void;
  language: 'es' | 'en';
}

export function QuestionnaireScreen({ auditData, onComplete, onBackToMenu, language }: QuestionnaireScreenProps) {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [responses, setResponses] = useState<ResponseData>({});
  const [categorySkips, setCategorySkips] = useState<CategorySkip>({});
  const [repeatableBlocks, setRepeatableBlocks] = useState<RepeatableBlocks>({});
  const [showCategoryDialog, setShowCategoryDialog] = useState(true);
  const [showRepeatDialog, setShowRepeatDialog] = useState(false);
  const [showUnansweredDialog, setShowUnansweredDialog] = useState(false);
  const [showCategorySelector, setShowCategorySelector] = useState(false);
  const [reviewMode, setReviewMode] = useState(false);
  const [unansweredQuestionIds, setUnansweredQuestionIds] = useState<number[]>([]);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const currentQuestion = questionnaire[currentQuestionIndex];
  const currentCategory = language === 'es' ? currentQuestion.categoryES : currentQuestion.categoryEN;
  const categories = getCategories();
  
  // Auto-save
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
  }, [responses, currentQuestionIndex, categorySkips, repeatableBlocks, auditData]);

  // Load saved progress
  useEffect(() => {
    const saved = localStorage.getItem('audit-progress');
    if (saved) {
      const data = JSON.parse(saved);
      if (data.responses) setResponses(data.responses);
      if (data.categorySkips) setCategorySkips(data.categorySkips);
      if (data.repeatableBlocks) setRepeatableBlocks(data.repeatableBlocks);
      if (data.currentQuestionIndex) setCurrentQuestionIndex(data.currentQuestionIndex);
    }
  }, []);

  // Check if it's first question of new category
  const prevQuestion = currentQuestionIndex > 0 ? questionnaire[currentQuestionIndex - 1] : null;
  const isNewCategory = !prevQuestion || prevQuestion.categoryES !== currentQuestion.categoryES;
  
  useEffect(() => {
    if (isNewCategory && !categorySkips[currentCategory] && !reviewMode) {
      setShowCategoryDialog(true);
    }
  }, [currentQuestionIndex, reviewMode]);

  const handleCategoryResponse = (answer: boolean) => {
    if (!answer) {
      setCategorySkips(prev => ({ ...prev, [currentCategory]: true }));
      const nextCategoryIndex = questionnaire.findIndex((q, idx) => 
        idx > currentQuestionIndex && 
        (language === 'es' ? q.categoryES : q.categoryEN) !== currentCategory
      );
      if (nextCategoryIndex !== -1) {
        setCurrentQuestionIndex(nextCategoryIndex);
      } else {
        checkUnansweredAndFinish();
      }
    }
    setShowCategoryDialog(false);
  };

  const handleResponse = (value: ResponseValue) => {
    setResponses(prev => ({
      ...prev,
      [currentQuestion.id]: {
        ...prev[currentQuestion.id],
        value: value
      }
    }));
  };

  const handleObservationsChange = (observations: string) => {
    setResponses(prev => ({
      ...prev,
      [currentQuestion.id]: {
        ...prev[currentQuestion.id],
        value: prev[currentQuestion.id]?.value,
        observations: observations
      }
    }));
  };

  const handleImageUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = event.target.files;
    if (files && files.length > 0) {
      const file = files[0];
      const reader = new FileReader();
      reader.onloadend = () => {
        const imageUrl = reader.result as string;
        setResponses(prev => ({
          ...prev,
          [currentQuestion.id]: {
            ...prev[currentQuestion.id],
            value: prev[currentQuestion.id]?.value,
            images: [...(prev[currentQuestion.id]?.images || []), imageUrl]
          }
        }));
      };
      reader.readAsDataURL(file);
    }
  };

  const removeImage = (imageIndex: number) => {
    setResponses(prev => {
      const currentImages = prev[currentQuestion.id]?.images || [];
      return {
        ...prev,
        [currentQuestion.id]: {
          ...prev[currentQuestion.id],
          value: prev[currentQuestion.id]?.value,
          images: currentImages.filter((_, idx) => idx !== imageIndex)
        }
      };
    });
  };

  const handleNext = () => {
    // Si estamos en review mode, ir a la siguiente pregunta sin responder
    if (reviewMode) {
      const currentIdIndex = unansweredQuestionIds.indexOf(currentQuestion.id);
      if (currentIdIndex < unansweredQuestionIds.length - 1) {
        const nextId = unansweredQuestionIds[currentIdIndex + 1];
        const nextIndex = questionnaire.findIndex(q => q.id === nextId);
        setCurrentQuestionIndex(nextIndex);
        return;
      } else {
        // No hay más preguntas sin responder en review mode
        setReviewMode(false);
        setUnansweredQuestionIds([]);
        checkUnansweredAndFinish();
        return;
      }
    }

    // Lógica normal
    if (currentQuestion.repeatableBlock && REPEATABLE_BLOCKS.includes(currentQuestion.repeatableBlock)) {
      const nextQuestion = questionnaire[currentQuestionIndex + 1];
      const isLastOfBlock = !nextQuestion || nextQuestion.repeatableBlock !== currentQuestion.repeatableBlock;
      
      if (isLastOfBlock) {
        setShowRepeatDialog(true);
        return;
      }
    }

    if (currentQuestionIndex < questionnaire.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
    } else {
      checkUnansweredAndFinish();
    }
  };

  const handlePrevious = () => {
    if (reviewMode) {
      const currentIdIndex = unansweredQuestionIds.indexOf(currentQuestion.id);
      if (currentIdIndex > 0) {
        const prevId = unansweredQuestionIds[currentIdIndex - 1];
        const prevIndex = questionnaire.findIndex(q => q.id === prevId);
        setCurrentQuestionIndex(prevIndex);
      }
    } else {
      if (currentQuestionIndex > 0) {
        setCurrentQuestionIndex(currentQuestionIndex - 1);
      }
    }
  };

  const handleRepeatBlock = (repeat: boolean) => {
    if (repeat) {
      const blockName = currentQuestion.repeatableBlock!;
      const instanceCount = repeatableBlocks[blockName] || 1;
      setRepeatableBlocks(prev => ({ ...prev, [blockName]: instanceCount + 1 }));
      
      const firstBlockQuestion = questionnaire.findIndex(q => q.repeatableBlock === blockName);
      setCurrentQuestionIndex(firstBlockQuestion);
    } else {
      if (currentQuestionIndex < questionnaire.length - 1) {
        setCurrentQuestionIndex(currentQuestionIndex + 1);
      } else {
        checkUnansweredAndFinish();
      }
    }
    setShowRepeatDialog(false);
  };

  const checkUnansweredAndFinish = () => {
    const unanswered = questionnaire.filter(q => 
      !responses[q.id] && 
      q.coefficient !== 'texto' &&
      !categorySkips[language === 'es' ? q.categoryES : q.categoryEN]
    );
    
    if (unanswered.length > 0) {
      setShowUnansweredDialog(true);
    } else {
      localStorage.removeItem('audit-progress');
      onComplete(responses);
    }
  };

  const startReviewMode = () => {
    const unanswered = questionnaire
      .filter(q => 
        !responses[q.id] && 
        q.coefficient !== 'texto' &&
        !categorySkips[language === 'es' ? q.categoryES : q.categoryEN]
      )
      .map(q => q.id);
    
    setUnansweredQuestionIds(unanswered);
    if (unanswered.length > 0) {
      const firstUnansweredIndex = questionnaire.findIndex(
        q => q.id === unanswered[0]
      );
      setCurrentQuestionIndex(firstUnansweredIndex);
      setReviewMode(true);
      setShowUnansweredDialog(false);
    }
  };

  const handleJumpToCategory = (categoryName: string) => {
    const firstQuestionIndex = questionnaire.findIndex(q => 
      (language === 'es' ? q.categoryES : q.categoryEN) === categoryName
    );
    if (firstQuestionIndex !== -1) {
      setCurrentQuestionIndex(firstQuestionIndex);
      setShowCategorySelector(false);
    }
  };

  const currentResponseData = responses[currentQuestion.id];
  const currentResponse = currentResponseData?.value;
  const currentObservations = currentResponseData?.observations || '';
  const currentImages = currentResponseData?.images || [];
  const isTextQuestion = currentQuestion.coefficient === 'texto';
  const isLastQuestion = currentQuestionIndex === questionnaire.length - 1;

  const categoryColor = CATEGORY_COLORS[currentQuestion.categoryES] || '#002A54';
  
  // Progress calculations
  const currentCategoryQuestions = questionnaire.filter(q => q.categoryES === currentQuestion.categoryES);
  const currentQuestionIndexInCategory = currentCategoryQuestions.findIndex(q => q.id === currentQuestion.id) + 1;
  const totalQuestionsInCategory = currentCategoryQuestions.length;
  const categoryProgress = (currentQuestionIndexInCategory / totalQuestionsInCategory) * 100;
  const totalProgress = ((currentQuestionIndex + 1) / questionnaire.length) * 100;

  const blockInstance = currentQuestion.repeatableBlock 
    ? (repeatableBlocks[currentQuestion.repeatableBlock] || 1)
    : null;

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* HEADER FIJO CON BARRAS DE PROGRESO */}
      <div className="sticky top-0 z-20 bg-background border-b shadow-md">
        {/* Category Header */}
        <div 
          className="py-4 px-4"
          style={{ backgroundColor: categoryColor }}
        >
          <div className="container mx-auto flex items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              {/* Menu hamburguesa */}
              <Sheet open={showCategorySelector} onOpenChange={setShowCategorySelector}>
                <SheetTrigger asChild>
                  <Button
                    variant="ghost"
                    size="sm"
                    className="text-white hover:bg-white/20"
                  >
                    <Menu className="h-5 w-5" />
                  </Button>
                </SheetTrigger>
                <SheetContent side="left" className="w-80">
                  <SheetHeader>
                    <SheetTitle>{t(language, 'questionnaire.selectCategory')}</SheetTitle>
                  </SheetHeader>
                  <div className="mt-6 space-y-2">
                    <Button
                      variant="outline"
                      className="w-full justify-start gap-2"
                      onClick={() => {
                        onBackToMenu();
                        setShowCategorySelector(false);
                      }}
                    >
                      <HomeIcon className="h-4 w-4" />
                      {t(language, 'questionnaire.backToMenu')}
                    </Button>
                    
                    <div className="border-t pt-4 mt-4">
                      <p className="text-sm text-muted-foreground mb-2">{t(language, 'questionnaire.category')}</p>
                      {categories.map((cat) => (
                        <Button
                          key={cat}
                          variant="ghost"
                          className="w-full justify-start text-left mb-1"
                          onClick={() => handleJumpToCategory(cat)}
                        >
                          <div className="flex items-center gap-2">
                            <div 
                              className="w-3 h-3 rounded-full"
                              style={{ backgroundColor: CATEGORY_COLORS[cat] || '#002A54' }}
                            />
                            <span className="text-sm">{cat}</span>
                          </div>
                        </Button>
                      ))}
                    </div>
                  </div>
                </SheetContent>
              </Sheet>

              <div className="flex-1">
                <h2 className="text-white uppercase font-bold text-lg">
                  {currentCategory}
                  {blockInstance && ` - ${t(language, 'questionnaire.instance')} ${blockInstance}`}
                </h2>
                <p className="text-white/90 text-sm">{currentQuestion.zoneES}</p>
              </div>
            </div>
            
            {/* Botón Home + Savills Logo */}
            <div className="flex items-center gap-2">
              <Button
                variant="ghost"
                size="sm"
                onClick={onBackToMenu}
                className="text-white hover:bg-white/20"
                title={language === 'es' ? 'Volver al inicio' : 'Back to home'}
              >
                <HomeIcon className="h-5 w-5" />
              </Button>
              <div className="bg-white p-2 rounded-lg">
                <img 
                  src={savillsLogo} 
                  alt="Savills" 
                  className="h-10 w-10 object-contain"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Progress Bars */}
        <div className="bg-background px-4 py-3">
          <div className="container mx-auto space-y-2">
            <div className="flex items-center justify-between text-xs">
              <span className="text-muted-foreground">
                {t(language, 'questionnaire.categoryProgress')}: {currentQuestionIndexInCategory} {t(language, 'questionnaire.of')} {totalQuestionsInCategory}
              </span>
              <span className="font-medium text-foreground">{Math.round(categoryProgress)}%</span>
            </div>
            <Progress value={categoryProgress} className="h-2" style={{ backgroundColor: `${categoryColor}20` }}>
              <div 
                className="h-full transition-all rounded-full"
                style={{ 
                  width: `${categoryProgress}%`,
                  backgroundColor: categoryColor
                }}
              />
            </Progress>

            <div className="flex items-center justify-between text-xs pt-2">
              <span className="text-muted-foreground">
                {t(language, 'questionnaire.totalProgress')}: {currentQuestionIndex + 1} {t(language, 'questionnaire.of')} {questionnaire.length}
              </span>
              <span className="font-medium text-foreground">{Math.round(totalProgress)}%</span>
            </div>
            <Progress value={totalProgress} className="h-2" />
          </div>
        </div>
      </div>

      {/* CONTENIDO CON SCROLL */}
      <div className="flex-1 overflow-y-auto">
        <div className="container mx-auto px-4 py-6">
          <Card>
            <CardContent className="pt-6">
              {/* Review Mode Indicator */}
              {reviewMode && (
                <div className="mb-4 p-3 bg-accent/10 border border-accent rounded-lg">
                  <p className="text-sm text-accent font-medium">
                    {language === 'es' 
                      ? `🔍 Revisando preguntas sin responder (${unansweredQuestionIds.indexOf(currentQuestion.id) + 1} de ${unansweredQuestionIds.length})`
                      : `🔍 Reviewing unanswered questions (${unansweredQuestionIds.indexOf(currentQuestion.id) + 1} of ${unansweredQuestionIds.length})`
                    }
                  </p>
                </div>
              )}

              {/* Question */}
              <div className="mb-6">
                <h3 className="text-xl text-foreground mb-2">
                  {language === 'es' ? currentQuestion.questionES : currentQuestion.questionEN}
                </h3>
                {currentQuestion.subquestionES && (
                  <p className="text-sm text-muted-foreground">
                    {language === 'es' ? currentQuestion.subquestionES : currentQuestion.subquestionEN}
                  </p>
                )}
              </div>

              {/* Response Options or Text Input */}
              {isTextQuestion ? (
                <div className="space-y-2">
                  <Label>{language === 'es' ? 'Respuesta de texto' : 'Text response'}</Label>
                  <Textarea
                    value={(currentResponse as string) || ''}
                    onChange={(e) => handleResponse(e.target.value)}
                    placeholder={language === 'es' ? 'Escribe tu respuesta...' : 'Write your answer...'}
                    rows={4}
                  />
                </div>
              ) : (
                <div className="space-y-4">
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                    {RESPONSE_OPTIONS.map((option) => {
                      const isSelected = currentResponse === option.value;
                      const description = language === 'es' ? option.descriptionES : option.descriptionEN;
                      return (
                        <button
                          key={`${currentQuestion.id}-${option.value}`}
                          onClick={() => handleResponse(option.value)}
                          className={`
                            flex flex-col items-center justify-center p-2.5 rounded-lg border-2 transition-all
                            ${isSelected ? 'ring-2 ring-offset-2 shadow-lg scale-105' : 'hover:shadow-sm'}
                            ${isSelected && option.value === null ? 'bg-gray-200 dark:bg-gray-600 border-gray-400 dark:border-gray-500 text-gray-900 dark:text-gray-100' : ''}
                            ${isSelected && option.value === -1 ? 'bg-black border-black text-white' : ''}
                            ${isSelected && option.value === 0 ? 'bg-red-200 dark:bg-red-800 border-red-400 dark:border-red-600 text-red-900 dark:text-red-100' : ''}
                            ${isSelected && option.value === 0.5 ? 'bg-yellow-200 dark:bg-yellow-800 border-yellow-400 dark:border-yellow-600 text-yellow-900 dark:text-yellow-100' : ''}
                            ${isSelected && option.value === 1 ? 'bg-green-200 dark:bg-green-800 border-green-400 dark:border-green-600 text-green-900 dark:text-green-100' : ''}
                            ${isSelected && option.value === 2 ? 'bg-amber-200 dark:bg-amber-800 border-amber-400 dark:border-amber-600 text-amber-900 dark:text-amber-100' : ''}
                            ${!isSelected ? 'bg-card border-border hover:border-muted-foreground/30' : ''}
                          `}
                          title={description}
                        >
                          <span className="text-xl mb-1">{option.icon}</span>
                          <span className="text-xs text-center font-medium">{description}</span>
                          <span className="text-xs opacity-60">{option.label}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Observations */}
              <div className="space-y-2 mt-6 pt-6 border-t">
                <Label htmlFor="observations" className="text-base">
                  {t(language, 'questionnaire.observations')}
                </Label>
                <Textarea
                  id="observations"
                  value={currentObservations}
                  onChange={(e) => handleObservationsChange(e.target.value)}
                  placeholder={t(language, 'questionnaire.observationsPlaceholder')}
                  rows={3}
                />
              </div>

              {/* Images */}
              <div className="space-y-2 mt-4">
                <Label className="text-base">{t(language, 'questionnaire.attachImages')}</Label>
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  onChange={handleImageUpload}
                  className="hidden"
                />
                <div className="flex gap-2">
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={() => fileInputRef.current?.click()}
                    className="gap-2"
                  >
                    <Camera className="h-4 w-4" />
                    {t(language, 'questionnaire.takePhoto')}
                  </Button>
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={() => fileInputRef.current?.click()}
                    className="gap-2"
                  >
                    <ImageIcon className="h-4 w-4" />
                    {t(language, 'questionnaire.fromGallery')}
                  </Button>
                </div>

                {currentImages.length > 0 && (
                  <div className="grid grid-cols-3 gap-2 mt-3">
                    {currentImages.map((img, idx) => (
                      <div key={idx} className="relative group">
                        <img
                          src={img}
                          alt={`Evidence ${idx + 1}`}
                          className="w-full h-24 object-cover rounded-lg border"
                        />
                        <button
                          onClick={() => removeImage(idx)}
                          className="absolute top-1 right-1 bg-destructive text-destructive-foreground rounded-full p-1 opacity-0 group-hover:opacity-100 transition-opacity"
                        >
                          <X className="h-3 w-3" />
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Navigation Buttons */}
              <div className="flex justify-between items-center mt-8 pt-6 border-t gap-4">
                <Button
                  variant="outline"
                  onClick={handlePrevious}
                  disabled={currentQuestionIndex === 0 && !reviewMode}
                  className="gap-2"
                >
                  <ChevronLeft className="h-4 w-4" />
                  {t(language, 'questionnaire.previous')}
                </Button>

                <Button
                  variant="ghost"
                  size="sm"
                  className="gap-1 text-xs px-2 py-1"
                  onClick={() => {
                    alert(t(language, 'questionnaire.draftSaved'));
                  }}
                >
                  <Save className="h-3 w-3" />
                  {t(language, 'questionnaire.saveDraft')}
                </Button>

                <Button
                  onClick={handleNext}
                  className="bg-accent text-accent-foreground hover:bg-accent/90 gap-2"
                >
                  {isLastQuestion && !reviewMode ? t(language, 'questionnaire.finish') : t(language, 'questionnaire.next')}
                  <ChevronRight className="h-4 w-4" />
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Category Dialog */}
      <Dialog open={showCategoryDialog && isNewCategory && !categorySkips[currentCategory]} onOpenChange={setShowCategoryDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{currentCategory}</DialogTitle>
            <DialogDescription>
              {t(language, 'questionnaire.categoryQuestion')} <strong>{currentCategory}</strong>?
            </DialogDescription>
          </DialogHeader>
          <div className="flex justify-end gap-3 mt-4">
            <Button
              variant="outline"
              onClick={() => handleCategoryResponse(false)}
            >
              {t(language, 'questionnaire.no')}
            </Button>
            <Button
              onClick={() => handleCategoryResponse(true)}
              className="bg-accent text-accent-foreground hover:bg-accent/90"
            >
              {t(language, 'questionnaire.yes')}
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* Repeat Block Dialog */}
      <Dialog open={showRepeatDialog} onOpenChange={setShowRepeatDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>
              {t(language, 'questionnaire.repeatBlockQuestion')} {currentQuestion.repeatableBlock}?
            </DialogTitle>
          </DialogHeader>
          <div className="flex justify-end gap-3 mt-4">
            <Button
              variant="outline"
              onClick={() => handleRepeatBlock(false)}
            >
              {t(language, 'questionnaire.no')}
            </Button>
            <Button
              onClick={() => handleRepeatBlock(true)}
              className="bg-accent text-accent-foreground hover:bg-accent/90"
            >
              {t(language, 'questionnaire.yes')}
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* Unanswered Questions Dialog */}
      <Dialog open={showUnansweredDialog} onOpenChange={setShowUnansweredDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{t(language, 'questionnaire.unansweredQuestions')}</DialogTitle>
            <DialogDescription>
              {t(language, 'questionnaire.unansweredMessage')}
            </DialogDescription>
          </DialogHeader>
          <div className="flex justify-end gap-3 mt-4">
            <Button
              variant="outline"
              onClick={() => {
                setShowUnansweredDialog(false);
                localStorage.removeItem('audit-progress');
                onComplete(responses);
              }}
            >
              {t(language, 'questionnaire.continue')}
            </Button>
            <Button
              onClick={startReviewMode}
              className="bg-accent text-accent-foreground hover:bg-accent/90"
            >
              {t(language, 'questionnaire.goBack')}
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
