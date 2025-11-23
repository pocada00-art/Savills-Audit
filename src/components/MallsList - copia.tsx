import { useState, useRef } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from './ui/dialog';
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle } from './ui/alert-dialog';
import { Building2, Search, Plus, Edit, Trash2, Eye, Camera, MapPin, Phone, Mail, User } from 'lucide-react';
import { t } from '../lib/translations';

interface Mall {
  id: string;
  name: string;
  address: string;
  phone: string;
  email: string;
  managerName?: string;
  managerContact?: string;
  coverImage?: string;
  lastAuditDate?: string;
  lastAuditScore?: number;
  totalStores?: number;
}

interface MallsListProps {
  language: 'es' | 'en';
  onStartAudit?: (mallId: string) => void;
}

export function MallsList({ language, onStartAudit }: MallsListProps) {
  // Load malls from localStorage
  const loadMalls = (): Mall[] => {
    const saved = localStorage.getItem('savills-malls');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch {
        return getDefaultMalls();
      }
    }
    return getDefaultMalls();
  };

  const getDefaultMalls = (): Mall[] => [
    {
      id: '1',
      name: 'Centro Comercial Plaza Mayor',
      address: 'Av. Principal 123, Madrid',
      phone: '+34 91 123 4567',
      email: 'info@plazamayor.com',
      managerName: 'Carlos García',
      managerContact: '+34 600 111 222',
      lastAuditDate: '2024-10-15',
      lastAuditScore: 85,
      totalStores: 120,
    },
    {
      id: '2',
      name: 'Galería del Sol',
      address: 'Calle Sol 45, Barcelona',
      phone: '+34 93 987 6543',
      email: 'contacto@galeriadelsol.com',
      managerName: 'María López',
      managerContact: '+34 610 222 333',
      lastAuditDate: '2024-09-20',
      lastAuditScore: 92,
      totalStores: 80,
    },
  ];

  const [malls, setMalls] = useState<Mall[]>(loadMalls());

  const [searchTerm, setSearchTerm] = useState('');
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
  const [isDetailDialogOpen, setIsDetailDialogOpen] = useState(false);
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
  const [selectedMall, setSelectedMall] = useState<Mall | null>(null);
  
  // Separate state for each form field
  const [formName, setFormName] = useState('');
  const [formAddress, setFormAddress] = useState('');
  const [formPhone, setFormPhone] = useState('');
  const [formEmail, setFormEmail] = useState('');
  const [formManagerName, setFormManagerName] = useState('');
  const [formManagerContact, setFormManagerContact] = useState('');
  const [coverImagePreview, setCoverImagePreview] = useState<string>('');
  const fileInputRef = useRef<HTMLInputElement>(null);

  const filteredMalls = malls.filter(mall =>
    mall.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    mall.address.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const resetForm = () => {
    setFormName('');
    setFormAddress('');
    setFormPhone('');
    setFormEmail('');
    setFormManagerName('');
    setFormManagerContact('');
    setCoverImagePreview('');
  };

  const loadFormData = (mall: Mall) => {
    setFormName(mall.name);
    setFormAddress(mall.address);
    setFormPhone(mall.phone);
    setFormEmail(mall.email);
    setFormManagerName(mall.managerName || '');
    setFormManagerContact(mall.managerContact || '');
    setCoverImagePreview(mall.coverImage || '');
  };

  const handleAddMall = () => {
    resetForm();
    setIsAddDialogOpen(true);
  };

  const handleEditMall = (mall: Mall) => {
    setSelectedMall(mall);
    loadFormData(mall);
    setIsEditDialogOpen(true);
  };

  const handleViewDetails = (mall: Mall) => {
    setSelectedMall(mall);
    setIsDetailDialogOpen(true);
  };

  const handleDeleteClick = (mall: Mall) => {
    setSelectedMall(mall);
    setIsDeleteDialogOpen(true);
  };

  const handleConfirmDelete = () => {
    if (selectedMall) {
      const updatedMalls = malls.filter(m => m.id !== selectedMall.id);
      setMalls(updatedMalls);
      localStorage.setItem('savills-malls', JSON.stringify(updatedMalls));
      setIsDeleteDialogOpen(false);
      setSelectedMall(null);
    }
  };

  const handleSaveNew = () => {
    const newMall: Mall = {
      id: Date.now().toString(),
      name: formName,
      address: formAddress,
      phone: formPhone,
      email: formEmail,
      managerName: formManagerName,
      managerContact: formManagerContact,
      coverImage: coverImagePreview,
    };
    const updatedMalls = [...malls, newMall];
    setMalls(updatedMalls);
    localStorage.setItem('savills-malls', JSON.stringify(updatedMalls));
    setIsAddDialogOpen(false);
    resetForm();
  };

  const handleSaveEdit = () => {
    if (selectedMall) {
      const updatedMalls = malls.map(m => 
        m.id === selectedMall.id 
          ? { 
              ...m, 
              name: formName,
              address: formAddress,
              phone: formPhone,
              email: formEmail,
              managerName: formManagerName,
              managerContact: formManagerContact,
              coverImage: coverImagePreview 
            }
          : m
      );
      setMalls(updatedMalls);
      localStorage.setItem('savills-malls', JSON.stringify(updatedMalls));
      setIsEditDialogOpen(false);
      setSelectedMall(null);
      resetForm();
    }
  };

  const handleImageUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setCoverImagePreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-6">
        <h2 className="text-2xl text-foreground mb-4">{t(language, 'mallsList.title')}</h2>
        
        <div className="flex gap-4 items-center">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder={t(language, 'mallsList.searchPlaceholder')}
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>
          <Button onClick={handleAddMall} className="gap-2 bg-accent text-accent-foreground hover:bg-accent/90">
            <Plus className="h-4 w-4" />
            {t(language, 'mallsList.addNew')}
          </Button>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {filteredMalls.map((mall) => (
          <Card key={mall.id} className="overflow-hidden">
            {mall.coverImage && (
              <div className="h-32 overflow-hidden">
                <img
                  src={mall.coverImage}
                  alt={mall.name}
                  className="w-full h-full object-cover"
                />
              </div>
            )}
            <CardHeader>
              <CardTitle className="flex items-start gap-2">
                <Building2 className="h-5 w-5 text-accent mt-1 flex-shrink-0" />
                <span>{mall.name}</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="space-y-2 text-sm">
                <div className="flex items-start gap-2 text-muted-foreground">
                  <MapPin className="h-4 w-4 mt-0.5 flex-shrink-0" />
                  <span>{mall.address}</span>
                </div>
                {mall.phone && (
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <Phone className="h-4 w-4 flex-shrink-0" />
                    <span>{mall.phone}</span>
                  </div>
                )}
                {mall.managerName && (
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <User className="h-4 w-4 flex-shrink-0" />
                    <span>{mall.managerName}</span>
                  </div>
                )}
              </div>

              {mall.lastAuditScore !== undefined && (
                <div className="pt-2 border-t">
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">
                      {t(language, 'mallsList.lastAudit')}:
                    </span>
                    <span className={`font-medium ${
                      mall.lastAuditScore >= 90 ? 'text-green-600' :
                      mall.lastAuditScore >= 75 ? 'text-blue-600' :
                      mall.lastAuditScore >= 60 ? 'text-yellow-600' :
                      'text-red-600'
                    }`}>
                      {mall.lastAuditScore}%
                    </span>
                  </div>
                </div>
              )}

              <div className="flex gap-2 pt-2">
                <Button
                  variant="outline"
                  size="sm"
                  className="flex-1 gap-1"
                  onClick={() => handleViewDetails(mall)}
                >
                  <Eye className="h-3 w-3" />
                  {language === 'es' ? 'Ver' : 'View'}
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  className="flex-1 gap-1"
                  onClick={() => handleEditMall(mall)}
                >
                  <Edit className="h-3 w-3" />
                  {t(language, 'common.edit')}
                </Button>
                {onStartAudit && (
                  <Button
                    size="sm"
                    className="flex-1 bg-accent text-accent-foreground hover:bg-accent/90"
                    onClick={() => onStartAudit(mall.id)}
                  >
                    {language === 'es' ? 'Auditar' : 'Audit'}
                  </Button>
                )}
              </div>
              
              <Button
                variant="destructive"
                size="sm"
                className="w-full gap-1"
                onClick={() => handleDeleteClick(mall)}
              >
                <Trash2 className="h-3 w-3" />
                {t(language, 'common.delete')}
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>

      {filteredMalls.length === 0 && (
        <div className="text-center py-12">
          <Building2 className="h-16 w-16 mx-auto text-muted-foreground mb-4" />
          <p className="text-muted-foreground">
            {language === 'es' ? 'No se encontraron centros comerciales' : 'No shopping centers found'}
          </p>
        </div>
      )}

      {/* Add Dialog */}
      <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>{t(language, 'mallsList.addNew')}</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            {/* Cover Image */}
            <div className="space-y-2">
              <Label>{language === 'es' ? 'Foto de Portada' : 'Cover Photo'}</Label>
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handleImageUpload}
                className="hidden"
              />
              {coverImagePreview ? (
                <div className="relative">
                  <img
                    src={coverImagePreview}
                    alt="Preview"
                    className="w-full h-40 object-cover rounded-lg border"
                  />
                  <Button
                    type="button"
                    variant="destructive"
                    size="sm"
                    className="absolute top-2 right-2"
                    onClick={() => setCoverImagePreview('')}
                  >
                    {t(language, 'common.delete')}
                  </Button>
                </div>
              ) : (
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => fileInputRef.current?.click()}
                  className="w-full gap-2"
                >
                  <Camera className="h-4 w-4" />
                  {language === 'es' ? 'Añadir Foto de Portada' : 'Add Cover Photo'}
                </Button>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="name">{t(language, 'mallsList.name')}</Label>
              <Input
                id="name"
                value={formName}
                onChange={(e) => setFormName(e.target.value)}
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="address">{t(language, 'mallsList.address')}</Label>
              <Input
                id="address"
                value={formAddress}
                onChange={(e) => setFormAddress(e.target.value)}
                required
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="phone">{t(language, 'mallsList.phone')}</Label>
                <Input
                  id="phone"
                  type="tel"
                  value={formPhone}
                  onChange={(e) => setFormPhone(e.target.value)}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="email">{t(language, 'mallsList.email')}</Label>
                <Input
                  id="email"
                  type="email"
                  value={formEmail}
                  onChange={(e) => setFormEmail(e.target.value)}
                />
              </div>
            </div>

            <div className="space-y-2 pt-4 border-t">
              <h4 className="font-medium">
                {language === 'es' ? 'Información del Gerente' : 'Manager Information'}
              </h4>
              
              <div className="space-y-2">
                <Label htmlFor="managerName">
                  {language === 'es' ? 'Nombre del Gerente' : 'Manager Name'}
                </Label>
                <Input
                  id="managerName"
                  value={formManagerName}
                  onChange={(e) => setFormManagerName(e.target.value)}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="managerContact">
                  {language === 'es' ? 'Contacto del Gerente' : 'Manager Contact'}
                </Label>
                <Input
                  id="managerContact"
                  type="tel"
                  value={formManagerContact}
                  onChange={(e) => setFormManagerContact(e.target.value)}
                />
              </div>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsAddDialogOpen(false)}>
              {t(language, 'common.cancel')}
            </Button>
            <Button onClick={handleSaveNew} className="bg-accent text-accent-foreground hover:bg-accent/90">
              {t(language, 'common.save')}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Edit Dialog */}
      <Dialog open={isEditDialogOpen} onOpenChange={setIsEditDialogOpen}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>{t(language, 'common.edit')} {selectedMall?.name}</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            {/* Cover Image */}
            <div className="space-y-2">
              <Label>{language === 'es' ? 'Foto de Portada' : 'Cover Photo'}</Label>
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handleImageUpload}
                className="hidden"
              />
              {coverImagePreview ? (
                <div className="relative">
                  <img
                    src={coverImagePreview}
                    alt="Preview"
                    className="w-full h-40 object-cover rounded-lg border"
                  />
                  <Button
                    type="button"
                    variant="destructive"
                    size="sm"
                    className="absolute top-2 right-2"
                    onClick={() => setCoverImagePreview('')}
                  >
                    {t(language, 'common.delete')}
                  </Button>
                </div>
              ) : (
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => fileInputRef.current?.click()}
                  className="w-full gap-2"
                >
                  <Camera className="h-4 w-4" />
                  {language === 'es' ? 'Añadir Foto de Portada' : 'Add Cover Photo'}
                </Button>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="edit-name">{t(language, 'mallsList.name')}</Label>
              <Input
                id="edit-name"
                value={formName}
                onChange={(e) => setFormName(e.target.value)}
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="edit-address">{t(language, 'mallsList.address')}</Label>
              <Input
                id="edit-address"
                value={formAddress}
                onChange={(e) => setFormAddress(e.target.value)}
                required
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="edit-phone">{t(language, 'mallsList.phone')}</Label>
                <Input
                  id="edit-phone"
                  type="tel"
                  value={formPhone}
                  onChange={(e) => setFormPhone(e.target.value)}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="edit-email">{t(language, 'mallsList.email')}</Label>
                <Input
                  id="edit-email"
                  type="email"
                  value={formEmail}
                  onChange={(e) => setFormEmail(e.target.value)}
                />
              </div>
            </div>

            <div className="space-y-2 pt-4 border-t">
              <h4 className="font-medium">
                {language === 'es' ? 'Información del Gerente' : 'Manager Information'}
              </h4>
              
              <div className="space-y-2">
                <Label htmlFor="edit-managerName">
                  {language === 'es' ? 'Nombre del Gerente' : 'Manager Name'}
                </Label>
                <Input
                  id="edit-managerName"
                  value={formManagerName}
                  onChange={(e) => setFormManagerName(e.target.value)}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="edit-managerContact">
                  {language === 'es' ? 'Contacto del Gerente' : 'Manager Contact'}
                </Label>
                <Input
                  id="edit-managerContact"
                  type="tel"
                  value={formManagerContact}
                  onChange={(e) => setFormManagerContact(e.target.value)}
                />
              </div>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsEditDialogOpen(false)}>
              {t(language, 'common.cancel')}
            </Button>
            <Button onClick={handleSaveEdit} className="bg-accent text-accent-foreground hover:bg-accent/90">
              {t(language, 'common.save')}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Detail Dialog */}
      <Dialog open={isDetailDialogOpen} onOpenChange={setIsDetailDialogOpen}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>{selectedMall?.name}</DialogTitle>
          </DialogHeader>
          {selectedMall && (
            <div className="space-y-4">
              {selectedMall.coverImage && (
                <img
                  src={selectedMall.coverImage}
                  alt={selectedMall.name}
                  className="w-full h-48 object-cover rounded-lg"
                />
              )}
              
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label className="text-muted-foreground">{t(language, 'mallsList.address')}</Label>
                  <p className="text-foreground">{selectedMall.address}</p>
                </div>
                <div>
                  <Label className="text-muted-foreground">{t(language, 'mallsList.phone')}</Label>
                  <p className="text-foreground">{selectedMall.phone}</p>
                </div>
                <div>
                  <Label className="text-muted-foreground">{t(language, 'mallsList.email')}</Label>
                  <p className="text-foreground">{selectedMall.email}</p>
                </div>
                {selectedMall.totalStores && (
                  <div>
                    <Label className="text-muted-foreground">{t(language, 'mallsList.stores')}</Label>
                    <p className="text-foreground">{selectedMall.totalStores}</p>
                  </div>
                )}
              </div>

              {(selectedMall.managerName || selectedMall.managerContact) && (
                <div className="pt-4 border-t">
                  <h4 className="font-medium mb-2">
                    {language === 'es' ? 'Información del Gerente' : 'Manager Information'}
                  </h4>
                  <div className="grid grid-cols-2 gap-4">
                    {selectedMall.managerName && (
                      <div>
                        <Label className="text-muted-foreground">
                          {language === 'es' ? 'Nombre' : 'Name'}
                        </Label>
                        <p className="text-foreground">{selectedMall.managerName}</p>
                      </div>
                    )}
                    {selectedMall.managerContact && (
                      <div>
                        <Label className="text-muted-foreground">
                          {language === 'es' ? 'Contacto' : 'Contact'}
                        </Label>
                        <p className="text-foreground">{selectedMall.managerContact}</p>
                      </div>
                    )}
                  </div>
                </div>
              )}

              {selectedMall.lastAuditDate && (
                <div className="pt-4 border-t">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label className="text-muted-foreground">{t(language, 'mallsList.lastAudit')}</Label>
                      <p className="text-foreground">{selectedMall.lastAuditDate}</p>
                    </div>
                    {selectedMall.lastAuditScore !== undefined && (
                      <div>
                        <Label className="text-muted-foreground">{t(language, 'mallsList.score')}</Label>
                        <p className="text-foreground font-medium">{selectedMall.lastAuditScore}%</p>
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* Delete Dialog */}
      <AlertDialog open={isDeleteDialogOpen} onOpenChange={setIsDeleteDialogOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>
              {t(language, 'mallsList.confirmDelete')} {selectedMall?.name}?
            </AlertDialogTitle>
            <AlertDialogDescription>
              {t(language, 'mallsList.confirmDeleteMessage')}
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>{t(language, 'common.cancel')}</AlertDialogCancel>
            <AlertDialogAction onClick={handleConfirmDelete} className="bg-destructive text-destructive-foreground hover:bg-destructive/90">
              {t(language, 'common.delete')}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
