import { useState } from 'react';
import { Card, CardContent } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Sun, Moon, Globe, UserPlus, HelpCircle } from 'lucide-react';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from './ui/dialog';
import savillsLogo from 'figma:asset/f3db017007851c6d0487982fbce88c2ae225c294.png';
import { t } from '../lib/translations';

interface LoginProps {
  onLogin: (username: string, password: string) => void;
  isDarkMode: boolean;
  onToggleDarkMode: () => void;
  language: string;
  onLanguageChange: (language: 'es' | 'en') => void;
  error?: string;
}

export function Login({ onLogin, isDarkMode, onToggleDarkMode, language, onLanguageChange, error }: LoginProps) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showNewUserDialog, setShowNewUserDialog] = useState(false);
  const [showForgotPasswordDialog, setShowForgotPasswordDialog] = useState(false);
  const lang = language as 'es' | 'en';

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (username && password) {
      onLogin(username, password);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-primary p-4">
      <div className="w-full max-w-md">
        <Card className="border-accent/20">
          <CardContent className="pt-8 pb-8">
            {/* Logo y título */}
            <div className="text-center mb-8">
              <div className="mb-6 flex justify-center">
                <img 
                  src={savillsLogo} 
                  alt="Savills Logo" 
                  className="w-40 h-40 object-contain"
                />
              </div>
              <h1 className="text-2xl text-accent mb-2">{t(lang, 'login.title')}</h1>
              <p className="text-sm text-muted-foreground">
                {t(lang, 'login.subtitle')}
              </p>
              <p className="text-xs text-muted-foreground mt-2">
                {t(lang, 'login.developedBy')}
              </p>
              <div className="mt-4 p-3 bg-muted/30 rounded-lg">
                <p className="text-xs text-muted-foreground mb-1">
                  <strong>{t(lang, 'login.testUsers')}</strong>
                </p>
                <p className="text-xs text-muted-foreground">
                  admin / admin123 • auditor / audit123 • demo / demo
                </p>
              </div>
            </div>

            {/* Formulario */}
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="username" className="text-card-foreground">
                  {t(lang, 'login.username')}
                </Label>
                <Input
                  id="username"
                  type="text"
                  placeholder={t(lang, 'login.username')}
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  required
                  className="bg-input-background"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="password" className="text-card-foreground">
                  {t(lang, 'login.password')}
                </Label>
                <Input
                  id="password"
                  type="password"
                  placeholder={t(lang, 'login.password')}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  className="bg-input-background"
                />
              </div>

              {/* Enlaces de ayuda */}
              <div className="flex justify-between text-xs">
                <button
                  type="button"
                  onClick={() => setShowNewUserDialog(true)}
                  className="text-accent hover:underline flex items-center gap-1"
                >
                  <UserPlus className="h-3 w-3" />
                  {language === 'es' ? '¿Nuevo usuario?' : 'New user?'}
                </button>
                <button
                  type="button"
                  onClick={() => setShowForgotPasswordDialog(true)}
                  className="text-accent hover:underline flex items-center gap-1"
                >
                  <HelpCircle className="h-3 w-3" />
                  {language === 'es' ? '¿Olvidaste tu contraseña?' : 'Forgot password?'}
                </button>
              </div>

              <div className="flex items-center justify-between gap-2 pt-2">
                <Label className="text-sm text-card-foreground">
                  {t(lang, 'login.preferences')}
                </Label>
                <div className="flex gap-2">
                  {/* Botón de idioma */}
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={() => onLanguageChange(language === 'es' ? 'en' : 'es')}
                    className="gap-2"
                  >
                    <Globe className="h-4 w-4" />
                    {language === 'es' ? 'EN' : 'ES'}
                  </Button>
                  
                  {/* Botón día/noche */}
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={onToggleDarkMode}
                    className="gap-2"
                  >
                    {isDarkMode ? (
                      <>
                        <Sun className="h-4 w-4" />
                        {t(lang, 'login.dayMode')}
                      </>
                    ) : (
                      <>
                        <Moon className="h-4 w-4" />
                        {t(lang, 'login.nightMode')}
                      </>
                    )}
                  </Button>
                </div>
              </div>

              {error && (
                <div className="bg-red-100 dark:bg-red-900/30 border border-red-400 dark:border-red-700 text-red-700 dark:text-red-400 px-4 py-3 rounded">
                  {error}
                </div>
              )}

              <Button type="submit" className="w-full bg-accent text-accent-foreground hover:bg-accent/90 mt-6">
                {t(lang, 'login.access')}
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>

      {/* Dialog Nuevo Usuario */}
      <Dialog open={showNewUserDialog} onOpenChange={setShowNewUserDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>
              {language === 'es' ? '¿Nuevo Usuario?' : 'New User?'}
            </DialogTitle>
            <DialogDescription>
              {language === 'es' 
                ? 'Para crear una nueva cuenta de usuario, contacta con el administrador del sistema:'
                : 'To create a new user account, contact the system administrator:'
              }
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div className="bg-muted p-4 rounded-lg">
              <p className="text-sm">
                <strong>{language === 'es' ? 'Administrador:' : 'Administrator:'}</strong> IT Savills
              </p>
              <p className="text-sm">
                <strong>{language === 'es' ? 'Email:' : 'Email:'}</strong> it@savills.com
              </p>
              <p className="text-sm">
                <strong>{language === 'es' ? 'Teléfono:' : 'Phone:'}</strong> +34 91 XXX XXXX
              </p>
            </div>
            <p className="text-xs text-muted-foreground">
              {language === 'es'
                ? 'El administrador te proporcionará tus credenciales de acceso.'
                : 'The administrator will provide you with your access credentials.'
              }
            </p>
          </div>
        </DialogContent>
      </Dialog>

      {/* Dialog Olvidó Contraseña */}
      <Dialog open={showForgotPasswordDialog} onOpenChange={setShowForgotPasswordDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>
              {language === 'es' ? '¿Olvidaste tu contraseña?' : 'Forgot your password?'}
            </DialogTitle>
            <DialogDescription>
              {language === 'es'
                ? 'Para restablecer tu contraseña, contacta con el administrador del sistema:'
                : 'To reset your password, contact the system administrator:'
              }
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div className="bg-muted p-4 rounded-lg">
              <p className="text-sm">
                <strong>{language === 'es' ? 'Administrador:' : 'Administrator:'}</strong> IT Savills
              </p>
              <p className="text-sm">
                <strong>{language === 'es' ? 'Email:' : 'Email:'}</strong> it@savills.com
              </p>
              <p className="text-sm">
                <strong>{language === 'es' ? 'Teléfono:' : 'Phone:'}</strong> +34 91 XXX XXXX
              </p>
            </div>
            <p className="text-xs text-muted-foreground">
              {language === 'es'
                ? 'El administrador verificará tu identidad y te proporcionará una nueva contraseña.'
                : 'The administrator will verify your identity and provide you with a new password.'
              }
            </p>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
