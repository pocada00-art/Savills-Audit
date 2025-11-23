import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Calendar } from './ui/calendar';
import { Popover, PopoverContent, PopoverTrigger } from './ui/popover';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Calendar as CalendarIcon, Clock, ChevronRight } from 'lucide-react';

interface AuditSetupProps {
  onStart: (data: AuditSetupData) => void;
}

export interface AuditSetupData {
  mall: string;
  primaryAuditor: string;
  secondaryAuditor?: string;
  date: Date;
  time: string;
}

export function AuditSetup({ onStart }: AuditSetupProps) {
  const [mall, setMall] = useState('');
  const [primaryAuditor, setPrimaryAuditor] = useState('');
  const [secondaryAuditor, setSecondaryAuditor] = useState('');
  const [date, setDate] = useState<Date>(new Date());
  const [time, setTime] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (mall && primaryAuditor && time) {
      onStart({
        mall,
        primaryAuditor,
        secondaryAuditor: secondaryAuditor || undefined,
        date,
        time,
      });
    }
  };

  const canProceed = mall && primaryAuditor && time;

  return (
    <div className="min-h-screen bg-background p-6">
      <div className="max-w-2xl mx-auto">
        <Card>
          <CardHeader>
            <CardTitle>Nueva Auditoría</CardTitle>
            <CardDescription>
              Completa la información básica antes de comenzar el cuestionario
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="mall" className="flex items-center gap-1">
                  Centro Auditado <span className="text-destructive">*</span>
                </Label>
                <Select value={mall} onValueChange={setMall} required>
                  <SelectTrigger id="mall">
                    <SelectValue placeholder="Selecciona un centro comercial" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="plaza-norte">Plaza Norte</SelectItem>
                    <SelectItem value="el-sol">Centro Comercial El Sol</SelectItem>
                    <SelectItem value="mall-sur">Mall del Sur</SelectItem>
                    <SelectItem value="galeria-plaza">Galería Plaza</SelectItem>
                    <SelectItem value="mega-centro">Mega Centro Este</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="primary-auditor" className="flex items-center gap-1">
                  Auditor Principal <span className="text-destructive">*</span>
                </Label>
                <Input
                  id="primary-auditor"
                  placeholder="Nombre del auditor principal"
                  value={primaryAuditor}
                  onChange={(e) => setPrimaryAuditor(e.target.value)}
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="secondary-auditor">
                  Auditor Secundario <span className="text-xs text-muted-foreground">(Opcional)</span>
                </Label>
                <Input
                  id="secondary-auditor"
                  placeholder="Nombre del auditor secundario"
                  value={secondaryAuditor}
                  onChange={(e) => setSecondaryAuditor(e.target.value)}
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label className="flex items-center gap-1">
                    Fecha de Auditoría <span className="text-destructive">*</span>
                  </Label>
                  <Popover>
                    <PopoverTrigger asChild>
                      <Button
                        variant="outline"
                        className="w-full justify-start text-left font-normal"
                      >
                        <CalendarIcon className="mr-2 h-4 w-4" />
                        {date ? date.toLocaleDateString('es-ES', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' }) : 'Selecciona una fecha'}
                      </Button>
                    </PopoverTrigger>
                    <PopoverContent className="w-auto p-0" align="start">
                      <Calendar
                        mode="single"
                        selected={date}
                        onSelect={(newDate) => newDate && setDate(newDate)}
                        initialFocus
                      />
                    </PopoverContent>
                  </Popover>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="time" className="flex items-center gap-1">
                    Hora <span className="text-destructive">*</span>
                  </Label>
                  <div className="relative">
                    <Clock className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input
                      id="time"
                      type="time"
                      value={time}
                      onChange={(e) => setTime(e.target.value)}
                      className="pl-10"
                      required
                    />
                  </div>
                </div>
              </div>

              <div className="pt-4">
                <Button
                  type="submit"
                  className="w-full bg-accent text-accent-foreground hover:bg-accent/90 gap-2"
                  disabled={!canProceed}
                >
                  Comenzar Cuestionario
                  <ChevronRight className="h-4 w-4" />
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
