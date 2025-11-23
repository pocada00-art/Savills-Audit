import { useState, useEffect } from "react";
import { Login } from "./components/Login";
import { MainMenu } from "./components/MainMenu";
import {
  AuditSetup,
  AuditSetupData,
} from "./components/AuditSetup";
import { QuestionnaireScreen } from "./components/QuestionnaireScreen";
import { AuditSummary } from "./components/AuditSummary";
import { Dashboard } from "./components/Dashboard";
import { AuditList } from "./components/AuditList";
import { MallsList } from "./components/MallsList";
import { Button } from "./components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "./components/ui/sheet";
import {
  Menu,
  Home,
  PlusCircle,
  FileText,
  Building2,
  BarChart3,
  Settings,
  LogOut,
  Sun,
  Moon,
  Globe,
} from "lucide-react";
import savillsLogo from "figma:asset/f3db017007851c6d0487982fbce88c2ae225c294.png";
import { t } from "./lib/translations";

type Screen =
  | "login"
  | "main-menu"
  | "audit-setup"
  | "questionnaire"
  | "audit-summary"
  | "dashboard"
  | "audits"
  | "malls"
  | "reports"
  | "settings";

interface QuestionResponse {
  value: number | string | null;
  observations?: string;
  images?: string[];
}

interface ResponseData {
  [questionId: number]: QuestionResponse;
}

// Simulación de base de datos de usuarios
const USERS = [
  { username: "admin", password: "admin123" },
  { username: "auditor", password: "audit123" },
  { username: "demo", password: "demo" },
];

