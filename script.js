document.addEventListener('DOMContentLoaded', () => {
    // Initialize Lucide Icons
    if (typeof lucide !== 'undefined') {
        lucide.createIcons();
    }

    // --- Header Scrolled Effect ---
    const header = document.getElementById('header');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    // --- Mobile Menu Toggle ---
    const menuToggle = document.getElementById('menu-toggle');
    const navMenu = document.getElementById('nav-menu');
    
    if (menuToggle && navMenu) {
        menuToggle.addEventListener('click', () => {
            navMenu.classList.toggle('active');
            
            // Toggle menu icon
            const icon = menuToggle.querySelector('i');
            if (icon) {
                const currentName = icon.getAttribute('data-lucide');
                const newName = currentName === 'menu' ? 'x' : 'menu';
                icon.setAttribute('data-lucide', newName);
                lucide.createIcons();
            }
        });

        // Close menu on link click
        const navLinks = navMenu.querySelectorAll('a');
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                navMenu.classList.remove('active');
                const icon = menuToggle.querySelector('i');
                if (icon) {
                    icon.setAttribute('data-lucide', 'menu');
                    lucide.createIcons();
                }
            });
        });
    }

    // --- Typewriter Effect ---
    const typewriterElement = document.getElementById('typewriter');
    const roles = [
        'BCA Graduate',
        'AI/ML Enthusiast',
        'Web Developer',
        'Software Developer'
    ];
    let roleIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let typingSpeed = 100;

    function type() {
        const currentRole = roles[roleIndex];
        
        if (isDeleting) {
            typewriterElement.textContent = currentRole.substring(0, charIndex - 1);
            charIndex--;
            typingSpeed = 50; // Delete faster
        } else {
            typewriterElement.textContent = currentRole.substring(0, charIndex + 1);
            charIndex++;
            typingSpeed = 100;
        }

        if (!isDeleting && charIndex === currentRole.length) {
            // Pause at the end of the word
            typingSpeed = 1500;
            isDeleting = true;
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            roleIndex = (roleIndex + 1) % roles.length;
            typingSpeed = 500; // Pause before typing next word
        }

        setTimeout(type, typingSpeed);
    }

    if (typewriterElement) {
        type();
    }

    // --- Active Nav Link on Scroll ---
    const sections = document.querySelectorAll('section');
    const navLinksList = document.querySelectorAll('.nav-links a:not(.nav-btn)');

    window.addEventListener('scroll', () => {
        let currentSectionId = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (window.scrollY >= (sectionTop - 200)) {
                currentSectionId = section.getAttribute('id');
            }
        });

        navLinksList.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${currentSectionId}`) {
                link.classList.add('active');
            }
        });
    });

    // --- Scroll Reveal Animations ---
    const revealElements = document.querySelectorAll('.reveal');
    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.15,
        rootMargin: '0px 0px -50px 0px'
    });

    revealElements.forEach(el => revealObserver.observe(el));

    // --- Projects Modal Data ---
    const projectsData = {
        'image-classifier': {
            title: 'AI Image Classifier',
            icon: 'image',
            tech: ['Python', 'TensorFlow', 'Keras', 'Streamlit', 'OpenCV'],
            details: [
                'Developed a web-based image classification application utilizing the MobileNetV2 pre-trained model.',
                'Engineered image preprocessing pipelines and model inference for real-time prediction decoding.',
                'Configured OpenCV capture utilities for real-time web predictions.',
                'Utilized Streamlit to design an intuitive drag-and-drop user interface displaying the top-5 predicted image classes with confidence metrics.'
            ]
        },
        'ollama-chatbot': {
            title: 'Ollama Chatbot',
            icon: 'message-square',
            tech: ['Python', 'NLP', 'Transformers', 'Flask', 'Streamlit'],
            details: [
                'Architected a context-aware AI chatbot designed for customer support and learning assistance.',
                'Implemented real-time user interaction capabilities using transformer models.',
                'Integrated local Large Language Models (LLMs) via Ollama API to run locally and save execution resources.',
                'Implemented query histories to preserve chatbot context throughout user sessions.'
            ]
        },
        'resume-critiquer': {
            title: 'Resume Critiquer',
            icon: 'file-text',
            tech: ['Python', 'NLP', 'Streamlit'],
            details: [
                'Created an AI-powered tool to evaluate resume formatting, content quality, and keyword relevance.',
                'Applied NLP techniques to optimize resumes for ATS compatibility and overall readability.',
                'Incorporated parsing functions to extract work experience and education blocks dynamically.',
                'Designed clean visual feedback boards in Streamlit with actionable formatting tips.'
            ]
        },
        'jungle-adventure': {
            title: 'Jungle Adventure',
            icon: 'gamepad-2',
            tech: ['Python', 'Pygame', 'Pickle'],
            details: [
                'Designed a 2D platformer game featuring multiple levels and obstacle handling.',
                'Developed collision detection scripts, level mapping mechanisms, and smooth user input processing.',
                'Utilized Python\'s Pickle module for saving game state data and custom level progress.',
                'Engineered physics calculations for gravity, jumping, running acceleration, and custom collision boundaries.'
            ]
        },
        'typeid': {
            title: 'TYPEID',
            icon: 'shield-check',
            tech: ['Python', 'Flask', 'SQL', 'HTML/CSS'],
            details: [
                'Built a secure verification system to authenticate and validate identity-related data efficiently.',
                'Designed automated verification pipelines to significantly reduce manual verification errors.',
                'Created a fast, reliable solution for identity and database validation using structured validation queries.',
                'Implemented responsive client interfaces alongside server verification models.'
            ]
        }
    };

    // --- Modal Logic ---
    const modalOverlay = document.getElementById('project-modal');
    const modalCloseBtn = document.getElementById('modal-close-btn');
    const modalIcon = document.getElementById('modal-icon');
    const modalTitle = document.getElementById('modal-title');
    const modalTech = document.getElementById('modal-tech');
    const modalDescList = document.getElementById('modal-desc-list');
    const openModalButtons = document.querySelectorAll('.open-modal');

    function openModal(projectId) {
        const data = projectsData[projectId];
        if (!data) return;

        // Set Title
        modalTitle.textContent = data.title;

        // Set Icon
        modalIcon.setAttribute('data-lucide', data.icon);

        // Set Tech Tags
        modalTech.innerHTML = '';
        data.tech.forEach(t => {
            const tag = document.createElement('span');
            tag.className = 'tech-tag';
            tag.textContent = t;
            modalTech.appendChild(tag);
        });

        // Set Key Features list
        modalDescList.innerHTML = '';
        data.details.forEach(detail => {
            const li = document.createElement('li');
            li.textContent = detail;
            modalDescList.appendChild(li);
        });

        // Recreate icons in the modal
        lucide.createIcons();

        // Open Overlay
        modalOverlay.classList.add('active');
        document.body.style.overflow = 'hidden'; // Disable scroll
    }

    function closeModal() {
        modalOverlay.classList.remove('active');
        document.body.style.overflow = ''; // Enable scroll
    }

    openModalButtons.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            const id = btn.getAttribute('data-project-id');
            openModal(id);
        });
    });

    if (modalCloseBtn) {
        modalCloseBtn.addEventListener('click', closeModal);
    }

    if (modalOverlay) {
        modalOverlay.addEventListener('click', (e) => {
            if (e.target === modalOverlay) {
                closeModal();
            }
        });
    }

    // Escape key to close modal
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && modalOverlay && modalOverlay.classList.contains('active')) {
            closeModal();
        }
    });

    // --- Contact Form Submission ---
    const contactForm = document.getElementById('contact-form');
    const toastContainer = document.getElementById('toast-container');

    // ⚠️ IMPORTANT: Replace the URL below with your own Formspree endpoint.
    // Steps:
    //   1. Go to https://formspree.io and sign up for free.
    //   2. Create a new form and set the email to asnaabdulkareem12@gmail.com.
    //   3. Copy the endpoint URL (e.g. https://formspree.io/f/xpwzabcd) and paste it below.
    const FORMSPREE_ENDPOINT = 'https://formspree.io/f/mzdlkwjz';

    function showToast(message, type = 'success') {
        const toast = document.createElement('div');
        toast.className = 'toast';
        
        const icon = document.createElement('i');
        icon.setAttribute('data-lucide', type === 'success' ? 'check-circle' : 'alert-circle');
        
        const span = document.createElement('span');
        span.textContent = message;

        toast.appendChild(icon);
        toast.appendChild(span);
        toastContainer.appendChild(toast);
        
        // Render icon
        lucide.createIcons();

        // Animate in
        setTimeout(() => {
            toast.classList.add('active');
        }, 10);

        // Animate out and remove
        setTimeout(() => {
            toast.classList.remove('active');
            setTimeout(() => {
                toast.remove();
            }, 300);
        }, 4000);
    }

    if (contactForm) {
        contactForm.addEventListener('submit', async (e) => {
            e.preventDefault();

            const name = document.getElementById('form-name').value.trim();
            const email = document.getElementById('form-email').value.trim();
            const message = document.getElementById('form-msg').value.trim();

            if (!name || !email || !message) {
                showToast('Please fill out all required fields.', 'error');
                return;
            }

            // Show loading state on button
            const submitBtn = contactForm.querySelector('.form-submit-btn');
            const originalHTML = submitBtn.innerHTML;
            submitBtn.disabled = true;
            submitBtn.innerHTML = '<span>Sending...</span><i data-lucide="loader-2"></i>';
            lucide.createIcons();

            try {
                const response = await fetch(FORMSPREE_ENDPOINT, {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json'
                    },
                    body: JSON.stringify({ name, email, message })
                });

                if (response.ok) {
                    showToast(`Thank you, ${name}! Your message has been sent.`);
                    contactForm.reset();
                } else {
                    const data = await response.json();
                    const errMsg = data.errors
                        ? data.errors.map(err => err.message).join(', ')
                        : 'Something went wrong. Please try again.';
                    showToast(errMsg, 'error');
                }
            } catch (error) {
                showToast('Network error. Please check your connection and try again.', 'error');
            } finally {
                // Restore button
                submitBtn.disabled = false;
                submitBtn.innerHTML = originalHTML;
                lucide.createIcons();
            }
        });
    }
});
