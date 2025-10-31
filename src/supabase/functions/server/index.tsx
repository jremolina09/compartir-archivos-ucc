import { Hono } from 'npm:hono';
import { cors } from 'npm:hono/cors';
import { logger } from 'npm:hono/logger';
import { createClient } from 'jsr:@supabase/supabase-js@2';
import * as kv from './kv_store.tsx';

const app = new Hono();

app.use('*', cors());
app.use('*', logger(console.log));

const supabase = createClient(
  Deno.env.get('SUPABASE_URL')!,
  Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!,
);

const BUCKET_NAME = 'make-61044491-university-files';

// Initialize storage bucket
async function initializeBucket() {
  try {
    const { data: buckets } = await supabase.storage.listBuckets();
    const bucketExists = buckets?.some(bucket => bucket.name === BUCKET_NAME);
    if (!bucketExists) {
      const { error } = await supabase.storage.createBucket(BUCKET_NAME, {
        public: false,
      });
      if (error) {
        console.log(`Error creating bucket: ${error.message}`);
      } else {
        console.log(`Bucket ${BUCKET_NAME} created successfully`);
      }
    }
  } catch (error) {
    console.log(`Error initializing bucket: ${error}`);
  }
}

initializeBucket();

// Helper function to verify user
async function verifyUser(request: Request) {
  const accessToken = request.headers.get('Authorization')?.split(' ')[1];
  const { data: { user }, error } = await supabase.auth.getUser(accessToken);
  if (!user?.id) {
    return null;
  }
  return user;
}

// Sign up route
app.post('/make-server-61044491/signup', async (c) => {
  try {
    const { email, password, name, role, careerId } = await c.req.json();
    
    // Check if user already exists
    const { data: existingUsers } = await supabase.auth.admin.listUsers();
    const userExists = existingUsers?.users?.some(u => u.email === email);
    
    if (userExists) {
      console.log(`User already exists: ${email}`);
      return c.json({ error: 'User already exists', userExists: true }, 200);
    }
    
    const { data, error } = await supabase.auth.admin.createUser({
      email,
      password,
      user_metadata: { name, role, careerId },
      // Automatically confirm the user's email since an email server hasn't been configured.
      email_confirm: true
    });

    if (error) {
      console.log(`Signup error: ${error.message}`);
      return c.json({ error: error.message }, 400);
    }

    // Store user in KV
    await kv.set(`users:${data.user.id}`, {
      id: data.user.id,
      email,
      name,
      role,
      careerId
    });

    console.log(`User created successfully: ${email}`);
    return c.json({ user: data.user, success: true });
  } catch (error) {
    console.log(`Signup error: ${error}`);
    return c.json({ error: 'Failed to sign up' }, 500);
  }
});

// Get current user profile
app.get('/make-server-61044491/profile', async (c) => {
  try {
    const user = await verifyUser(c.req.raw);
    if (!user) {
      return c.json({ error: 'Unauthorized' }, 401);
    }

    const profile = await kv.get(`users:${user.id}`);
    if (!profile) {
      return c.json({ error: 'Profile not found' }, 404);
    }

    return c.json(profile);
  } catch (error) {
    console.log(`Profile fetch error: ${error}`);
    return c.json({ error: 'Failed to fetch profile' }, 500);
  }
});

// Update user profile
app.put('/make-server-61044491/profile', async (c) => {
  try {
    const user = await verifyUser(c.req.raw);
    if (!user) {
      return c.json({ error: 'Unauthorized' }, 401);
    }

    const { name, role, careerId } = await c.req.json();
    
    const existingProfile = await kv.get(`users:${user.id}`);
    const updatedProfile = {
      ...existingProfile,
      name,
      role,
      careerId
    };

    await kv.set(`users:${user.id}`, updatedProfile);

    return c.json(updatedProfile);
  } catch (error) {
    console.log(`Profile update error: ${error}`);
    return c.json({ error: 'Failed to update profile' }, 500);
  }
});

// Get all careers
app.get('/make-server-61044491/careers', async (c) => {
  try {
    const careers = await kv.get('careers') || [];
    return c.json(careers);
  } catch (error) {
    console.log(`Careers fetch error: ${error}`);
    return c.json({ error: 'Failed to fetch careers' }, 500);
  }
});