export default function App() {
  const [currentScreen, setCurrentScreen] =
    useState<Screen>("login");
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [username, setUsername] = useState("");
  const [language, setLanguage] = useState<'es' | 'en'>("es");
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [auditData, setAuditData] =
    useState<AuditSetupData | null>(null);
  const [auditResponses, setAuditResponses] =
    useState<ResponseData>({});
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [loginError, setLoginError] = useState("");

  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [isDarkMode]);

  const handleLogin = (user: string, pass: string) => {
    console.log("Attempting login with:", user);
    const validUser = USERS.find(
      (u) => u.username === user && u.password === pass,
    );
    console.log("Valid user found:", validUser);
    if (validUser) {
      setUsername(user);
      setIsLoggedIn(true);
      setCurrentScreen("main-menu");
      setLoginError("");
      console.log("Login successful");
    } else {
      setLoginError(language === 'es' ? "Usuario o contraseña incorrectos" : "Invalid username or password");
      console.log("Login failed");
    }
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setUsername("");
    setCurrentScreen("login");
    setIsSidebarOpen(false);
  };

  const handleToggleDarkMode = () => {
    setIsDarkMode(!isDarkMode);
  };

  const handleStartAudit = (data: AuditSetupData) => {
    setAuditData(data);
    setCurrentScreen("questionnaire");
  };

  const handleCompleteAudit = (responses: ResponseData) => {
    setAuditResponses(responses);
    setCurrentScreen("audit-summary");
  };

  const handleReturnHome = () => {
    setCurrentScreen("main-menu");
    setAuditData(null);
    setAuditResponses({});
  };

  const navigateTo = (screen: Screen) => {
    setCurrentScreen(screen);
    setIsSidebarOpen(false);
  };

  const handleContinueAudit = () => {
    const saved = localStorage.getItem('audit-progress');
    if (saved) {
      const data = JSON.parse(saved);
      if (data.auditData) {
        setAuditData(data.auditData);
        setCurrentScreen('questionnaire');
      }
    }
  };

  const menuItems = [
    { id: "main-menu" as Screen, labelES: "Inicio", labelEN: "Home", icon: Home },
    {
      id: "dashboard" as Screen,
      labelES: "Dashboard",
      labelEN: "Dashboard",
      icon: BarChart3,
    },
    {
      id: "audit-setup" as Screen,
      labelES: "Nueva Auditoría",
      labelEN: "New Audit",
      icon: PlusCircle,
    },
    {
      id: "audits" as Screen,
      labelES: "Historial",
      labelEN: "History",
      icon: FileText,
    },
    {
      id: "malls" as Screen,
      labelES: "Centros Comerciales",
      labelEN: "Shopping Centers",
      icon: Building2,
    },
    {
      id: "reports" as Screen,
      labelES: "Informes",
      labelEN: "Reports",
      icon: BarChart3,
    },
    {
      id: "settings" as Screen,
      labelES: "Configuración",
      labelEN: "Settings",
      icon: Settings,
    },
  ];

  if (!isLoggedIn) {
    return (
      <Login
        onLogin={handleLogin}
        isDarkMode={isDarkMode}
        onToggleDarkMode={handleToggleDarkMode}
        language={language}
        onLanguageChange={setLanguage}
        error={loginError}
      />
    );
  }

  // Screens without sidebar (questionnaire and summary)
  if (currentScreen === "questionnaire" && auditData) {
    return (
      <QuestionnaireScreen
        auditData={auditData}
        onComplete={handleCompleteAudit}
        onBackToMenu={handleReturnHome}
        language={language}
      />
    );
  }

  if (currentScreen === "audit-summary" && auditData) {
    return (
      <AuditSummary
        auditData={auditData}
        responses={auditResponses}
        onReturnHome={handleReturnHome}
        language={language}
      />
    );
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Top bar */}
      <header className="sticky top-0 z-50 bg-primary border-b border-sidebar-border shadow-md">
        <div className="flex items-center justify-between px-4 py-3">
          <div className="flex items-center gap-3">
            <Sheet
              open={isSidebarOpen}
              onOpenChange={setIsSidebarOpen}
            >
              <SheetTrigger asChild>
                <Button
                  variant="ghost"
                  size="sm"
                  className="text-primary-foreground hover:bg-primary-foreground/10"
                >
                  <Menu className="h-5 w-5" />
                </Button>
              </SheetTrigger>
              <SheetContent
                side="left"
                className="w-72 bg-sidebar text-sidebar-foreground"
              >
                <SheetHeader>
                  <SheetTitle className="flex items-center gap-2 text-sidebar-foreground">
                    <div className="bg-accent p-2 rounded-lg">
                      <img
                        src={savillsLogo}
                        alt="Savills"
                        className="h-10 w-10 object-contain"
                      />
                    </div>
                    Savills Audit
                  </SheetTitle>
                </SheetHeader>
                <nav className="mt-8 space-y-2">
                  {menuItems.map((item) => {
                    const Icon = item.icon;
                    const isActive = currentScreen === item.id;
                    return (
                      <button
                        key={item.id}
                        onClick={() => navigateTo(item.id)}
                        className={`
                          w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all
                          ${
                            isActive
                              ? "bg-sidebar-accent text-sidebar-accent-foreground"
                              : "text-sidebar-foreground hover:bg-sidebar-accent/50"
                          }
                        `}
                      >
                        <Icon className="h-5 w-5" />
                        <span>{language === 'es' ? item.labelES : item.labelEN}</span>
                      </button>
                    );
                  })}

                  <div className="pt-4 mt-4 border-t border-sidebar-border space-y-2">
                    <button
                      onClick={handleToggleDarkMode}
                      className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sidebar-foreground hover:bg-sidebar-accent/50 transition-all"
                    >
                      {isDarkMode ? (
                        <>
                          <Sun className="h-5 w-5" />
                          <span>{t(language, 'sidebar.dayMode')}</span>
                        </>
                      ) : (
                        <>
                          <Moon className="h-5 w-5" />
                          <span>{t(language, 'sidebar.nightMode')}</span>
                        </>
                      )}
                    </button>

                    <button
                      onClick={() =>
                        setLanguage(
                          language === "es" ? "en" : "es",
                        )
                      }
                      className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sidebar-foreground hover:bg-sidebar-accent/50 transition-all"
                    >
                      <Globe className="h-5 w-5" />
                      <span>
                        {language === "es"
                          ? "English"
                          : "Español"}
                      </span>
                    </button>

                    <button
                      onClick={handleLogout}
                      className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-destructive hover:bg-destructive/10 transition-all"
                    >
                      <LogOut className="h-5 w-5" />
                      <span>{t(language, 'sidebar.logout')}</span>
                    </button>
                  </div>
                </nav>

                <div className="absolute bottom-4 left-4 right-4 text-xs text-sidebar-foreground/60">
                  <p>{t(language, 'sidebar.user')}: {username}</p>
                  <p>
                    {t(language, 'sidebar.language')}:{" "}
                    {language === "es" ? t(language, 'sidebar.spanish') : t(language, 'sidebar.english')}
                  </p>
                </div>
              </SheetContent>
            </Sheet>

            <h1 className="text-primary-foreground text-lg">
              Savills Audit
            </h1>
          </div>

          {/* Savills Logo in top right */}
          <div className="bg-accent p-2 rounded-lg">
            <img
              src={savillsLogo}
              alt="Savills"
              className="h-8 w-8 object-contain"
            />
          </div>
        </div>
      </header>

      {/* Main content */}
      <main>
        {currentScreen === "main-menu" && (
          <MainMenu
            onNavigate={(screen) => navigateTo(screen)}
            onContinueAudit={handleContinueAudit}
            language={language}
          />
        )}

        {currentScreen === "audit-setup" && (
          <AuditSetup onStart={handleStartAudit} language={language} />
        )}

        {currentScreen === "dashboard" && <Dashboard language={language} />}

        {currentScreen === "audits" && <AuditList language={language} />}

        {currentScreen === "malls" && <MallsList language={language} />}

        {currentScreen === "reports" && (
          <div className="container mx-auto px-4 py-8">
            <div className="text-center">
              <BarChart3 className="h-16 w-16 mx-auto text-muted-foreground mb-4" />
              <h2 className="text-2xl text-foreground mb-2">
                {t(language, 'dashboard.title')}
              </h2>
              <p className="text-muted-foreground">
                {t(language, 'common.comingSoon')}
              </p>
            </div>
          </div>
        )}

        {currentScreen === "settings" && (
          <div className="container mx-auto px-4 py-8 max-w-2xl">
            <div className="space-y-6">
              <div>
                <h2 className="text-2xl text-foreground mb-4">
                  {t(language, 'sidebar.settings')}
                </h2>
              </div>

              <div className="bg-card p-6 rounded-lg border space-y-4">
                <div>
                  <h3 className="text-lg text-card-foreground mb-2">
                    {t(language, 'sidebar.user')}
                  </h3>
                  <p className="text-muted-foreground">
                    {username}
                  </p>
                </div>

                <div>
                  <h3 className="text-lg text-card-foreground mb-2">
                    {t(language, 'sidebar.language')}
                  </h3>
                  <div className="flex gap-2">
                    <Button
                      variant={language === 'es' ? 'default' : 'outline'}
                      onClick={() => setLanguage('es')}
                      className="gap-2"
                    >
                      🇪🇸 Español
                    </Button>
                    <Button
                      variant={language === 'en' ? 'default' : 'outline'}
                      onClick={() => setLanguage('en')}
                      className="gap-2"
                    >
                      🇬🇧 English
                    </Button>
                  </div>
                </div>

                <div>
                  <h3 className="text-lg text-card-foreground mb-2">
                    {language === 'es' ? 'Tema' : 'Theme'}
                  </h3>
                  <Button
                    variant="outline"
                    onClick={handleToggleDarkMode}
                    className="gap-2"
                  >
                    {isDarkMode ? (
                      <>
                        <Sun className="h-4 w-4" />
                        {t(language, 'login.dayMode')}
                      </>
                    ) : (
                      <>
                        <Moon className="h-4 w-4" />
                        {t(language, 'login.nightMode')}
                      </>
                    )}
                  </Button>
                </div>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
console.log("Supabase URL:", import.meta.env.VITE_SUPABASE_URL)
console.log("Supabase Key:", import.meta.env.VITE_SUPABASE_ANON_KEY ? "✅ Existe" : "❌ No existe")
}
