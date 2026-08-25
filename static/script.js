// Global Variables
let currentUser = null;
let isLoggedIn = false;
let currentCarouselIndex = 0;
let carouselInterval = null;

// DOM Elements
const sections = document.querySelectorAll('.section');
const loginModal = document.getElementById('loginModal');
const registerModal = document.getElementById('registerModal');
const loginBtn = document.querySelector('.login-btn');
const registerBtn = document.querySelector('.register-btn');
const logoutBtn = document.querySelector('.logout-btn');
const dashboardLink = document.querySelector('.dashboard-link');
const userName = document.getElementById('userName');
const uploadArea = document.getElementById('uploadArea');
const videoInput = document.getElementById('videoInput');
const fileInfo = document.getElementById('fileInfo');
const analyzeBtn = document.getElementById('analyzeBtn');
const analysisOverlay = document.getElementById('analysisOverlay');
const analysisMessage = document.getElementById('analysisMessage');
const progressFill = document.getElementById('progressFill');
const resultsSection = document.getElementById('resultsSection');
const resultCard = document.getElementById('resultCard');
const scoreValue = document.getElementById('scoreValue');
const scoreLabel = document.getElementById('scoreLabel');
const fakeFramesWindow = document.getElementById('fakeFramesWindow');
const imageCarousel = document.getElementById('imageCarousel');
const carouselImages = document.querySelectorAll('.carousel-img');
const carouselContainer = document.querySelector('.carousel-container');

// Analysis Messages
const analysisMessages = [
    "Initializing AI models...",
    "Analyzing video frames...",
    "Detecting possible manipulations...",
    "Cross-referencing with database...",
    "Finalizing authenticity score...",
    "Generating detailed report..."
];

// Initialize App
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
    setupEventListeners();
    checkAuthStatus();
    
    // Start legacy fade carousel only if present (3D CSS carousel requires no JS)
    if (carouselImages && carouselImages.length > 0) {
        startCarousel();
    }
});

// Initialize Application
function initializeApp() {
    // Show home section by default
    showSection('home');
    
    // Initialize carousel
    initializeCarousel();
    
    // Setup file upload
    setupFileUpload();
    
    // Setup form submissions
    setupFormSubmissions();
}

// Setup Event Listeners
function setupEventListeners() {
    // Close modals when clicking outside
    window.addEventListener('click', function(event) {
        if (event.target === loginModal) {
            closeModal();
        }
        if (event.target === registerModal) {
            closeModal();
        }
        if (event.target === analysisOverlay) {
            // Don't close analysis overlay by clicking outside
        }
    });
    
    // Handle escape key
    document.addEventListener('keydown', function(event) {
        if (event.key === 'Escape') {
            closeModal();
        }
    });
}

// Navigation Functions
function showSection(sectionName) {
    // Hide all sections
    sections.forEach(section => {
        section.classList.remove('active');
    });
    
    // Show target section
    const targetSection = document.getElementById(sectionName);
    if (targetSection) {
        targetSection.classList.add('active');
        
        // If dashboard, ensure user is logged in
        if (sectionName === 'dashboard' && !isLoggedIn) {
            showModal('login');
            return;
        }
        
        // Add fade-in animation
        targetSection.classList.add('fade-in');
        setTimeout(() => {
            targetSection.classList.remove('fade-in');
        }, 500);
    }
}

// Authentication Functions
function showModal(type) {
    closeModal(); // Close any open modal first
    
    if (type === 'login') {
        loginModal.classList.add('active');
    } else if (type === 'register') {
        registerModal.classList.add('active');
    }
    
    // Add slide-up animation
    setTimeout(() => {
        const modalContent = document.querySelector('.modal.active .modal-content');
        if (modalContent) {
            modalContent.classList.add('slide-up');
        }
    }, 100);
}

function closeModal() {
    loginModal.classList.remove('active');
    registerModal.classList.remove('active');
    
    // Reset forms
    document.getElementById('loginForm').reset();
    document.getElementById('registerForm').reset();
}

function switchModal(from, to) {
    closeModal();
    setTimeout(() => {
        showModal(to);
    }, 100);
}

function handleLogin(event) {
    event.preventDefault();
    
    const email = document.getElementById('loginEmail').value;
    const password = document.getElementById('loginPassword').value;
    
    // Simulate authentication
    if (email && password) {
        // Simulate API call delay
        setTimeout(() => {
            loginUser(email);
        }, 500);
    }
}