// Create career (admin only)
app.post('/make-server-61044491/careers', async (c) => {
  try {
    const user = await verifyUser(c.req.raw);
    if (!user) {
      return c.json({ error: 'Unauthorized' }, 401);
    }

    const { name } = await c.req.json();
    const careers = await kv.get('careers') || [];
    
    const newCareer = {
      id: crypto.randomUUID(),
      name
    };

    careers.push(newCareer);
    await kv.set('careers', careers);

    return c.json(newCareer);
  } catch (error) {
    console.log(`Career creation error: ${error}`);
    return c.json({ error: 'Failed to create career' }, 500);
  }
});

// Get subjects by career
app.get('/make-server-61044491/subjects/:careerId', async (c) => {
  try {
    const careerId = c.req.param('careerId');
    const subjects = await kv.get(`subjects:${careerId}`) || [];
    return c.json(subjects);
  } catch (error) {
    console.log(`Subjects fetch error: ${error}`);
    return c.json({ error: 'Failed to fetch subjects' }, 500);
  }
});

// Create subject
app.post('/make-server-61044491/subjects', async (c) => {
  try {
    const user = await verifyUser(c.req.raw);
    if (!user) {
      return c.json({ error: 'Unauthorized' }, 401);
    }

    const { name, careerId } = await c.req.json();
    const subjects = await kv.get(`subjects:${careerId}`) || [];
    
    const newSubject = {
      id: crypto.randomUUID(),
      name,
      careerId
    };

    subjects.push(newSubject);
    await kv.set(`subjects:${careerId}`, subjects);

    return c.json(newSubject);
  } catch (error) {
    console.log(`Subject creation error: ${error}`);
    return c.json({ error: 'Failed to create subject' }, 500);
  }
});

// Enroll in subject
app.post('/make-server-61044491/enrollments', async (c) => {
  try {
    const user = await verifyUser(c.req.raw);
    if (!user) {
      return c.json({ error: 'Unauthorized' }, 401);
    }

    const { subjectId } = await c.req.json();
    const profile = await kv.get(`users:${user.id}`);
    
    await kv.set(`enrollments:${user.id}:${subjectId}`, {
      userId: user.id,
      subjectId,
      role: profile.role
    });

    return c.json({ success: true });
  } catch (error) {
    console.log(`Enrollment error: ${error}`);
    return c.json({ error: 'Failed to enroll' }, 500);
  }
});

// Get user enrollments
app.get('/make-server-61044491/enrollments', async (c) => {
  try {
    const user = await verifyUser(c.req.raw);
    if (!user) {
      return c.json({ error: 'Unauthorized' }, 401);
    }

    const enrollments = await kv.getByPrefix(`enrollments:${user.id}:`);
    return c.json(enrollments);
  } catch (error) {
    console.log(`Enrollments fetch error: ${error}`);
    return c.json({ error: 'Failed to fetch enrollments' }, 500);
  }
});

// Upload file
app.post('/make-server-61044491/upload', async (c) => {
  try {
    const user = await verifyUser(c.req.raw);
    if (!user) {
      return c.json({ error: 'Unauthorized' }, 401);
    }

    const formData = await c.req.formData();
    const file = formData.get('file') as File;
    const subjectId = formData.get('subjectId') as string;

    if (!file || !subjectId) {
      return c.json({ error: 'File and subjectId required' }, 400);
    }

    // Check if user is enrolled
    const enrollment = await kv.get(`enrollments:${user.id}:${subjectId}`);
    if (!enrollment) {
      return c.json({ error: 'Not enrolled in this subject' }, 403);
    }

    const fileId = crypto.randomUUID();
    const fileName = `${subjectId}/${fileId}-${file.name}`;
    const fileBuffer = await file.arrayBuffer();

    const { error: uploadError } = await supabase.storage
      .from(BUCKET_NAME)
      .upload(fileName, fileBuffer, {
        contentType: file.type,
      });

    if (uploadError) {
      console.log(`File upload error: ${uploadError.message}`);
      return c.json({ error: uploadError.message }, 400);
    }

    // Store file metadata
    const files = await kv.get(`files:${subjectId}`) || [];
    const profile = await kv.get(`users:${user.id}`);
    
    const fileData = {
      id: fileId,
      name: file.name,
      uploadedBy: profile.name,
      uploadedById: user.id,
      uploadedAt: new Date().toISOString(),
      storagePath: fileName,
      subjectId,
      size: file.size
    };

    files.push(fileData);
    await kv.set(`files:${subjectId}`, files);

    // Create notifications for all enrolled users
    const allEnrollments = await kv.getByPrefix(`enrollments:`);
    for (const enroll of allEnrollments) {
      if (enroll.subjectId === subjectId && enroll.userId !== user.id) {
        const notifications = await kv.get(`notifications:${enroll.userId}`) || [];
        notifications.unshift({
          id: crypto.randomUUID(),
          message: `${profile.name} subió un archivo: ${file.name}`,
          fileId,
          subjectId,
          timestamp: new Date().toISOString(),
          read: false
        });
        // Keep only last 50 notifications
        if (notifications.length > 50) {
          notifications.pop();
        }
        await kv.set(`notifications:${enroll.userId}`, notifications);
      }
    }

    return c.json(fileData);
  } catch (error) {
    console.log(`Upload error: ${error}`);
    return c.json({ error: 'Failed to upload file' }, 500);
  }
});

