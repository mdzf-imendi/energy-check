import React, { useState } from 'react';
import { Button } from './ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Badge } from './ui/badge';
import { Input } from './ui/input';
import { Progress } from './ui/progress';
import { 
  LogOut, 
  Users, 
  FileText, 
  TrendingUp, 
  Search,
  Settings,
  BarChart3,
  AlertTriangle,
  AlertCircle,
  CheckCircle,
  Clock,
  Building2,
  Phone,
  Mail,
  Calendar
} from 'lucide-react';
import energyCheckLogo from 'figma:asset/3d10de44ab584be1ae5103585a4d5dfa431e347a.png';

interface EmployeeDashboardProps {
  user: any;
  onSignOut: () => void;
}

export function EmployeeDashboard({ user, onSignOut }: EmployeeDashboardProps) {
  const [searchTerm, setSearchTerm] = useState('');

  // Enhanced data focused on Energy-Check's core activities
  const clients = [
    {
      id: 1,
      name: 'ABC Bedrijven B.V.',
      contact: 'Jan van der Berg',
      email: 'j.vandenberg@abc.nl',
      phone: '+31 20 123 4567',
      locations: 3,
      contracts: 5,
      lastContact: '2024-12-20',
      status: 'active',
      nextScan: '2025-03-15',
      totalSavings: '€12.450/jaar',
      efficiency: 89,
      upcomingAction: 'Contractverlenging elektriciteit - markt gunstig',
      category: 'mid-market'
    },
    {
      id: 2,
      name: 'TechCorp Nederland',
      contact: 'Sarah Johnson',
      email: 's.johnson@techcorp.nl',
      phone: '+31 30 987 6543',
      locations: 2,
      contracts: 3,
      lastContact: '2024-12-18',
      status: 'scan_required',
      nextScan: '2025-01-28',
      totalSavings: '€8.200/jaar',
      efficiency: 76,
      upcomingAction: 'Energiescan gepland - efficiency gedaald',
      category: 'enterprise'
    },
    {
      id: 3,
      name: 'Retail Solutions',
      contact: 'Mark de Vries',
      email: 'm.devries@retail.nl',
      phone: '+31 10 456 7890',
      locations: 8,
      contracts: 12,
      lastContact: '2024-12-15',
      status: 'monitoring',
      nextScan: '2025-06-10',
      totalSavings: '€28.900/jaar',
      efficiency: 94,
      upcomingAction: 'Kwartaalrapportage Q4 - uitstekende resultaten',
      category: 'enterprise'
    }
  ];

  // Enhanced tasks focused on Energy-Check core activities
  const procurementTasks = [
    {
      id: 1,
      title: 'Contractonderhandeling - ABC Bedrijven Elektriciteit',
      client: 'ABC Bedrijven B.V.',
      dueDate: '2025-01-15',
      priority: 'high',
      savings: '€2.340',
      currentRate: '€0.23/kWh',
      targetRate: '€0.20/kWh',
      status: 'negotiating',
      notes: 'Marktprijs 12% gedaald - optimaal moment'
    },
    {
      id: 2,
      title: 'Gas contract verlenging - Retail Solutions',
      client: 'Retail Solutions',
      dueDate: '2025-02-01',
      priority: 'medium',
      savings: '€4.200',
      currentRate: '€0.85/m³',
      targetRate: '€0.78/m³',
      status: 'preparing',
      notes: 'Wachten op Q1 marktrapport'
    }
  ];

  const scanTasks = [
    {
      id: 3,
      title: 'Energiescan Rotterdam - TechCorp',
      client: 'TechCorp Nederland',
      dueDate: '2025-01-28',
      priority: 'high',
      location: 'Rotterdam Vestiging',
      efficiency: 76,
      issues: ['Verouderde verlichting', 'HVAC inefficiënt'],
      estimatedSavings: '€1.800/jaar',
      status: 'scheduled'
    },
    {
      id: 4,
      title: 'Follow-up energiescan - ABC Magazijn',
      client: 'ABC Bedrijven B.V.',
      dueDate: '2025-02-15',
      priority: 'medium',
      location: 'Utrecht Magazijn',
      efficiency: 89,
      issues: ['Monitoring installatie'],
      estimatedSavings: '€950/jaar',
      status: 'pending'
    }
  ];

  const monitoringTasks = [
    {
      id: 5,
      title: 'Q4 2024 Rapport - Retail Solutions',
      client: 'Retail Solutions',
      dueDate: '2025-01-20',
      priority: 'medium',
      period: 'Q4 2024',
      totalSavings: '€7.240',
      efficiency: 94,
      status: 'in_progress',
      insights: ['Uitstekende prestaties', 'Duurzaamheidsdoelen behaald']
    }
  ];

  const filteredClients = clients.filter(client =>
    client.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    client.contact.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'active':
        return <Badge className="bg-green-100 text-green-800 border-green-200">Actief</Badge>;
      case 'scan_required':
        return <Badge className="bg-orange-100 text-orange-800 border-orange-200">Scan Vereist</Badge>;
      case 'monitoring':
        return <Badge className="bg-blue-100 text-blue-800 border-blue-200">Monitoring</Badge>;
      default:
        return <Badge variant="outline">Onbekend</Badge>;
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high': return 'text-red-500';
      case 'medium': return 'text-orange-500';
      case 'low': return 'text-green-500';
      default: return 'text-gray-500';
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <div className="flex items-center">
                <img 
                  src={energyCheckLogo} 
                  alt="Energy-Check Logo" 
                  className="h-8 mr-3"
                />
                <Badge className="ml-3 bg-cyan-100 border-cyan-200" style={{ color: '#00a8b6' }}>
                  Medewerker Portal
                </Badge>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <span className="text-sm text-gray-600">
                {user?.user_metadata?.name || user?.email}
              </span>
              <Button
                onClick={onSignOut}
                variant="outline"
                size="sm"
                className="flex items-center gap-2"
              >
                <LogOut className="w-4 h-4" />
                Uitloggen
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Energy-Check Werkruimte</h2>
          <p className="text-gray-600">Energie Inkoop • Energie Scans • Monitoring & Rapportage</p>
        </div>

        {/* Core Activity Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card className="border-l-4" style={{ borderLeftColor: '#00a8b6' }}>
            <CardContent className="p-6">
              <div className="flex items-center">
                <Building2 className="w-8 h-8" style={{ color: '#00a8b6' }} />
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-600">Energie Inkoop</p>
                  <p className="text-2xl font-bold text-gray-900">{procurementTasks.length}</p>
                  <p className="text-xs text-gray-500">Actieve onderhandelingen</p>
                </div>
              </div>
            </CardContent>
          </Card>
          
          <Card className="border-l-4 border-l-orange-500">
            <CardContent className="p-6">
              <div className="flex items-center">
                <BarChart3 className="w-8 h-8 text-orange-500" />
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-600">Energie Scans</p>
                  <p className="text-2xl font-bold text-gray-900">{scanTasks.length}</p>
                  <p className="text-xs text-gray-500">Geplande audits</p>
                </div>
              </div>
            </CardContent>
          </Card>
          
          <Card className="border-l-4 border-l-blue-500">
            <CardContent className="p-6">
              <div className="flex items-center">
                <TrendingUp className="w-8 h-8 text-blue-500" />
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-600">Monitoring</p>
                  <p className="text-2xl font-bold text-gray-900">{monitoringTasks.length}</p>
                  <p className="text-xs text-gray-500">Actieve rapporten</p>
                </div>
              </div>
            </CardContent>
          </Card>
          
          <Card className="border-l-4 border-l-green-500">
            <CardContent className="p-6">
              <div className="flex items-center">
                <Users className="w-8 h-8 text-green-500" />
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-600">Actieve Klanten</p>
                  <p className="text-2xl font-bold text-gray-900">{clients.length}</p>
                  <p className="text-xs text-gray-500">Portfolio</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <Tabs defaultValue="procurement" className="space-y-6">
          <TabsList className="grid w-full grid-cols-4 max-w-2xl">
            <TabsTrigger value="procurement" className="flex items-center gap-2">
              <Building2 className="w-4 h-4" />
              Energie Inkoop
            </TabsTrigger>
            <TabsTrigger value="scans" className="flex items-center gap-2">
              <BarChart3 className="w-4 h-4" />
              Energie Scans
            </TabsTrigger>
            <TabsTrigger value="monitoring" className="flex items-center gap-2">
              <TrendingUp className="w-4 h-4" />
              Monitoring
            </TabsTrigger>
            <TabsTrigger value="clients" className="flex items-center gap-2">
              <Users className="w-4 h-4" />
              Klanten
            </TabsTrigger>
          </TabsList>

          <TabsContent value="procurement" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Building2 className="w-5 h-5" style={{ color: '#00a8b6' }} />
                  Energie Inkoop & Contractbeheer
                </CardTitle>
                <CardDescription>
                  Actieve contractonderhandelingen en marktkansen
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {procurementTasks.map((task) => (
                    <Card key={task.id} className="hover:shadow-md transition-shadow">
                      <CardContent className="p-6">
                        <div className="flex items-start justify-between mb-4">
                          <div className="flex-1">
                            <div className="flex items-center gap-3 mb-2">
                              <div className={`w-3 h-3 rounded-full ${
                                task.priority === 'high' ? 'bg-red-500' : 'bg-orange-500'
                              }`}></div>
                              <h3 className="font-semibold">{task.title}</h3>
                              <Badge className={`${
                                task.status === 'negotiating' ? 'bg-orange-100 text-orange-800' :
                                'bg-blue-100 text-blue-800'
                              }`}>
                                {task.status === 'negotiating' ? 'Onderhandeling' : 'Voorbereiding'}
                              </Badge>
                            </div>
                            <p className="text-sm text-gray-600 mb-3">{task.client}</p>
                            
                            <div className="grid grid-cols-3 gap-4 mb-4">
                              <div>
                                <p className="text-xs text-gray-500">Huidig Tarief</p>
                                <p className="font-semibold">{task.currentRate}</p>
                              </div>
                              <div>
                                <p className="text-xs text-gray-500">Doel Tarief</p>
                                <p className="font-semibold text-green-600">{task.targetRate}</p>
                              </div>
                              <div>
                                <p className="text-xs text-gray-500">Potentiële Besparing</p>
                                <p className="font-semibold text-green-600">{task.savings}/jaar</p>
                              </div>
                            </div>
                            
                            <div className="bg-blue-50 p-3 rounded-lg">
                              <p className="text-sm text-blue-800">{task.notes}</p>
                            </div>
                          </div>
                        </div>
                        
                        <div className="flex justify-between items-center">
                          <span className="text-sm text-gray-500">Deadline: {task.dueDate}</span>
                          <Button size="sm" className="bg-teal-600 hover:bg-teal-700">
                            Bewerk Contract
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="scans" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <BarChart3 className="w-5 h-5 text-orange-600" />
                  Energie Scans & Audits
                </CardTitle>
                <CardDescription>
                  Geplande energie-efficiëntie audits en follow-ups
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {scanTasks.map((task) => (
                    <Card key={task.id} className="hover:shadow-md transition-shadow">
                      <CardContent className="p-6">
                        <div className="flex items-start justify-between mb-4">
                          <div className="flex-1">
                            <div className="flex items-center gap-3 mb-2">
                              <div className={`w-3 h-3 rounded-full ${
                                task.priority === 'high' ? 'bg-red-500' : 'bg-orange-500'
                              }`}></div>
                              <h3 className="font-semibold">{task.title}</h3>
                              <Badge className={`${
                                task.status === 'scheduled' ? 'bg-green-100 text-green-800' :
                                'bg-gray-100 text-gray-800'
                              }`}>
                                {task.status === 'scheduled' ? 'Ingepland' : 'Wachtend'}
                              </Badge>
                            </div>
                            <p className="text-sm text-gray-600 mb-1">{task.client}</p>
                            <p className="text-sm text-gray-500 mb-3">{task.location}</p>
                            
                            <div className="grid grid-cols-2 gap-4 mb-4">
                              <div>
                                <p className="text-xs text-gray-500">Huidige Efficiency</p>
                                <div className="flex items-center gap-2">
                                  <Progress value={task.efficiency} className="h-2 flex-1" />
                                  <span className="text-sm font-semibold">{task.efficiency}%</span>
                                </div>
                              </div>
                              <div>
                                <p className="text-xs text-gray-500">Geschatte Besparing</p>
                                <p className="font-semibold text-green-600">{task.estimatedSavings}</p>
                              </div>
                            </div>
                            
                            <div className="bg-orange-50 p-3 rounded-lg">
                              <p className="text-xs text-orange-700 font-medium mb-1">Geïdentificeerde Issues:</p>
                              <ul className="list-disc list-inside text-sm text-orange-800">
                                {task.issues.map((issue, index) => (
                                  <li key={index}>{issue}</li>
                                ))}
                              </ul>
                            </div>
                          </div>
                        </div>
                        
                        <div className="flex justify-between items-center">
                          <span className="text-sm text-gray-500">Gepland: {task.dueDate}</span>
                          <Button size="sm" className="bg-orange-600 hover:bg-orange-700">
                            Plan Energiescan
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="monitoring" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <TrendingUp className="w-5 h-5 text-blue-600" />
                  Monitoring & Rapportage
                </CardTitle>
                <CardDescription>
                  Continue monitoring en periodieke rapporten voor klanten
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {monitoringTasks.map((task) => (
                    <Card key={task.id} className="hover:shadow-md transition-shadow">
                      <CardContent className="p-6">
                        <div className="flex items-start justify-between mb-4">
                          <div className="flex-1">
                            <div className="flex items-center gap-3 mb-2">
                              <div className="w-3 h-3 rounded-full bg-blue-500"></div>
                              <h3 className="font-semibold">{task.title}</h3>
                              <Badge className="bg-blue-100 text-blue-800">
                                In Progress
                              </Badge>
                            </div>
                            <p className="text-sm text-gray-600 mb-1">{task.client}</p>
                            <p className="text-sm text-gray-500 mb-3">Periode: {task.period}</p>
                            
                            <div className="grid grid-cols-2 gap-4 mb-4">
                              <div>
                                <p className="text-xs text-gray-500">Gerealiseerde Besparing</p>
                                <p className="font-semibold text-green-600">{task.totalSavings}</p>
                              </div>
                              <div>
                                <p className="text-xs text-gray-500">Gemiddelde Efficiency</p>
                                <div className="flex items-center gap-2">
                                  <Progress value={task.efficiency} className="h-2 flex-1" />
                                  <span className="text-sm font-semibold">{task.efficiency}%</span>
                                </div>
                              </div>
                            </div>
                            
                            <div className="bg-green-50 p-3 rounded-lg">
                              <p className="text-xs text-green-700 font-medium mb-1">Key Insights:</p>
                              <ul className="list-disc list-inside text-sm text-green-800">
                                {task.insights.map((insight, index) => (
                                  <li key={index}>{insight}</li>
                                ))}
                              </ul>
                            </div>
                          </div>
                        </div>
                        
                        <div className="flex justify-between items-center">
                          <span className="text-sm text-gray-500">Deadline: {task.dueDate}</span>
                          <Button size="sm" className="bg-blue-600 hover:bg-blue-700">
                            Genereer Rapport
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="clients" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Users className="w-5 h-5 text-teal-600" />
                  Klantbeheer
                </CardTitle>
                <CardDescription>
                  Overzicht en beheer van alle klanten
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex items-center space-x-2 mb-6">
                  <div className="relative flex-1 max-w-sm">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                    <Input
                      placeholder="Zoek klanten..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="pl-10"
                    />
                  </div>
                </div>

                <div className="space-y-4">
                  {filteredClients.map((client) => (
                    <Card key={client.id} className="hover:shadow-md transition-shadow">
                      <CardContent className="p-6">
                        <div className="flex items-start justify-between">
                          <div className="flex-1">
                            <div className="flex items-center gap-3 mb-2">
                              <Building2 className="w-5 h-5 text-gray-500" />
                              <h3 className="font-semibold text-lg">{client.name}</h3>
                              {getStatusBadge(client.status)}
                            </div>
                            
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
                              <div>
                                <p className="text-sm text-gray-600 mb-1">Contactpersoon</p>
                                <p className="font-medium">{client.contact}</p>
                                <div className="flex items-center gap-2 mt-1">
                                  <Mail className="w-4 h-4 text-gray-400" />
                                  <span className="text-sm text-gray-600">{client.email}</span>
                                </div>
                                <div className="flex items-center gap-2 mt-1">
                                  <Phone className="w-4 h-4 text-gray-400" />
                                  <span className="text-sm text-gray-600">{client.phone}</span>
                                </div>
                              </div>
                              
                              <div>
                                <div className="flex justify-between mb-2">
                                  <span className="text-sm text-gray-600">Locaties:</span>
                                  <span className="font-medium">{client.locations}</span>
                                </div>
                                <div className="flex justify-between mb-2">
                                  <span className="text-sm text-gray-600">Contracten:</span>
                                  <span className="font-medium">{client.contracts}</span>
                                </div>
                                <div className="flex justify-between mb-2">
                                  <span className="text-sm text-gray-600">Totale Besparing:</span>
                                  <span className="font-medium text-green-600">{client.totalSavings}</span>
                                </div>
                                <div className="flex justify-between mb-2">
                                  <span className="text-sm text-gray-600">Efficiency:</span>
                                  <div className="flex items-center gap-2">
                                    <Progress value={client.efficiency} className="h-2 w-16" />
                                    <span className="text-sm font-medium">{client.efficiency}%</span>
                                  </div>
                                </div>
                              </div>
                            </div>
                            
                            <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-3">
                              <div className="p-3 bg-blue-50 rounded-lg">
                                <div className="flex items-center gap-2 mb-1">
                                  <Calendar className="w-4 h-4 text-blue-600" />
                                  <span className="text-xs font-medium text-blue-900">Volgende Energiescan</span>
                                </div>
                                <p className="text-sm text-blue-800">{client.nextScan}</p>
                              </div>
                              <div className="p-3 bg-teal-50 rounded-lg">
                                <div className="flex items-center gap-2 mb-1">
                                  <AlertCircle className="w-4 h-4 text-teal-600" />
                                  <span className="text-xs font-medium text-teal-900">Prioritaire Actie</span>
                                </div>
                                <p className="text-sm text-teal-800">{client.upcomingAction}</p>
                              </div>
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>



          <TabsContent value="reports" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <FileText className="w-5 h-5 text-teal-600" />
                  Rapporten & Analyses
                </CardTitle>
                <CardDescription>
                  Genereer en beheer rapporten voor klanten
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  <Card className="hover:shadow-md transition-shadow cursor-pointer">
                    <CardContent className="p-6 text-center">
                      <BarChart3 className="w-8 h-8 text-teal-600 mx-auto mb-4" />
                      <h3 className="font-semibold mb-2">Energieverbruik Analyse</h3>
                      <p className="text-sm text-gray-600">Maandelijkse verbruiksrapporten</p>
                    </CardContent>
                  </Card>
                  
                  <Card className="hover:shadow-md transition-shadow cursor-pointer">
                    <CardContent className="p-6 text-center">
                      <TrendingUp className="w-8 h-8 text-green-600 mx-auto mb-4" />
                      <h3 className="font-semibold mb-2">Besparingsrapport</h3>
                      <p className="text-sm text-gray-600">Analyse van kostenbesparingen</p>
                    </CardContent>
                  </Card>
                  
                  <Card className="hover:shadow-md transition-shadow cursor-pointer">
                    <CardContent className="p-6 text-center">
                      <Settings className="w-8 h-8 text-blue-600 mx-auto mb-4" />
                      <h3 className="font-semibold mb-2">Efficiëntiescan</h3>
                      <p className="text-sm text-gray-600">Energie-efficiëntie evaluaties</p>
                    </CardContent>
                  </Card>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
}