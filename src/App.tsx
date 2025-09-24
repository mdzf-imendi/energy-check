import React, { useState, useEffect } from 'react';
import { Login } from './components/Login';
import { ClientDashboard } from './components/ClientDashboard';
import { EmployeeDashboard } from './components/EmployeeDashboard';
import { createClient } from '@supabase/supabase-js';
import { projectId, publicAnonKey } from './utils/supabase/info';

const supabase = createClient(
  `https://${projectId}.supabase.co`,
  publicAnonKey
);

export default function App() {
  const [session, setSession] = useState(null);
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [demoUsersCreated, setDemoUsersCreated] = useState(false);

  // Function to create demo users
  const createDemoUsers = async () => {
    try {
      const response = await fetch(`https://${projectId}.supabase.co/functions/v1/make-server-d3b04f92/create-demo-users`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${publicAnonKey}`,
          'Content-Type': 'application/json',
        },
      });

      const result = await response.json();
      console.log('Demo users creation result:', result);
      setDemoUsersCreated(true);
    } catch (error) {
      console.log('Error creating demo users (they may already exist):', error);
      setDemoUsersCreated(true); // Continue anyway
    }
  };

  useEffect(() => {
    // Create demo users first
    createDemoUsers();

    // Check for existing session
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session);
      if (session?.user) {
        setUser(session.user);
      }
      setLoading(false);
    });

    // Listen for auth changes
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session);
      setUser(session?.user || null);
      setLoading(false);
    });

    return () => subscription.unsubscribe();
  }, []);

  const handleSignOut = async () => {
    await supabase.auth.signOut();
    setSession(null);
    setUser(null);
  };

  if (loading || !demoUsersCreated) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 mx-auto mb-4" style={{ borderBottomColor: '#00a8b6' }}></div>
          <p className="text-gray-600">
            {!demoUsersCreated ? 'Initialiseren van demo gebruikers...' : 'Laden...'}
          </p>
        </div>
      </div>
    );
  }

  if (!session) {
    return <Login supabase={supabase} />;
  }

  // Determine user role based on email domain or metadata
  const isEmployee = user?.email?.includes('@energy-check.nl') || user?.user_metadata?.role === 'employee';

  return (
    <div className="min-h-screen bg-gray-50">
      {isEmployee ? (
        <EmployeeDashboard user={user} onSignOut={handleSignOut} />
      ) : (
        <ClientDashboard user={user} onSignOut={handleSignOut} />
      )}
    </div>
  );
}