// Get files by subject
app.get('/make-server-61044491/files/:subjectId', async (c) => {
  try {
    const user = await verifyUser(c.req.raw);
    if (!user) {
      return c.json({ error: 'Unauthorized' }, 401);
    }

    const subjectId = c.req.param('subjectId');
    
    // Check if user is enrolled
    const enrollment = await kv.get(`enrollments:${user.id}:${subjectId}`);
    if (!enrollment) {
      return c.json({ error: 'Not enrolled in this subject' }, 403);
    }

    const files = await kv.get(`files:${subjectId}`) || [];
    
    // Generate signed URLs for files
    const filesWithUrls = await Promise.all(
      files.map(async (file: any) => {
        const { data, error } = await supabase.storage
          .from(BUCKET_NAME)
          .createSignedUrl(file.storagePath, 3600); // 1 hour expiry

        return {
          ...file,
          url: error ? null : data.signedUrl
        };
      })
    );

    return c.json(filesWithUrls);
  } catch (error) {
    console.log(`Files fetch error: ${error}`);
    return c.json({ error: 'Failed to fetch files' }, 500);
  }
});

// Get notifications
app.get('/make-server-61044491/notifications', async (c) => {
  try {
    const user = await verifyUser(c.req.raw);
    if (!user) {
      return c.json({ error: 'Unauthorized' }, 401);
    }

    const notifications = await kv.get(`notifications:${user.id}`) || [];
    return c.json(notifications);
  } catch (error) {
    console.log(`Notifications fetch error: ${error}`);
    return c.json({ error: 'Failed to fetch notifications' }, 500);
  }
});

// Mark notification as read
app.put('/make-server-61044491/notifications/:notificationId/read', async (c) => {
  try {
    const user = await verifyUser(c.req.raw);
    if (!user) {
      return c.json({ error: 'Unauthorized' }, 401);
    }

    const notificationId = c.req.param('notificationId');
    const notifications = await kv.get(`notifications:${user.id}`) || [];
    
    const updated = notifications.map((n: any) => 
      n.id === notificationId ? { ...n, read: true } : n
    );

    await kv.set(`notifications:${user.id}`, updated);

    return c.json({ success: true });
  } catch (error) {
    console.log(`Notification update error: ${error}`);
    return c.json({ error: 'Failed to update notification' }, 500);
  }
});

// Initialize demo data
app.post('/make-server-61044491/init-demo', async (c) => {
  try {
    // Create demo careers
    const careers = [
      { id: '1', name: 'Ingeniería en Sistemas' },
      { id: '2', name: 'Medicina' },
      { id: '3', name: 'Derecho' },
      { id: '4', name: 'Administración de Empresas' }
    ];
    await kv.set('careers', careers);

    // Create demo subjects for each career
    await kv.set('subjects:1', [
      { id: 's1', name: 'Programación I', careerId: '1' },
      { id: 's2', name: 'Base de Datos', careerId: '1' },
      { id: 's3', name: 'Redes de Computadoras', careerId: '1' }
    ]);

    await kv.set('subjects:2', [
      { id: 's4', name: 'Anatomía', careerId: '2' },
      { id: 's5', name: 'Fisiología', careerId: '2' }
    ]);

    await kv.set('subjects:3', [
      { id: 's6', name: 'Derecho Civil', careerId: '3' },
      { id: 's7', name: 'Derecho Penal', careerId: '3' }
    ]);

    await kv.set('subjects:4', [
      { id: 's8', name: 'Contabilidad', careerId: '4' },
      { id: 's9', name: 'Marketing', careerId: '4' }
    ]);

    return c.json({ success: true, message: 'Demo data initialized' });
  } catch (error) {
    console.log(`Demo init error: ${error}`);
    return c.json({ error: 'Failed to initialize demo data' }, 500);
  }
});

Deno.serve(app.fetch);