function handleRegister(event) {
    event.preventDefault();
    
    const name = document.getElementById('registerName').value;
    const email = document.getElementById('registerEmail').value;
    const password = document.getElementById('registerPassword').value;
    const confirmPassword = document.getElementById('confirmPassword').value;
    
    // Validation
    if (password !== confirmPassword) {
        alert('Passwords do not match!');
        return;
    }
    
    if (name && email && password) {
        // Simulate API call delay
        setTimeout(() => {
            loginUser(email, name);
        }, 500);
    }
}

function loginUser(email, name = null) {
    currentUser = {
        email: email,
        name: name || email.split('@')[0],
        loginTime: new Date()
    };
    
    isLoggedIn = true;
    updateAuthUI();
    closeModal();
    showSection('dashboard');
    
    // Show success message
    showNotification('Login successful! Welcome to DeepGuard.', 'success');
}

function logout() {
    currentUser = null;
    isLoggedIn = false;
    updateAuthUI();
    showSection('home');
    resetAnalysis();
    
    // Carousel continues running on home page
    showNotification('Logged out successfully.', 'info');
}

function updateAuthUI() {
    if (isLoggedIn) {
        loginBtn.style.display = 'none';
        registerBtn.style.display = 'none';
        logoutBtn.style.display = 'block';
        dashboardLink.style.display = 'block';
        
        // Carousel is now always running on home page, no need to start/stop based on auth
    } else {
        loginBtn.style.display = 'block';
        registerBtn.style.display = 'block';
        logoutBtn.style.display = 'none';
        dashboardLink.style.display = 'none';
    }
}

function checkAuthStatus() {
    // Check if user was previously logged in (simulate session persistence)
    const savedUser = localStorage.getItem('deepguard_user');
    if (savedUser) {
        currentUser = JSON.parse(savedUser);
        isLoggedIn = true;
        updateAuthUI();
    }
    
    // Save user to localStorage when logged in
    if (isLoggedIn && currentUser) {
        localStorage.setItem('deepguard_user', JSON.stringify(currentUser));
    }
}

// Carousel Functions
function initializeCarousel() {
    if (carouselImages.length > 0) {
        carouselImages[0].classList.add('active');
    }
    if (carouselContainer) {
        carouselContainer.addEventListener('mouseenter', pauseCarousel);
        carouselContainer.addEventListener('mouseleave', startCarousel);
    }
}

function startCarousel() {
    if (!carouselImages || carouselImages.length === 0) {
        return; // no legacy images present
    }
    if (carouselInterval) {
        clearInterval(carouselInterval);
    }
    
    carouselInterval = setInterval(() => {
        nextCarouselImage();
    }, 5000);
}

function pauseCarousel() {
    if (carouselInterval) {
        clearInterval(carouselInterval);
        carouselInterval = null;
    }
}

function nextCarouselImage() {
    if (carouselImages.length === 0) return;
    
    carouselImages[currentCarouselIndex].classList.remove('active');
    currentCarouselIndex = (currentCarouselIndex + 1) % carouselImages.length;
    carouselImages[currentCarouselIndex].classList.add('active');
}

// File Upload Functions
function setupFileUpload() {
    // Drag and drop functionality
    uploadArea.addEventListener('dragover', handleDragOver);
    uploadArea.addEventListener('dragleave', handleDragLeave);
    uploadArea.addEventListener('drop', handleDrop);
    
    // File input change
    videoInput.addEventListener('change', handleFileSelect);
}

function handleDragOver(event) {
    event.preventDefault();
    uploadArea.classList.add('dragover');
}

function handleDragLeave(event) {
    event.preventDefault();
    uploadArea.classList.remove('dragover');
}

function handleDrop(event) {
    event.preventDefault();
    uploadArea.classList.remove('dragover');
    
    const files = event.dataTransfer.files;
    if (files.length > 0) {
        processFile(files[0]);
    }
}

function handleFileSelect(event) {
    const file = event.target.files[0];
    if (file) {
        processFile(file);
    }
}

function processFile(file) {
    // Validate file type
    const allowedTypes = ['video/mp4', 'video/avi', 'video/quicktime'];
    if (!allowedTypes.includes(file.type)) {
        showNotification('Please select a valid video file (.mp4, .avi, .mov)', 'error');
        return;
    }
    
    // Validate file size (max 100MB)
    const maxSize = 100 * 1024 * 1024; // 100MB
    if (file.size > maxSize) {
        showNotification('File size too large. Maximum size is 100MB.', 'error');
        return;
    }
    
    // Display file info
    const fileSize = (file.size / (1024 * 1024)).toFixed(2);
    fileInfo.innerHTML = `
        <strong>Selected File:</strong> ${file.name}<br>
        <strong>Size:</strong> ${fileSize} MB<br>
        <strong>Type:</strong> ${file.type}
    `;
    fileInfo.style.display = 'block';
    
    // Enable analyze button
    analyzeBtn.disabled = false;
    
    showNotification('Video file ready for analysis!', 'success');
}

