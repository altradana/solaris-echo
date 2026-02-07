// Solaris Echo - Dynamic Content Loader
// Loads data from Supabase into existing HTML structure (no structure changes)

console.log('📱 SOLARIS ECHO - DYNAMIC CONTENT LOADER STARTING...');

// ============================================================================
// DESTINATION CAROUSEL LOADER
// ============================================================================
async function loadDestinationCarousel() {
  try {
    console.log('⏳ Loading destinations carousel...');
    const destinations = await getDestinations();
    
    if (!destinations || destinations.length === 0) {
      console.warn('⚠️ No destinations found');
      return;
    }

    const $carouselContainer = $('.carousel-destination');
    if ($carouselContainer.length === 0) {
      console.warn('⚠️ Carousel container not found');
      return;
    }

    // Get existing items and update with database data
    const items = $carouselContainer.find('.item');
    
    // Update each existing item with database data
    destinations.forEach((destination, index) => {
      if (index < items.length) {
        const $item = $(items[index]);
        // Update background image
        $item.find('.project-destination .img').css('background-image', `url('${destination.image_url}')`);
        // Update title and tour count
        $item.find('.project-destination .text h3').text(destination.name);
        $item.find('.project-destination .text span').text(`${destination.tours_count} Tours`);
      } else {
        // Create new item if database has more items than template
        const newItem = `
          <div class="item">
            <div class="project-destination">
              <a href="#" class="img" style="background-image: url('${destination.image_url}');">
                <div class="text">
                  <h3>${destination.name}</h3>
                  <span>${destination.tours_count} Tours</span>
                </div>
              </a>
            </div>
          </div>
        `;
        $carouselContainer.append(newItem);
      }
    });

    console.log(`✅ Destinations carousel loaded: ${destinations.length} items`);
  } catch (error) {
    console.error('❌ Error loading destination carousel:', error);
  }
}

// ============================================================================
// TOURS GRID LOADER
// ============================================================================
async function loadToursGrid() {
  try {
    console.log('⏳ Loading tours grid...');
    const tours = await getTours();

    if (!tours || tours.length === 0) {
      console.warn('⚠️ No tours found');
      return;
    }

    // Find all tour cards in the page
    const tourCards = document.querySelectorAll('.project-wrap');
    
    if (tourCards.length === 0) {
      console.warn('⚠️ Tour cards not found');
      return;
    }

    // Update each tour card with database data
    tours.forEach((tour, index) => {
      if (index < tourCards.length) {
        const card = tourCards[index];
        
        // Update image
        const imgLink = card.querySelector('.img');
        imgLink.style.backgroundImage = `url('${tour.image_url}')`;
        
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

    console.log(`✅ Tours grid loaded: ${tours.length} items`);
  } catch (error) {
    console.error('❌ Error loading tours grid:', error);
  }
}

// ============================================================================
// TESTIMONIALS CAROUSEL LOADER
// ============================================================================
async function loadTestimonialCarousel() {
  try {
    console.log('⏳ Loading testimonials carousel...');
    const testimonials = await getTestimonials();

    if (!testimonials || testimonials.length === 0) {
      console.warn('⚠️ No testimonials found');
      return;
    }

    const $carouselContainer = $('.carousel-testimony');
    if ($carouselContainer.length === 0) {
      console.warn('⚠️ Testimonials carousel container not found');
      return;
    }

    // Get existing items and update with database data
    const items = $carouselContainer.find('.item');
    
    // Update each existing item with database data
    testimonials.forEach((testimonial, index) => {
      if (index < items.length) {
        const $item = $(items[index]);
        
        // Update star rating
        const starCount = testimonial.rating || 5;
        const starsHTML = Array(starCount)
          .fill('<span class="fa fa-star"></span>')
          .join('');
        $item.find('.star').html(starsHTML);
        
        // Update testimonial text
        $item.find('.testimony-wrap .text > p.mb-4').text(testimonial.content);
        
        // Update author image
        $item.find('.user-img').css('background-image', `url('${testimonial.author_image}')`);
        
        // Update author name and position
        $item.find('.name').text(testimonial.author_name);
        $item.find('.position').text(testimonial.author_position);
      } else {
        // Create new item if database has more items than template
        const starCount = testimonial.rating || 5;
        const stars = Array(starCount)
          .fill('<span class="fa fa-star"></span>')
          .join('');
        
        const newItem = `
          <div class="item">
            <div class="testimony-wrap py-4">
              <div class="text">
                <p class="star">${stars}</p>
                <p class="mb-4">${testimonial.content}</p>
                <div class="d-flex align-items-center">
                  <div class="user-img" style="background-image: url('${testimonial.author_image}')"></div>
                  <div class="pl-3">
                    <p class="name">${testimonial.author_name}</p>
                    <span class="position">${testimonial.author_position}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        `;
        $carouselContainer.append(newItem);
      }
    });

    console.log(`✅ Testimonials carousel loaded: ${testimonials.length} items`);
  } catch (error) {
    console.error('❌ Error loading testimonials carousel:', error);
  }
}

// ============================================================================
// BLOG SECTION LOADER
// ============================================================================
async function loadBlogSection() {
  try {
    console.log('⏳ Loading blog section...');
    const blogPosts = await getBlogPosts();

    if (!blogPosts || blogPosts.length === 0) {
      console.warn('⚠️ No blog posts found');
      return;
    }

    // Find blog entries
    const blogEntries = document.querySelectorAll('.blog-entry');
    
    if (blogEntries.length === 0) {
      console.warn('⚠️ Blog entries not found');
      return;
    }

    // Update each blog entry with database data
    blogPosts.forEach((post, index) => {
      if (index < blogEntries.length) {
        const entry = blogEntries[index];
        
        // Update featured image
        const imgLink = entry.querySelector('.block-20');
        imgLink.style.backgroundImage = `url('${post.image_url}')`;
        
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
          titleLink.href = `./pages/blog-single.html?slug=${post.slug}`;
        }
        
        // Update excerpt
        const excerpt = entry.querySelector('.text > p:nth-of-type(2)');
        if (excerpt) excerpt.textContent = post.excerpt;
        
        // Update read more link
        const readMoreLink = entry.querySelector('.btn-primary');
        if (readMoreLink) {
          readMoreLink.href = `./pages/blog-single.html?slug=${post.slug}`;
        }
      }
    });

    console.log(`✅ Blog section loaded: ${blogPosts.length} posts`);
  } catch (error) {
    console.error('❌ Error loading blog section:', error);
  }
}

// ============================================================================
// MASTER LOADER - INITIALIZE ALL DYNAMIC CONTENT
// ============================================================================
async function initializeDynamicContent() {
  console.log('🚀 SOLARIS ECHO - INITIALIZING DYNAMIC CONTENT...');
  
  // Wait for DOM to be ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', async function() {
      await loadDestinationCarousel();
      await loadToursGrid();
      await loadTestimonialCarousel();
      await loadBlogSection();
      
      console.log('✅ SOLARIS ECHO - ALL DYNAMIC CONTENT LOADED');
    });
  } else {
    // DOM is already ready
    await loadDestinationCarousel();
    await loadToursGrid();
    await loadTestimonialCarousel();
    await loadBlogSection();
    
    console.log('✅ SOLARIS ECHO - ALL DYNAMIC CONTENT LOADED');
  }
}

// ============================================================================
// AUTO-INITIALIZE WHEN SCRIPT LOADS
// ============================================================================
initializeDynamicContent();
