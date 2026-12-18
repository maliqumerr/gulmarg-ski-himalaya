document.addEventListener('DOMContentLoaded', () => {
    
    document.querySelectorAll('.current-year').forEach(el => {
        el.textContent = new Date().getFullYear();
    });


    const header = document.querySelector('header');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('sticky');
        } else {
            header.classList.remove('sticky');
        }
    });

    
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');
    if (hamburger) {
        hamburger.addEventListener('click', () => {
            navLinks.classList.toggle('active');
        });
    }

    
    const reveals = document.querySelectorAll('.reveal');
    const revealOptions = {
        threshold: 0.1,
        rootMargin: "0px 0px -50px 0px"
    };

    const revealOnScroll = new IntersectionObserver(function(entries, observer) {
        entries.forEach(entry => {
            if (!entry.isIntersecting) {
                return;
            } else {
                entry.target.classList.add('active');
                observer.unobserve(entry.target);
            }
        });
    }, revealOptions);

    reveals.forEach(reveal => {
        revealOnScroll.observe(reveal);
    });

   
    const backToTopBtn = document.querySelector('.back-to-top');
    if (backToTopBtn) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 300) {
                backToTopBtn.classList.add('show');
            } else {
                backToTopBtn.classList.remove('show');
            }
        });

        backToTopBtn.addEventListener('click', () => {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }

    
    const slides = document.querySelectorAll('.slide');
    if (slides.length > 0) {
        let currentSlide = 0;
        const nextSlide = () => {
            slides[currentSlide].classList.remove('active');
            currentSlide = (currentSlide + 1) % slides.length;
            slides[currentSlide].classList.add('active');
        };
        setInterval(nextSlide, 3000);
    }
    
    const testimonialSlider = document.querySelector('.testimonial-slider');
    if (testimonialSlider) {
        const autoSlideTestimonials = () => {
            const firstCard = testimonialSlider.querySelector('.testimonial-card');
            if (!firstCard) return;
            const cardWidth = firstCard.offsetWidth + 20; // includes gap approx
            
           
            if (testimonialSlider.scrollLeft + testimonialSlider.clientWidth >= testimonialSlider.scrollWidth - 10) {
                testimonialSlider.scrollTo({ left: 0, behavior: 'smooth' });
            } else {
                testimonialSlider.scrollBy({ left: cardWidth, behavior: 'smooth' });
            }
        };
       
        setInterval(autoSlideTestimonials, 2000);
    }

    
    const web3forms = document.querySelectorAll('form[action="https://api.web3forms.com/submit"]');
    const pageTitleEl = document.querySelector('.page-title h1');
    const packageName = pageTitleEl ? pageTitleEl.innerText : document.title;
    
    web3forms.forEach(form => {
        
        const packageInput = document.createElement('input');
        packageInput.type = 'hidden';
        packageInput.name = 'Package_Inquired';
        packageInput.value = packageName;
        form.appendChild(packageInput);
        
        
        const subjectInput = form.querySelector('input[name="subject"]');
        if (subjectInput) {
            subjectInput.value = `New Inquiry for: ${packageName}`;
        }

        
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            const submitBtn = form.querySelector('button[type="submit"]');
            const originalBtnText = submitBtn.innerText;
            submitBtn.innerText = 'Sending...';
            submitBtn.disabled = true;

            const formData = new FormData(form);
            const object = Object.fromEntries(formData);
            const json = JSON.stringify(object);

            fetch('https://api.web3forms.com/submit', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Accept': 'application/json'
                },
                body: json
            })
            .then(async (response) => {
                let json = await response.json();
                if (response.status == 200) {
                    form.reset();
                    submitBtn.innerText = 'Sent Successfully!';
                    submitBtn.style.backgroundColor = '#27ae60';
                    setTimeout(() => {
                        submitBtn.innerText = originalBtnText;
                        submitBtn.disabled = false;
                        submitBtn.style.backgroundColor = '';
                    }, 4000);
                } else {
                    console.log(response);
                    submitBtn.innerText = 'Something went wrong';
                    submitBtn.style.backgroundColor = '#e74c3c';
                    setTimeout(() => {
                        submitBtn.innerText = originalBtnText;
                        submitBtn.disabled = false;
                        submitBtn.style.backgroundColor = '';
                    }, 4000);
                }
            })
            .catch(error => {
                console.log(error);
                submitBtn.innerText = 'Error Sending';
                submitBtn.disabled = false;
            });
        });
    });
});


window.addEventListener('pageshow', function(event) {
    if (event.persisted) {
        document.querySelectorAll('form').forEach(form => form.reset());
    }
});
