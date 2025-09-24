import React from 'react';
import { Button } from './ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Progress } from './ui/progress';
import { Badge } from './ui/badge';
import { Separator } from './ui/separator';
import { 
  LogOut, 
  MapPin, 
  FileText, 
  TrendingUp, 
  Calendar,
  Building2,
  BarChart3,
  AlertCircle,
  CheckCircle
} from 'lucide-react';
import { EnergyConsumptionChart } from './EnergyConsumptionChart';
import { EnergyRatesChart } from './EnergyRatesChart';
import energyCheckLogo from 'figma:asset/3d10de44ab584be1ae5103585a4d5dfa431e347a.png';

interface ClientDashboardProps {
  user: any;
  onSignOut: () => void;
}

export function ClientDashboard({ user, onSignOut }: ClientDashboardProps) {
  // Enhanced data focused on Energy-Check's core value propositions
  const locations = [
    { 
      name: 'Hoofdkantoor Amsterdam', 
      usage: 1247, 
      maxUsage: 1500, 
      unit: 'kWh',
      savings: '12%',
      lastScan: '2024-09-15',
      efficiency: 'good'
    },
    { 
      name: 'Vestiging Rotterdam', 
      usage: 892, 
      maxUsage: 1200, 
      unit: 'kWh',
      savings: '8%',
      lastScan: '2024-10-02',
      efficiency: 'excellent'
    },
    { 
      name: 'Magazijn Utrecht', 
      usage: 2134, 
      maxUsage: 2500, 
      unit: 'kWh',
      savings: '15%',
      lastScan: '2024-08-28',
      efficiency: 'needs_attention'
    }
  ];

  const energyProcurement = [
    { 
      service: 'Elektriciteit', 
      provider: 'Eneco Business', 
      status: 'Actief', 
      endDate: '31-12-2024',
      currentRate: '€0,23/kWh',
      marketRate: '€0,28/kWh',
      savings: '€2.340/jaar',
      nextAction: 'Verlenging onderhandeling'
    },
    { 
      service: 'Gas', 
      provider: 'Vattenfall', 
      status: 'Actief', 
      endDate: '30-06-2025',
      currentRate: '€0,85/m³',
      marketRate: '€0,92/m³',
      savings: '€1.680/jaar',
      nextAction: 'Monitoring marktprijs'
    }
  ];

  const monitoringAlerts = [
    {
      date: '15 Jan 2025',
      title: 'Optimale contractverlenging moment',
      description: 'Marktprijzen zijn 12% gedaald - tijd om te onderhandelen',
      priority: 'high',
      type: 'procurement',
      action: 'Contact Energy-Check voor nieuwe tarieven'
    },
    {
      date: '28 Jan 2025',
      title: 'Energiescan Magazijn Utrecht',
      description: 'Efficiency gedaald tot 78% - scan aanbevolen',
      priority: 'medium',
      type: 'scan',
      action: 'Plan energiescan in'
    },
    {
      date: '10 Feb 2025',
      title: 'Kwartaalrapport Q4 2024',
      description: 'Totale besparing: €4.680 dit kwartaal',
      priority: 'low',
      type: 'report',
      action: 'Bekijk volledige rapportage'
    }
  ];

  // Calculate total savings
  const totalMonthlySavings = energyProcurement.reduce((total, contract) => {
    const yearlySaving = parseInt(contract.savings.replace(/[€.,]/g, '').replace('/jaar', ''));
    return total + (yearlySaving / 12);
  }, 0);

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
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <span className="text-sm text-gray-600">
                Welkom, {user?.user_metadata?.name || user?.email}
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
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Energie Dashboard</h2>
          <p className="text-gray-600">Uw complete energie-overzicht: inkoop, monitoring & besparingen</p>
          
          {/* Key metrics banner */}
          <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="rounded-lg p-4 text-white" style={{ background: 'linear-gradient(to right, #00a8b6, #14b8a6)' }}>
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-cyan-100 text-sm">Maandelijkse Besparing</p>
                  <p className="text-2xl font-bold">€{totalMonthlySavings.toLocaleString()}</p>
                </div>
                <TrendingUp className="w-8 h-8 text-cyan-200" />
              </div>
            </div>
            <div className="bg-gradient-to-r from-blue-500 to-blue-600 rounded-lg p-4 text-white">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-blue-100 text-sm">Actieve Locaties</p>
                  <p className="text-2xl font-bold">{locations.length}</p>
                </div>
                <MapPin className="w-8 h-8 text-blue-200" />
              </div>
            </div>
            <div className="bg-gradient-to-r from-green-500 to-green-600 rounded-lg p-4 text-white">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-green-100 text-sm">Gemiddelde Efficiency</p>
                  <p className="text-2xl font-bold">87%</p>
                </div>
                <BarChart3 className="w-8 h-8 text-green-200" />
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          {/* Energy Monitoring per Location */}
          <Card className="lg:col-span-2">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <BarChart3 className="w-5 h-5" style={{ color: '#00a8b6' }} />
                Energie Monitoring & Efficiency
              </CardTitle>
              <CardDescription>
                Live verbruik, besparingen en efficiency per locatie
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                {locations.map((location, index) => (
                  <div key={index} className="border rounded-lg p-4 hover:shadow-md transition-shadow">
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center gap-2">
                        <MapPin className="w-4 h-4 text-gray-500" />
                        <span className="font-medium">{location.name}</span>
                        <Badge 
                          className={`ml-2 ${
                            location.efficiency === 'excellent' ? 'bg-green-100 text-green-800' :
                            location.efficiency === 'good' ? 'bg-blue-100 text-blue-800' :
                            'bg-orange-100 text-orange-800'
                          }`}
                        >
                          {location.efficiency === 'excellent' ? 'Excellent' :
                           location.efficiency === 'good' ? 'Goed' :
                           'Aandacht vereist'}
                        </Badge>
                      </div>
                      <div className="text-right">
                        <span className="font-semibold text-lg">{location.usage.toLocaleString()}</span>
                        <span className="text-gray-500 ml-1">{location.unit}/maand</span>
                      </div>
                    </div>
                    
                    <div className="grid grid-cols-3 gap-4 mb-3">
                      <div className="text-center">
                        <p className="text-sm text-gray-600">Verbruik</p>
                        <Progress 
                          value={(location.usage / location.maxUsage) * 100} 
                          className="h-2 mt-1"
                        />
                        <p className="text-xs text-gray-500 mt-1">
                          {Math.round((location.usage / location.maxUsage) * 100)}%
                        </p>
                      </div>
                      <div className="text-center">
                        <p className="text-sm text-gray-600">Besparing</p>
                        <p className="text-lg font-semibold text-green-600">{location.savings}</p>
                        <p className="text-xs text-gray-500">vs vorig jaar</p>
                      </div>
                      <div className="text-center">
                        <p className="text-sm text-gray-600">Laatste Scan</p>
                        <p className="text-sm font-medium">{location.lastScan}</p>
                        <p className="text-xs text-gray-500">Energy-Check</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          {/* Energy Procurement */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <FileText className="w-5 h-5 text-teal-600" />
                Energie Inkoop & Contractbeheer
              </CardTitle>
              <CardDescription>
                Uw energiecontracten beheerd door Energy-Check
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {energyProcurement.map((contract, index) => (
                  <div key={index} className="border rounded-lg p-4">
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center gap-3">
                        <Building2 className="w-5 h-5" style={{ color: '#00a8b6' }} />
                        <div>
                          <div className="font-medium">{contract.service}</div>
                          <div className="text-sm text-gray-600">{contract.provider}</div>
                        </div>
                      </div>
                      <Badge variant="outline" className="bg-green-50 text-green-700 border-green-200">
                        <CheckCircle className="w-3 h-3 mr-1" />
                        {contract.status}
                      </Badge>
                    </div>
                    
                    <div className="grid grid-cols-2 gap-4 mb-3">
                      <div>
                        <p className="text-xs text-gray-500">Uw tarief</p>
                        <p className="font-semibold text-green-600">{contract.currentRate}</p>
                      </div>
                      <div>
                        <p className="text-xs text-gray-500">Markttarief</p>
                        <p className="font-semibold text-gray-600 line-through">{contract.marketRate}</p>
                      </div>
                    </div>
                    
                    <div className="bg-green-50 rounded p-3 mb-3">
                      <div className="flex items-center gap-2">
                        <TrendingUp className="w-4 h-4 text-green-600" />
                        <span className="text-sm font-medium text-green-800">
                          Besparing: {contract.savings}
                        </span>
                      </div>
                    </div>
                    
                    <div className="flex justify-between items-center text-sm">
                      <span className="text-gray-600">Einddatum: {contract.endDate}</span>
                      <span className="text-teal-600 font-medium">{contract.nextAction}</span>
                    </div>
                    
                    {index < energyProcurement.length - 1 && <Separator className="mt-4" />}
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <TrendingUp className="w-5 h-5 text-teal-600" />
                Markt Monitoring
              </CardTitle>
              <CardDescription>
                Live energieprijzen & optimale inkoopmomenten
              </CardDescription>
            </CardHeader>
            <CardContent>
              <EnergyRatesChart />
              <div className="mt-4 p-3 bg-blue-50 rounded-lg">
                <div className="flex items-center gap-2 mb-2">
                  <AlertCircle className="w-4 h-4 text-blue-600" />
                  <span className="text-sm font-medium text-blue-900">Markt Inzicht</span>
                </div>
                <p className="text-sm text-blue-800">
                  Energieprijzen zijn 8% gedaald sinds vorige maand. 
                  Energy-Check monitort optimale inkoopmomenten voor u.
                </p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Energy-Check Action Items */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Calendar className="w-5 h-5 text-teal-600" />
              Energy-Check Acties & Aanbevelingen
            </CardTitle>
            <CardDescription>
              Proactieve monitoring en expertise voor optimale energieresultaten
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {monitoringAlerts.map((alert, index) => (
                <div key={index} className={`border-l-4 p-4 rounded-r-lg ${
                  alert.priority === 'high' ? 'border-red-400 bg-red-50' :
                  alert.priority === 'medium' ? 'border-orange-400 bg-orange-50' :
                  'border-green-400 bg-green-50'
                }`}>
                  <div className="flex items-start gap-4">
                    <div className="flex-shrink-0 mt-1">
                      {alert.type === 'procurement' && <Building2 className="w-5 h-5" style={{ color: '#00a8b6' }} />}
                      {alert.type === 'scan' && <BarChart3 className="w-5 h-5 text-orange-500" />}
                      {alert.type === 'report' && <FileText className="w-5 h-5 text-blue-500" />}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between mb-2">
                        <h4 className="font-semibold text-gray-900">{alert.title}</h4>
                        <span className="text-sm text-gray-600">{alert.date}</span>
                      </div>
                      <p className="text-sm text-gray-700 mb-3">{alert.description}</p>
                      <div className="flex items-center justify-between">
                        <Badge className={`${
                          alert.type === 'procurement' ? 'bg-teal-100 text-teal-800' :
                          alert.type === 'scan' ? 'bg-orange-100 text-orange-800' :
                          'bg-blue-100 text-blue-800'
                        }`}>
                          {alert.type === 'procurement' ? 'Energie Inkoop' :
                           alert.type === 'scan' ? 'Energie Scan' :
                           'Monitoring'}
                        </Badge>
                        <Button
                          size="sm"
                          className="text-white"
                          style={{ backgroundColor: '#00a8b6' }}
                        >
                          {alert.action}
                        </Button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            
            {/* Energy-Check Contact */}
            <div className="mt-6 p-4 bg-cyan-50 border border-cyan-200 rounded-lg">
              <div className="flex items-center gap-3 mb-2">
                <div className="w-8 h-8 rounded-full flex items-center justify-center" style={{ backgroundColor: '#00a8b6' }}>
                  <Building2 className="w-4 h-4 text-white" />
                </div>
                <h4 className="font-semibold text-gray-900">Energy-Check Expert</h4>
              </div>
              <p className="text-sm text-gray-800 mb-3">
                Uw persoonlijke energie-adviseur monitort continu de markt en uw verbruik 
                voor optimale besparingen en duurzaamheid.
              </p>
              <Button className="text-white" style={{ backgroundColor: '#00a8b6' }}>
                Contact opnemen
              </Button>
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  );
}