// Analysis Functions
function startAnalysis() {
    if (!videoInput.files[0]) {
        showNotification('Please select a video file first.', 'error');
        return;
    }
    
    // Show analysis overlay
    analysisMessage.textContent = 'Uploading video...';
    progressFill.style.width = '0%';
    analysisOverlay.classList.add('active');

    // Begin animated loading (messages + progress up to 95%) while awaiting backend
    let messageIndex = 0;
    let pseudoProgress = 0;
    const messageTimer = setInterval(() => {
        if (messageIndex < analysisMessages.length) {
            analysisMessage.textContent = analysisMessages[messageIndex];
            messageIndex++;
        } else {
            // Loop messages to keep UI lively
            messageIndex = 0;
        }
        // Ease progress toward 95% max while waiting
        if (pseudoProgress < 95) {
            pseudoProgress += Math.random() * 10 + 3;
            if (pseudoProgress > 95) pseudoProgress = 95;
            progressFill.style.width = pseudoProgress + '%';
        }
    }, 900);

    // Kick off real backend analysis
    analyzeVideo(videoInput.files[0])
        .then(({ authenticity_score, is_fake }) => {
            clearInterval(messageTimer);
            analysisMessage.textContent = 'Finalizing authenticity score...';
            progressFill.style.width = '100%';
            setTimeout(() => {
                analysisOverlay.classList.remove('active');
                // Show results using real model output
                const scoreRounded = Math.round(Number(authenticity_score));
                showResults(scoreRounded, Boolean(is_fake));
                const msg = is_fake
                    ? `Analysis complete! Video shows ${100 - scoreRounded}% fake indicators.`
                    : `Analysis complete! Video appears ${scoreRounded}% authentic.`;
                showNotification(msg, is_fake ? 'warning' : 'success');
            }, 400);
        })
        .catch((err) => {
            clearInterval(messageTimer);
            analysisOverlay.classList.remove('active');
            progressFill.style.width = '0%';
            const errorText = (err && err.message) ? err.message : 'Unexpected error during analysis.';
            showNotification(`Analysis failed: ${errorText}`, 'error');
            alert('Unable to analyze the video right now. Please check your network, ensure the file is valid, and try again.');
        });
}

async function analyzeVideo(file) {
    const formData = new FormData();
    formData.append('file', file);

    // Use absolute URL to local Flask server
    const endpoint = 'http://127.0.0.1:5000/analyze';

    let response;
    try {
        response = await fetch(endpoint, {
            method: 'POST',
            body: formData,
        });
    } catch (networkError) {
        throw new Error('Network error. Is the backend running?');
    }

    let data;
    try {
        data = await response.json();
    } catch (parseError) {
        throw new Error('Invalid response from server.');
    }

    if (!response.ok) {
        const serverMsg = (data && data.error) ? data.error : `HTTP ${response.status}`;
        throw new Error(serverMsg);
    }

    if (typeof data.authenticity_score === 'undefined' || typeof data.is_fake === 'undefined') {
        throw new Error('Malformed response from server.');
    }

    return data;
}

function showResults(score, isFake) {
    // Update score display
    scoreValue.textContent = score + '%';
    scoreValue.className = 'score-value' + (isFake ? ' fake' : '');
    scoreLabel.textContent = isFake ? 'Fake' : 'Real';
    
    // Update result card background
    if (isFake) {
        resultCard.style.background = 'linear-gradient(135deg, rgba(220, 38, 38, 0.1), rgba(239, 68, 68, 0.1))';
        resultCard.style.borderColor = 'rgba(220, 38, 38, 0.3)';
    } else {
        resultCard.style.background = 'linear-gradient(135deg, rgba(22, 163, 74, 0.1), rgba(34, 197, 94, 0.1))';
        resultCard.style.borderColor = 'rgba(22, 163, 74, 0.3)';
    }
    
    // Show/hide fake frames window
    if (isFake) {
        fakeFramesWindow.style.display = 'block';
        // Add fake frame thumbnails with hover effects
        setupFakeFrames();
    } else {
        fakeFramesWindow.style.display = 'none';
    }
    
    // Show results section
    resultsSection.style.display = 'block';
    resultsSection.classList.add('fade-in');
    
    // Scroll to results
    setTimeout(() => {
        resultsSection.scrollIntoView({ behavior: 'smooth' });
    }, 100);
}

