import { Hono } from 'npm:hono';
import { cors } from 'npm:hono/cors';
import { logger } from 'npm:hono/logger';
import { createClient } from 'npm:@supabase/supabase-js@2';
import * as kv from './kv_store.tsx';

const app = new Hono();

// Enable CORS and logging
app.use('*', cors({
  origin: '*',
  allowMethods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowHeaders: ['Content-Type', 'Authorization'],
}));

app.use('*', logger(console.log));

// Initialize Supabase client with service role key
const supabase = createClient(
  Deno.env.get('SUPABASE_URL')!,
  Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!
);

// Health check endpoint
app.get('/make-server-d3b04f92/health', (c) => {
  return c.json({ status: 'healthy', timestamp: new Date().toISOString() });
});

// Sign up endpoint for new users
app.post('/make-server-d3b04f92/signup', async (c) => {
  try {
    const { email, password, name, role } = await c.req.json();

    if (!email || !password) {
      return c.json({ error: 'Email and password are required' }, 400);
    }

    // Create user with Supabase Auth
    const { data, error } = await supabase.auth.admin.createUser({
      email,
      password,
      user_metadata: { 
        name: name || email.split('@')[0],
        role: role || 'client'
      },
      // Automatically confirm the user's email since an email server hasn't been configured.
      email_confirm: true
    });

    if (error) {
      console.log('Signup error:', error);
      return c.json({ error: error.message }, 400);
    }

    // Store additional user data in KV store if needed
    if (data.user) {
      await kv.set(`user:${data.user.id}`, {
        id: data.user.id,
        email: data.user.email,
        name: name || email.split('@')[0],
        role: role || 'client',
        created_at: new Date().toISOString()
      });
    }

    return c.json({ 
      message: 'User created successfully',
      user: {
        id: data.user?.id,
        email: data.user?.email,
        name: name || email.split('@')[0],
        role: role || 'client'
      }
    });

  } catch (error) {
    console.log('Signup error in server:', error);
    return c.json({ error: 'Internal server error during signup' }, 500);
  }
});

// Get user profile endpoint
app.get('/make-server-d3b04f92/profile', async (c) => {
  try {
    const accessToken = c.req.header('Authorization')?.split(' ')[1];
    
    if (!accessToken) {
      return c.json({ error: 'Authorization token required' }, 401);
    }

    const { data: { user }, error } = await supabase.auth.getUser(accessToken);
    
    if (error || !user) {
      return c.json({ error: 'Invalid token or user not found' }, 401);
    }

    // Get additional user data from KV store
    const userData = await kv.get(`user:${user.id}`);

    return c.json({
      user: {
        id: user.id,
        email: user.email,
        name: user.user_metadata?.name || userData?.name || user.email?.split('@')[0],
        role: user.user_metadata?.role || userData?.role || 'client',
        last_sign_in: user.last_sign_in_at
      }
    });

  } catch (error) {
    console.log('Profile fetch error:', error);
    return c.json({ error: 'Internal server error while fetching profile' }, 500);
  }
});

// Get client data endpoint (for client dashboard)
app.get('/make-server-d3b04f92/client-data', async (c) => {
  try {
    const accessToken = c.req.header('Authorization')?.split(' ')[1];
    
    if (!accessToken) {
      return c.json({ error: 'Authorization token required' }, 401);
    }

    const { data: { user }, error } = await supabase.auth.getUser(accessToken);
    
    if (error || !user) {
      return c.json({ error: 'Unauthorized' }, 401);
    }

    // Sample client data - in a real app this would come from the database
    const clientData = {
      locations: [
        { name: 'Hoofdkantoor Amsterdam', usage: 85, maxUsage: 120, unit: 'kWh' },
        { name: 'Vestiging Rotterdam', usage: 62, maxUsage: 100, unit: 'kWh' },
        { name: 'Magazijn Utrecht', usage: 94, maxUsage: 150, unit: 'kWh' }
      ],
      contracts: [
        { 
          service: 'Elektriciteit', 
          provider: 'Eneco', 
          status: 'Actief', 
          endDate: '31-12-2024',
          rate: '€0,23/kWh'
        },
        { 
          service: 'Gas', 
          provider: 'Vattenfall', 
          status: 'Actief', 
          endDate: '30-06-2025',
          rate: '€0,85/m³'
        }
      ],
      upcomingActions: [
        {
          date: '15 Jan 2025',
          title: 'Contractverlenging elektriciteit',
          description: 'Beoordeel nieuwe tariefopties',
          priority: 'high'
        }
      ]
    };

    return c.json(clientData);

  } catch (error) {
    console.log('Client data fetch error:', error);
    return c.json({ error: 'Internal server error while fetching client data' }, 500);
  }
});

