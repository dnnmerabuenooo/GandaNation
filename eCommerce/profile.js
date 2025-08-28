// Profile page JavaScript for review functionality

// Global variables
let currentRating = 0;
let currentProductId = null;
let defaultProfilePic = 'images/angel.png';

// DOM elements
const modal = document.getElementById('reviewModal');
const closeBtn = document.querySelector('.close');
const stars = document.querySelectorAll('.stars i');
const ratingText = document.getElementById('ratingText');
const reviewForm = document.getElementById('reviewForm');
const photoUpload = document.getElementById('photoUpload');
const profilePic = document.getElementById('profilePic');

// Profile Photo Management
function initializeProfilePhoto() {
    // Load saved profile photo from localStorage
    const savedPhoto = localStorage.getItem('userProfilePhoto');
    if (savedPhoto) {
        profilePic.src = savedPhoto;
    }
    
    // Check if user has a custom photo to enable/disable remove button
    updateRemoveButtonState();
}

function updateRemoveButtonState() {
    const removeBtn = document.querySelector('.btn-remove-photo');
    const hasCustomPhoto = profilePic.src !== defaultProfilePic && !profilePic.src.includes('angel.png');
    removeBtn.disabled = !hasCustomPhoto;
}

// Photo upload functionality
photoUpload.addEventListener('change', function(e) {
    const file = e.target.files[0];
    if (file) {
        // Validate file type
        if (!file.type.startsWith('image/')) {
            alert('Please select an image file.');
            return;
        }
        
        // Validate file size (max 5MB)
        if (file.size > 5 * 1024 * 1024) {
            alert('Image size should be less than 5MB.');
            return;
        }
        
        const reader = new FileReader();
        reader.onload = function(e) {
            profilePic.src = e.target.result;
            localStorage.setItem('userProfilePhoto', e.target.result);
            updateRemoveButtonState();
            
            // Show success message
            showNotification('Profile photo updated successfully!', 'success');
        };
        reader.readAsDataURL(file);
    }
});

// Remove profile photo
function removeProfilePhoto() {
    if (confirm('Are you sure you want to remove your profile photo?')) {
        profilePic.src = defaultProfilePic;
        localStorage.removeItem('userProfilePhoto');
        updateRemoveButtonState();
        
        // Show success message
        showNotification('Profile photo removed successfully!', 'success');
    }
}

// Notification system
function showNotification(message, type = 'info') {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <div class="notification-content">
            <i class="fas ${type === 'success' ? 'fa-check-circle' : 'fa-info-circle'}"></i>
            <span>${message}</span>
        </div>
    `;
    
    // Add to page
    document.body.appendChild(notification);
    
    // Show notification
    setTimeout(() => {
        notification.classList.add('show');
    }, 100);
    
    // Remove notification after 3 seconds
    setTimeout(() => {
        notification.classList.remove('show');
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 3000);
}

// Modal functionality
function openReviewModal(productId, productName, productImage) {
    currentProductId = productId;
    document.getElementById('modalProductName').textContent = productName;
    document.getElementById('modalProductImage').src = productImage;
    modal.style.display = 'block';
    
    // Reset form
    resetReviewForm();
}

function closeReviewModal() {
    modal.style.display = 'none';
    resetReviewForm();
}

function resetReviewForm() {
    currentRating = 0;
    reviewForm.reset();
    updateStars(0);
    ratingText.textContent = 'Select a rating';
}

// Star rating functionality
stars.forEach((star, index) => {
    star.addEventListener('click', () => {
        const rating = index + 1;
        currentRating = rating;
        updateStars(rating);
        updateRatingText(rating);
    });
    
    star.addEventListener('mouseenter', () => {
        const rating = index + 1;
        updateStars(rating);
    });
    
    star.addEventListener('mouseleave', () => {
        updateStars(currentRating);
    });
});

function updateStars(rating) {
    stars.forEach((star, index) => {
        if (index < rating) {
            star.classList.remove('far');
            star.classList.add('fas');
            star.classList.add('active');
        } else {
            star.classList.remove('fas');
            star.classList.remove('active');
            star.classList.add('far');
        }
    });
}

function updateRatingText(rating) {
    const ratingDescriptions = {
        1: 'Poor',
        2: 'Fair',
        3: 'Good',
        4: 'Very Good',
        5: 'Excellent'
    };
    ratingText.textContent = ratingDescriptions[rating] || 'Select a rating';
}

// Close modal when clicking outside
window.addEventListener('click', (event) => {
    if (event.target === modal) {
        closeReviewModal();
    }
});

// Close modal with X button
closeBtn.addEventListener('click', closeReviewModal);

// Form submission
reviewForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    if (currentRating === 0) {
        alert('Please select a rating');
        return;
    }
    
    const reviewData = {
        productId: currentProductId,
        rating: currentRating,
        title: document.getElementById('reviewTitle').value,
        text: document.getElementById('reviewText').value,
        date: new Date().toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'short',
            day: 'numeric'
        })
    };
    
    // Save review to localStorage
    saveReview(reviewData);
    
    // Show success message
    showNotification('Review submitted successfully!', 'success');
    
    // Close modal and refresh page to show new review
    closeReviewModal();
    location.reload();
});

// Save review to localStorage
function saveReview(reviewData) {
    let reviews = JSON.parse(localStorage.getItem('userReviews') || '[]');
    reviews.push(reviewData);
    localStorage.setItem('userReviews', JSON.stringify(reviews));
}

// Load and display user reviews
function loadUserReviews() {
    const reviews = JSON.parse(localStorage.getItem('userReviews') || '[]');
    const reviewsList = document.querySelector('.reviews-list');
    
    if (reviews.length === 0) {
        reviewsList.innerHTML = '<p style="text-align: center; color: var(--muted);">No reviews yet. Write your first review!</p>';
        return;
    }
    
    // For demo purposes, we'll show the existing reviews in HTML
    // In a real application, you would dynamically generate this from the reviews array
}

// Edit review functionality
function editReview(reviewId) {
    // This would open the modal with pre-filled data
    alert('Edit functionality would be implemented here');
}

// Delete review functionality
function deleteReview(reviewId) {
    if (confirm('Are you sure you want to delete this review?')) {
        // Remove from localStorage
        let reviews = JSON.parse(localStorage.getItem('userReviews') || '[]');
        reviews = reviews.filter(review => review.id !== reviewId);
        localStorage.setItem('userReviews', JSON.stringify(reviews));
        
        // Refresh page to update display
        location.reload();
    }
}

// Update review count in stats
function updateReviewCount() {
    const reviews = JSON.parse(localStorage.getItem('userReviews') || '[]');
    const reviewCountElement = document.querySelector('.stats-list li:last-child strong');
    if (reviewCountElement) {
        reviewCountElement.textContent = reviews.length + 2; // +2 for demo reviews
    }
}

// Initialize page
document.addEventListener('DOMContentLoaded', () => {
    initializeProfilePhoto();
    loadUserReviews();
    updateReviewCount();
});

// User dropdown functionality
const userDropdown = document.querySelector('.user-dropdown');
const userIcon = document.getElementById('userIcon');

if (userIcon) {
    userIcon.addEventListener('click', (e) => {
        e.preventDefault();
        userDropdown.classList.toggle('active');
    });
}

document.addEventListener('click', (e) => {
    if (userDropdown && !userDropdown.contains(e.target)) {
        userDropdown.classList.remove('active');
    }
});
