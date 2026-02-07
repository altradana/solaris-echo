// ============================================================
// SOLARIS ECHO - SUPABASE CLIENT INITIALIZATION
// ============================================================

const SUPABASE_URL = 'https://euerghtlozfceicihhzw.supabase.co';
const SUPABASE_ANON_KEY = 'sb_publishable_9RbjwqYqTEe8i0M_8VYZIA_Khuf4pQc';

const { createClient } = supabase;
const supabaseClient = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

// ============================================================
// DESTINATIONS FUNCTIONS
// ============================================================

async function getDestinations() {
  try {
    const { data, error } = await supabaseClient
      .from('destinations')
      .select('*')
      .order('id', { ascending: true });
    
    if (error) {
      console.error('Error fetching destinations:', error);
      return [];
    }
    console.log('✅ Destinations loaded:', data.length);
    return data;
  } catch (err) {
    console.error('Unexpected error in getDestinations:', err);
    return [];
  }
}

async function getDestinationById(destinationId) {
  try {
    const { data, error } = await supabaseClient
      .from('destinations')
      .select('*')
      .eq('id', destinationId)
      .single();
    
    if (error) {
      console.error('Error fetching destination:', error);
      return null;
    }
    return data;
  } catch (err) {
    console.error('Unexpected error in getDestinationById:', err);
    return null;
  }
}

// ============================================================
// TOURS FUNCTIONS
// ============================================================

// ============================================================
// TOURS FUNCTIONS
// ============================================================

async function getTours() {
  try {
    const { data, error } = await supabaseClient
      .from('tours')
      .select(`
        *,
        destinations(name, region)
      `)
      .order('id', { ascending: true });
    
    if (error) {
      console.error('Error fetching tours:', error);
      return [];
    }
    console.log('✅ Tours loaded:', data.length);
    return data;
  } catch (err) {
    console.error('Unexpected error in getTours:', err);
    return [];
  }
}

async function getToursByDestination(destinationId) {
  try {
    const { data, error } = await supabaseClient
      .from('tours')
      .select('*')
      .eq('destination_id', destinationId)
      .order('id', { ascending: true });
    
    if (error) {
      console.error('Error fetching tours by destination:', error);
      return [];
    }
    return data;
  } catch (err) {
    console.error('Unexpected error in getToursByDestination:', err);
    return [];
  }
}

async function getTourById(tourId) {
  try {
    const { data, error } = await supabaseClient
      .from('tours')
      .select(`
        *,
        destinations(name, region)
      `)
      .eq('id', tourId)
      .single();
    
    if (error) {
      console.error('Error fetching tour:', error);
      return null;
    }
    return data;
  } catch (err) {
    console.error('Unexpected error in getTourById:', err);
    return null;
  }
}

// ============================================================
// BLOG FUNCTIONS
// ============================================================

// ============================================================
// BLOG FUNCTIONS
// ============================================================

async function getBlogPosts() {
  try {
    const { data, error } = await supabaseClient
      .from('blog_posts')
      .select('*')
      .order('published_at', { ascending: false });
    
    if (error) {
      console.error('Error fetching blog posts:', error);
      return [];
    }
    console.log('✅ Blog posts loaded:', data.length);
    return data;
  } catch (err) {
    console.error('Unexpected error in getBlogPosts:', err);
    return [];
  }
}

async function getBlogPostBySlug(slug) {
  try {
    const { data, error } = await supabaseClient
      .from('blog_posts')
      .select('*')
      .eq('slug', slug)
      .single();
    
    if (error) {
      console.error('Error fetching blog post:', error);
      return null;
    }
    return data;
  } catch (err) {
    console.error('Unexpected error in getBlogPostBySlug:', err);
    return null;
  }
}

async function getBlogPostsByCategory(category) {
  try {
    const { data, error } = await supabaseClient
      .from('blog_posts')
      .select('*')
      .eq('category', category)
      .order('published_at', { ascending: false });
    
    if (error) {
      console.error('Error fetching blog posts by category:', error);
      return [];
    }
    return data;
  } catch (err) {
    console.error('Unexpected error in getBlogPostsByCategory:', err);
    return [];
  }
}

// ============================================================
// TESTIMONIALS FUNCTIONS
// ============================================================

// ============================================================
// TESTIMONIALS FUNCTIONS
// ============================================================

async function getTestimonials() {
  try {
    const { data, error } = await supabaseClient
      .from('testimonials')
      .select('*')
      .order('created_at', { ascending: false });
    
    if (error) {
      console.error('Error fetching testimonials:', error);
      return [];
    }
    console.log('✅ Testimonials loaded:', data.length);
    return data;
  } catch (err) {
    console.error('Unexpected error in getTestimonials:', err);
    return [];
  }
}

async function getTestimonialsByTour(tourId) {
  try {
    const { data, error } = await supabaseClient
      .from('testimonials')
      .select('*')
      .eq('tour_id', tourId)
      .order('created_at', { ascending: false });
    
    if (error) {
      console.error('Error fetching testimonials:', error);
      return [];
    }
    return data;
  } catch (err) {
    console.error('Unexpected error in getTestimonialsByTour:', err);
    return [];
  }
}

// ============================================================
// CONTACT FORM FUNCTIONS
// ============================================================

async function submitContactForm(formData) {
  try {
    const { data, error } = await supabaseClient
      .from('contact_submissions')
      .insert([
        {
          name: formData.name,
          email: formData.email,
          subject: formData.subject || 'Website Inquiry',
          message: formData.message,
          phone: formData.phone || null,
          status: 'new'
        }
      ])
      .select();
    
    if (error) {
      console.error('Error submitting contact form:', error);
      return { success: false, error: error.message };
    }
    
    console.log('✅ Contact form submitted successfully');
    return { success: true, data: data };
  } catch (err) {
    console.error('Unexpected error in submitContactForm:', err);
    return { success: false, error: err.message };
  }
}

// ============================================================
// UTILITY FUNCTIONS
// ============================================================

function formatPrice(price) {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD'
  }).format(price);
}

function formatDate(dateString) {
  return new Date(dateString).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric'
  });
}

// ============================================================
// INITIALIZATION LOG
// ============================================================

console.log('='.repeat(50));
console.log('✅ SOLARIS ECHO - SUPABASE CLIENT READY');
console.log('='.repeat(50));
console.log('API URL:', SUPABASE_URL.substring(0, 20) + '...');
console.log('Status: Connected and ready for API calls');
console.log('='.repeat(50));