// Get employee data endpoint (for employee dashboard)
app.get('/make-server-d3b04f92/employee-data', async (c) => {
  try {
    const accessToken = c.req.header('Authorization')?.split(' ')[1];
    
    if (!accessToken) {
      return c.json({ error: 'Authorization token required' }, 401);
    }

    const { data: { user }, error } = await supabase.auth.getUser(accessToken);
    
    if (error || !user) {
      return c.json({ error: 'Unauthorized' }, 401);
    }

    // Check if user is employee
    const isEmployee = user.email?.includes('@energy-check.nl') || user.user_metadata?.role === 'employee';
    
    if (!isEmployee) {
      return c.json({ error: 'Access denied - employees only' }, 403);
    }

    // Sample employee data - in a real app this would come from the database
    const employeeData = {
      clients: [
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
          upcomingAction: 'Contractverlenging Q1 2025'
        }
      ],
      tasks: [
        {
          id: 1,
          title: 'Energiescan Rotterdam - TechCorp',
          client: 'TechCorp Nederland',
          dueDate: '2025-01-15',
          priority: 'high',
          type: 'scan',
          status: 'pending'
        }
      ]
    };

    return c.json(employeeData);

  } catch (error) {
    console.log('Employee data fetch error:', error);
    return c.json({ error: 'Internal server error while fetching employee data' }, 500);
  }
});

// Create some demo users on startup
app.post('/make-server-d3b04f92/create-demo-users', async (c) => {
  try {
    let clientResult, employeeResult;
    const results = [];

    // Create demo client user
    try {
      clientResult = await supabase.auth.admin.createUser({
        email: 'klant@demo.nl',
        password: 'demo123',
        user_metadata: { 
          name: 'Demo Klant',
          role: 'client'
        },
        email_confirm: true
      });
      
      if (clientResult.data?.user) {
        results.push('Client user created successfully');
        // Store additional user data
        await kv.set(`user:${clientResult.data.user.id}`, {
          id: clientResult.data.user.id,
          email: clientResult.data.user.email,
          name: 'Demo Klant',
          role: 'client',
          created_at: new Date().toISOString()
        });
      }
    } catch (error: any) {
      if (error.message.includes('already registered')) {
        results.push('Client user already exists');
      } else {
        console.log('Client user creation error:', error);
        results.push(`Client user error: ${error.message}`);
      }
    }

    // Create demo employee user
    try {
      employeeResult = await supabase.auth.admin.createUser({
        email: 'medewerker@energy-check.nl',
        password: 'demo123',
        user_metadata: { 
          name: 'Demo Medewerker',
          role: 'employee'
        },
        email_confirm: true
      });

      if (employeeResult.data?.user) {
        results.push('Employee user created successfully');
        // Store additional user data
        await kv.set(`user:${employeeResult.data.user.id}`, {
          id: employeeResult.data.user.id,
          email: employeeResult.data.user.email,
          name: 'Demo Medewerker',
          role: 'employee',
          created_at: new Date().toISOString()
        });
      }
    } catch (error: any) {
      if (error.message.includes('already registered')) {
        results.push('Employee user already exists');
      } else {
        console.log('Employee user creation error:', error);
        results.push(`Employee user error: ${error.message}`);
      }
    }

    return c.json({ 
      message: 'Demo user initialization completed',
      results,
      client: clientResult?.data?.user?.email || 'klant@demo.nl',
      employee: employeeResult?.data?.user?.email || 'medewerker@energy-check.nl'
    });

  } catch (error) {
    console.log('Demo user creation error:', error);
    return c.json({ 
      error: 'Error during demo user initialization',
      details: error.message 
    }, 500);
  }
});

// Default 404 handler
app.notFound((c) => {
  return c.json({ error: 'Endpoint not found' }, 404);
});

// Error handler
app.onError((err, c) => {
  console.error('Server error:', err);
  return c.json({ error: 'Internal server error' }, 500);
});

Deno.serve(app.fetch);