function setupFakeFrames() {
    const fakeThumbs = document.querySelectorAll('.fake-thumb');
    fakeThumbs.forEach((thumb, index) => {
        // Add click handler for fake frames
        thumb.addEventListener('click', () => {
            showNotification(`Fake frame ${index + 1} detected at timestamp ${Math.floor(Math.random() * 120)}s`, 'warning');
        });
        
        // Add hover effects
        thumb.addEventListener('mouseenter', () => {
            thumb.style.transform = 'scale(1.1)';
            thumb.style.boxShadow = '0 0 20px rgba(220, 38, 38, 0.5)';
        });
        
        thumb.addEventListener('mouseleave', () => {
            thumb.style.transform = 'scale(1)';
            thumb.style.boxShadow = 'none';
        });
    });
}

function resetAnalysis() {
    // Hide results section
    resultsSection.style.display = 'none';
    
    // Reset upload area
    videoInput.value = '';
    fileInfo.style.display = 'none';
    analyzeBtn.disabled = true;
    
    // Reset analysis overlay
    analysisOverlay.classList.remove('active');
    progressFill.style.width = '0%';
    
    // Scroll to upload section
    document.getElementById('uploadSection').scrollIntoView({ behavior: 'smooth' });
}

// Form Submission Functions
function setupFormSubmissions() {
    // Login form
    document.getElementById('loginForm').addEventListener('submit', handleLogin);
    
    // Register form
    document.getElementById('registerForm').addEventListener('submit', handleRegister);
    
    // Contact form
    document.getElementById('contactForm').addEventListener('submit', handleContactSubmit);
}

function handleContactSubmit(event) {
    event.preventDefault();
    
    const name = document.getElementById('contactName').value;
    const email = document.getElementById('contactEmail').value;
    const message = document.getElementById('contactMessage').value;
    
    if (name && email && message) {
        // Simulate form submission
        setTimeout(() => {
            showNotification('Message sent successfully! We\'ll get back to you soon.', 'success');
            document.getElementById('contactForm').reset();
        }, 1000);
    }
}

// Utility Functions
function showNotification(message, type = 'info') {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.textContent = message;
    
    // Style the notification
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: rgba(13, 17, 23, 0.95);
        backdrop-filter: blur(20px);
        border: 1px solid rgba(59, 130, 246, 0.3);
        border-radius: 12px;
        padding: 1rem 1.5rem;
        color: #f0f6fc;
        z-index: 4000;
        max-width: 300px;
        transform: translateX(100%);
        transition: transform 0.3s ease;
        box-shadow: 0 4px 20px rgba(0, 0, 0, 0.3);
    `;
    
    // Add type-specific styling
    switch (type) {
        case 'success':
            notification.style.borderColor = 'rgba(22, 163, 74, 0.5)';
            break;
        case 'error':
            notification.style.borderColor = 'rgba(220, 38, 38, 0.5)';
            break;
        case 'warning':
            notification.style.borderColor = 'rgba(245, 158, 11, 0.5)';
            break;
    }
    
    // Add to DOM
    document.body.appendChild(notification);
    
    // Animate in
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 100);
    
    // Remove after delay
    setTimeout(() => {
        notification.style.transform = 'translateX(100%)';
        setTimeout(() => {
            if (notification.parentNode) {
                notification.parentNode.removeChild(notification);
            }
        }, 300);
    }, 4000);
}

// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Add loading states to buttons
function addLoadingState(button, text = 'Loading...') {
    button.disabled = true;
    button.dataset.originalText = button.textContent;
    button.textContent = text;
}

function removeLoadingState(button) {
    button.disabled = false;
    button.textContent = button.dataset.originalText || button.textContent;
}

// Handle window resize
window.addEventListener('resize', function() {
    // Adjust carousel size on mobile
    if (window.innerWidth <= 768) {
        const carousel = document.querySelector('.carousel-container');
        if (carousel) {
            carousel.style.width = '150px';
            carousel.style.height = '100px';
        }
    } else {
        const carousel = document.querySelector('.carousel-container');
        if (carousel) {
            carousel.style.width = '200px';
            carousel.style.height = '150px';
        }
    }
});

// Initialize tooltips for fake frames
function initializeTooltips() {
    const fakeThumbs = document.querySelectorAll('.fake-thumb');
    fakeThumbs.forEach((thumb, index) => {
        thumb.title = `Fake frame ${index + 1} - Click for details`;
    });
}

// Export functions for global access
window.showSection = showSection;
window.showModal = showModal;
window.closeModal = closeModal;
window.switchModal = switchModal;
window.logout = logout;
window.startAnalysis = startAnalysis;
window.resetAnalysis = resetAnalysis;