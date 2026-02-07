// Solaris Echo - Pages Dynamic Content Loader
// Loads dynamic content for sub-pages (destination, blog, blog-single, contact, hotel, about)

console.log('📱 SOLARIS ECHO - PAGES DYNAMIC LOADER STARTING...');

// ============================================================================
// DESTINATION PAGE LOADER
// ============================================================================
async function loadDestinationPage() {
  try {
    console.log('⏳ Loading destination page content...');
    const tours = await getTours();

    if (!tours || tours.length === 0) {
      console.warn('⚠️ No tours found');
      return;
    }

    // Find all tour cards on destination page
    const tourCards = document.querySelectorAll('.project-wrap');
    
    if (tourCards.length === 0) {
      console.warn('⚠️ Tour cards not found on destination page');
      return;
    }

    // Update each tour card with database data
    tours.forEach((tour, index) => {
      if (index < tourCards.length) {
        const card = tourCards[index];
        
        // Update image
        const imgLink = card.querySelector('.img');
        imgLink.style.backgroundImage = `url('../${tour.image_url}')`;
        
        // Update price
        const priceSpan = card.querySelector('.price');
        if (priceSpan) {
          priceSpan.textContent = `$${tour.price}/person`;
        }
        
        // Update duration
        const daysSpan = card.querySelector('.days');
        if (daysSpan) {
          daysSpan.textContent = `${tour.duration} Days Tour`;
        }
        
        // Update title
        const titleLink = card.querySelector('.text h3 a');
        if (titleLink) {
          titleLink.textContent = tour.title;
        }
        
        // Update location - preserve the icon
        const locationP = card.querySelector('.location');
        if (locationP) {
          locationP.innerHTML = `<span class="fa fa-map-marker"></span> ${tour.destination_name || 'Bali'}`;
        }
      }
    });

    console.log(`✅ Destination page loaded: ${tours.length} tours`);
  } catch (error) {
    console.error('❌ Error loading destination page:', error);
  }
}

// ============================================================================
// BLOG LIST PAGE LOADER
// ============================================================================
async function loadBlogPage() {
  try {
    console.log('⏳ Loading blog page content...');
    const blogPosts = await getBlogPosts();

    if (!blogPosts || blogPosts.length === 0) {
      console.warn('⚠️ No blog posts found');
      return;
    }

    // Find blog entries
    const blogEntries = document.querySelectorAll('.blog-entry');
    
    if (blogEntries.length === 0) {
      console.warn('⚠️ Blog entries not found on blog page');
      return;
    }

    // Update each blog entry with database data
    blogPosts.forEach((post, index) => {
      if (index < blogEntries.length) {
        const entry = blogEntries[index];
        
        // Update featured image - adjust path for sub-pages
        const imgLink = entry.querySelector('.block-20');
        imgLink.style.backgroundImage = `url('../${post.image_url}')`;
        
        // Update date
        const pubDate = new Date(post.published_at);
        const day = pubDate.getDate().toString().padStart(2, '0');
        const month = pubDate.toLocaleString('default', { month: 'long' });
        const year = pubDate.getFullYear();
        
        const daySpan = entry.querySelector('.day');
        if (daySpan) daySpan.textContent = day;
        
        const monthSpan = entry.querySelector('.mos');
        if (monthSpan) monthSpan.textContent = month;
        
        const yearSpan = entry.querySelector('.yr');
        if (yearSpan) yearSpan.textContent = year;
        
        // Update title
        const titleLink = entry.querySelector('.heading a');
        if (titleLink) {
          titleLink.textContent = post.title;
          titleLink.href = `blog-single.html?slug=${post.slug}`;
        }
        
        // Update excerpt
        const excerpt = entry.querySelector('.text > p:nth-of-type(2)');
        if (excerpt) excerpt.textContent = post.excerpt;
        
        // Update read more link
        const readMoreLink = entry.querySelector('.btn-primary');
        if (readMoreLink) {
          readMoreLink.href = `blog-single.html?slug=${post.slug}`;
        }
      }
    });

    console.log(`✅ Blog page loaded: ${blogPosts.length} posts`);
  } catch (error) {
    console.error('❌ Error loading blog page:', error);
  }
}

// ============================================================================
// BLOG SINGLE PAGE LOADER
// ============================================================================
async function loadBlogSinglePage() {
  try {
    console.log('⏳ Loading blog single page content...');
    
    // Get slug from URL
    const params = new URLSearchParams(window.location.search);
    const slug = params.get('slug');
    
    if (!slug) {
      console.warn('⚠️ No slug provided');
      return;
    }

    const post = await getBlogPostBySlug(slug);
    
    if (!post) {
      console.warn('⚠️ Blog post not found');
      return;
    }

    // Update featured image
    const featuredImg = document.querySelector('.img-hero');
    if (featuredImg) {
      featuredImg.style.backgroundImage = `url('../${post.image_url}')`;
    }

    // Update title
    const titleH1 = document.querySelector('h1.blog-title');
    if (titleH1) {
      titleH1.textContent = post.title;
    }

    // Update date
    const pubDate = new Date(post.published_at);
    const day = pubDate.getDate().toString().padStart(2, '0');
    const month = pubDate.toLocaleString('default', { month: 'long' });
    const year = pubDate.getFullYear();
    
    const dateElement = document.querySelector('.blog-date');
    if (dateElement) {
      dateElement.innerHTML = `<span>${day}</span> ${month} ${year}`;
    }

    // Update content
    const contentDiv = document.querySelector('.blog-content');
    if (contentDiv) {
      contentDiv.innerHTML = post.content;
    }

    // Update author info if present
    const authorName = document.querySelector('.author-name');
    if (authorName) {
      authorName.textContent = post.author;
    }

    const authorImage = document.querySelector('.author-image');
    if (authorImage) {
      authorImage.style.backgroundImage = `url('../${post.author_image}')`;
    }

    console.log(`✅ Blog single page loaded: ${post.title}`);
  } catch (error) {
    console.error('❌ Error loading blog single page:', error);
  }
}

