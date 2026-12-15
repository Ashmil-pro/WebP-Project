// WebP Converter Suite JavaScript

// Tool navigation
function openTool(toolName) {
    const toolUrl = `tools/${toolName}.html`;
    window.location.href = toolUrl;
}

// Load WebP library - using a lightweight approach
function loadWebPLibrary(callback) {
    if (window.WebP && window.WebP.isSupported()) {
        callback();
        return;
    }

    // Load WebP library dynamically
    const script = document.createElement('script');
    script.src = 'https://cdnjs.cloudflare.com/ajax/libs/webp-converter/1.0.0/webp.min.js';
    script.onload = callback;
    document.head.appendChild(script);
}

// Image conversion utilities
const ImageConverter = {
    // Read file as data URL
    readFileAsDataURL(file) {
        return new Promise((resolve, reject) => {
            const reader = new FileReader();
            reader.onload = (e) => resolve(e.target.result);
            reader.onerror = reject;
            reader.readAsDataURL(file);
        });
    },

    // Convert image quality slider value to compression quality
    getQuality(value) {
        // Scale 1-100 to 1-100
        return Math.round((value - 1) * 99 / 99 + 1);
    },

    // Get file extension
    getFileExtension(filename) {
        return filename.split('.').pop().toLowerCase();
    },

    // Check if file is an image
    isImage(file) {
        return ['image/jpeg', 'image/jpg', 'image/png', 'image/webp'].includes(file.type);
    }
};

// File validation
function validateImageFile(file) {
    const errors = [];

    if (!ImageConverter.isImage(file)) {
        errors.push('Please upload a valid image file (JPG, PNG, or WebP)');
    }

    if (file.size > 10 * 1024 * 1024) { // 10MB limit
        errors.push('File size must be less than 10MB');
    }

    return errors;
}

// Format file size for display
function formatFileSize(bytes) {
    if (bytes === 0) return '0 Bytes';

    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));

    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
}

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    console.log('WebP Converter Suite loaded');
});