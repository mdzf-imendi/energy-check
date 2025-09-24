import React, { useState } from 'react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Alert, AlertDescription } from './ui/alert';
import { Users, Building2 } from 'lucide-react';
import energyCheckLogo from 'figma:asset/3d10de44ab584be1ae5103585a4d5dfa431e347a.png';

interface LoginProps {
  supabase: any;
}

export function Login({ supabase }: LoginProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [activeTab, setActiveTab] = useState('client');

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const { error } = await supabase.auth.signInWithPassword({
        email,
        password,
      });

      if (error) {
        if (error.message.includes('Invalid login credentials')) {
          throw new Error('Ongeldige inloggegevens. Controleer uw e-mailadres en wachtwoord.');
        }
        throw error;
      }
    } catch (error: any) {
      console.log('Login error:', error);
      setError(error.message || 'Er is een fout opgetreden bij het inloggen');
    } finally {
      setLoading(false);
    }
  };

  const handleDemoLogin = (email: string, password: string) => {
    setEmail(email);
    setPassword(password);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-cyan-50 to-cyan-100 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        {/* Logo/Header */}
        <div className="text-center mb-8">
          <div className="mb-6">
            <img 
              src={energyCheckLogo} 
              alt="Energy-Check Logo" 
              className="h-20 mx-auto"
            />
          </div>
          <p className="text-gray-600">Welkom bij uw energieportaal</p>
        </div>

        <Card className="shadow-lg">
          <CardHeader>
            <CardTitle className="text-center text-xl">Inloggen</CardTitle>
            <CardDescription className="text-center">
              Toegang tot uw dashboard
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Tabs value={activeTab} onValueChange={setActiveTab} className="mb-6">
              <TabsList className="grid w-full grid-cols-2">
                <TabsTrigger value="client" className="flex items-center gap-2">
                  <Building2 className="w-4 h-4" />
                  Klant
                </TabsTrigger>
                <TabsTrigger value="employee" className="flex items-center gap-2">
                  <Users className="w-4 h-4" />
                  Medewerker
                </TabsTrigger>
              </TabsList>
              <TabsContent value="client" className="mt-4">
                <p className="text-sm text-gray-600 mb-4">
                  Log in om uw energiegegevens, contracten en tarieven te bekijken.
                </p>
              </TabsContent>
              <TabsContent value="employee" className="mt-4">
                <p className="text-sm text-gray-600 mb-4">
                  Medewerker toegang tot interne tools en klantbeheer.
                </p>
              </TabsContent>
            </Tabs>

            {error && (
              <Alert className="mb-4 border-red-200 bg-red-50">
                <AlertDescription className="text-red-700">
                  {error}
                </AlertDescription>
              </Alert>
            )}

            <form onSubmit={handleLogin} className="space-y-4">
              <div>
                <Input
                  type="email"
                  placeholder="E-mailadres"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="w-full"
                />
              </div>
              <div>
                <Input
                  type="password"
                  placeholder="Wachtwoord"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  className="w-full"
                />
              </div>
              <Button
                type="submit"
                disabled={loading}
                className="w-full"
                style={{ backgroundColor: '#00a8b6' }}
              >
                {loading ? 'Bezig met inloggen...' : 'Inloggen'}
              </Button>
            </form>

            <div className="mt-6 text-center">
              <p className="text-sm text-gray-600">
                Problemen met inloggen?{' '}
                <a href="mailto:support@energy-check.nl" className="hover:underline" style={{ color: '#00a8b6' }}>
                  Neem contact op
                </a>
              </p>
            </div>

            {/* Demo credentials */}
            <div className="mt-6 p-4 bg-cyan-50 rounded-lg border border-cyan-200">
              <p className="text-sm font-medium text-gray-900 mb-3">Demo Toegang:</p>
              <div className="space-y-2">
                <button
                  type="button"
                  onClick={() => handleDemoLogin('klant@demo.nl', 'demo123')}
                  className="w-full text-left p-2 bg-white rounded border hover:bg-gray-50 transition-colors"
                >
                  <div className="text-sm">
                    <strong style={{ color: '#00a8b6' }}>Klant Portal</strong>
                    <div className="text-xs text-gray-600">klant@demo.nl / demo123</div>
                  </div>
                </button>
                <button
                  type="button"
                  onClick={() => handleDemoLogin('medewerker@energy-check.nl', 'demo123')}
                  className="w-full text-left p-2 bg-white rounded border hover:bg-gray-50 transition-colors"
                >
                  <div className="text-sm">
                    <strong style={{ color: '#00a8b6' }}>Medewerker Portal</strong>
                    <div className="text-xs text-gray-600">medewerker@energy-check.nl / demo123</div>
                  </div>
                </button>
              </div>
              <p className="text-xs mt-2" style={{ color: '#00a8b6' }}>
                Klik op een optie om automatisch in te vullen
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}