// ============================================================================
// CONTACT PAGE FORM HANDLER
// ============================================================================
async function setupContactForm() {
  try {
    console.log('⏳ Setting up contact form handler...');
    
    const contactForm = document.querySelector('#contact-form');
    if (!contactForm) {
      console.warn('⚠️ Contact form not found');
      return;
    }

    contactForm.addEventListener('submit', async function(e) {
      e.preventDefault();

      // Get form elements
      const submitButton = this.querySelector('input[type="submit"]');
      const feedbackDiv = this.querySelector('.form-feedback');
      const originalButtonText = submitButton.value;

      try {
        // Validate form
        if (!this.checkValidity()) {
          showFormFeedback(feedbackDiv, 'Please fill in all required fields', 'error');
          return;
        }

        // Disable submit button during submission
        submitButton.disabled = true;
        submitButton.value = 'Sending...';

        // Collect form data
        const formData = {
          name: this.querySelector('input[name="name"]').value.trim(),
          email: this.querySelector('input[name="email"]').value.trim(),
          subject: this.querySelector('input[name="subject"]').value.trim(),
          message: this.querySelector('textarea[name="message"]').value.trim()
        };

        // Validate data
        if (!formData.name || !formData.email || !formData.subject || !formData.message) {
          showFormFeedback(feedbackDiv, 'All fields are required', 'error');
          submitButton.disabled = false;
          submitButton.value = originalButtonText;
          return;
        }

        // Submit to Supabase
        console.log('📤 Submitting contact form:', formData);
        const result = await submitContactForm(formData);
        
        if (result.success) {
          console.log('✅ Contact form submitted successfully');
          showFormFeedback(feedbackDiv, '✅ Thank you! Your message has been sent successfully. We\'ll get back to you soon.', 'success');
          this.reset();
          
          // Re-enable button
          setTimeout(() => {
            submitButton.disabled = false;
            submitButton.value = originalButtonText;
          }, 3000);
        } else {
          console.error('❌ Error submitting contact form:', result.error);
          showFormFeedback(feedbackDiv, `❌ Error: ${result.error}. Please try again.`, 'error');
          submitButton.disabled = false;
          submitButton.value = originalButtonText;
        }
      } catch (error) {
        console.error('❌ Unexpected error in form submission:', error);
        showFormFeedback(feedbackDiv, `❌ Unexpected error: ${error.message}. Please try again.`, 'error');
        submitButton.disabled = false;
        submitButton.value = originalButtonText;
      }
    });

    console.log('✅ Contact form handler ready');
  } catch (error) {
    console.error('❌ Error setting up contact form:', error);
  }
}

// Helper function to display form feedback
function showFormFeedback(feedbackDiv, message, type) {
  if (!feedbackDiv) return;
  
  feedbackDiv.textContent = message;
  feedbackDiv.style.display = 'block';
  
  if (type === 'success') {
    feedbackDiv.style.backgroundColor = '#d4edda';
    feedbackDiv.style.color = '#155724';
    feedbackDiv.style.border = '1px solid #c3e6cb';
  } else if (type === 'error') {
    feedbackDiv.style.backgroundColor = '#f8d7da';
    feedbackDiv.style.color = '#721c24';
    feedbackDiv.style.border = '1px solid #f5c6cb';
  }

  // Auto-hide success messages after 5 seconds
  if (type === 'success') {
    setTimeout(() => {
      feedbackDiv.style.display = 'none';
    }, 5000);
  }
}

// ============================================================================
// PAGE ROUTER - DETECT AND LOAD APPROPRIATE CONTENT
// ============================================================================
async function initializePageContent() {
  console.log('🚀 SOLARIS ECHO - INITIALIZING PAGE CONTENT...');
  
  // Wait for DOM to be ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', async function() {
      detectAndLoadPageContent();
    });
  } else {
    detectAndLoadPageContent();
  }
}

function detectAndLoadPageContent() {
  const currentPage = window.location.pathname;
  
  if (currentPage.includes('destination.html')) {
    console.log('📄 Detected: Destination Page');
    loadDestinationPage();
  } else if (currentPage.includes('blog-single.html')) {
    console.log('📄 Detected: Blog Single Page');
    loadBlogSinglePage();
  } else if (currentPage.includes('blog.html')) {
    console.log('📄 Detected: Blog List Page');
    loadBlogPage();
  } else if (currentPage.includes('contact.html')) {
    console.log('📄 Detected: Contact Page');
    setupContactForm();
  }
  
  console.log('✅ PAGE CONTENT INITIALIZED');
}

// ============================================================================
// AUTO-INITIALIZE WHEN SCRIPT LOADS
// ============================================================================
initializePageContent();
