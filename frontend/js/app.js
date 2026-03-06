// AI Hospital Assistant Frontend JavaScript

// DOM Elements
const patientQuery = document.getElementById('patientQuery');
const generateBtn = document.getElementById('generateBtn');
const loadingState = document.getElementById('loadingState');
const urgencyWarning = document.getElementById('urgencyWarning');
const responseOutput = document.getElementById('responseOutput');
const categoryDisplay = document.getElementById('categoryDisplay');
const urgencyDisplay = document.getElementById('urgencyDisplay');
const suggestedReplyText = document.getElementById('suggestedReplyText');
const editableSection = document.getElementById('editableSection');
const editableReply = document.getElementById('editableReply');
const copyBtn = document.getElementById('copyBtn');
const resetBtn = document.getElementById('resetBtn');
const errorMessage = document.getElementById('errorMessage');

// API Configuration
const API_URL = 'http://localhost:8001/suggest-response';

// Main function to generate AI response
async function generateResponse() {
    const queryText = patientQuery.value.trim();
    
    // Validation
    if (!queryText) {
        showError('Please enter a patient query before generating a response.');
        return;
    }
    
    // Show loading state
    showLoading(true);
    hideError();
    hideResults();
    
    try {
        const response = await fetch(API_URL, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                query: queryText
            })
        });
        
        if (!response.ok) {
            const errorData = await response.json();
            throw new Error(errorData.detail || `HTTP error! status: ${response.status}`);
        }
        
        const data = await response.json();
        
        // Display the results
        displayResults(data);
        
    } catch (error) {
        console.error('Error generating response:', error);
        showError(`Failed to generate AI response: ${error.message}. Please check if the backend server is running on ${API_URL}`);
    } finally {
        showLoading(false);
    }
}

// Display AI response results
function displayResults(data) {
    // Set category and urgency displays
    categoryDisplay.textContent = data.category.replace('_', ' ');
    categoryDisplay.className = `value category-${data.category}`;
    
    urgencyDisplay.textContent = data.urgency;
    urgencyDisplay.className = `value urgency-${data.urgency}`;
    
    // Set suggested reply
    suggestedReplyText.textContent = data.suggested_reply;
    
    // Set editable reply with the suggested text
    editableReply.value = data.suggested_reply;
    
    // Show urgency warning if high priority
    if (data.urgency === 'high') {
        urgencyWarning.classList.remove('hidden');
    } else {
        urgencyWarning.classList.add('hidden');
    }
    
    // Show results sections
    responseOutput.classList.remove('hidden');
    editableSection.classList.remove('hidden');
    
    // Scroll to results
    responseOutput.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

// Show/hide loading state
function showLoading(show) {
    if (show) {
        loadingState.classList.remove('hidden');
        generateBtn.disabled = true;
        generateBtn.textContent = 'Generating...';
        generateBtn.style.opacity = '0.6';
    } else {
        loadingState.classList.add('hidden');
        generateBtn.disabled = false;
        generateBtn.textContent = 'Generate AI Response';
        generateBtn.style.opacity = '1';
    }
}

// Hide all result sections
function hideResults() {
    responseOutput.classList.add('hidden');
    editableSection.classList.add('hidden');
    urgencyWarning.classList.add('hidden');
}

// Show error message
function showError(message) {
    errorMessage.textContent = message;
    errorMessage.classList.remove('hidden');
    errorMessage.scrollIntoView({ behavior: 'smooth', block: 'center' });
}

// Hide error message
function hideError() {
    errorMessage.classList.add('hidden');
}

// Copy response to clipboard
async function copyResponse() {
    const textToCopy = editableReply.value;
    
    if (!textToCopy) {
        showError('No response to copy.');
        return;
    }
    
    try {
        await navigator.clipboard.writeText(textToCopy);
        
        // Visual feedback
        const originalText = copyBtn.textContent;
        copyBtn.textContent = '✓ Copied!';
        copyBtn.style.background = 'linear-gradient(135deg, #27ae60, #229954)';
        
        setTimeout(() => {
            copyBtn.textContent = originalText;
            copyBtn.style.background = '';
        }, 2000);
        
    } catch (error) {
        console.error('Failed to copy text:', error);
        showError('Failed to copy response to clipboard.');
    }
}

// Reset form for new query
function resetForm() {
    patientQuery.value = '';
    editableReply.value = '';
    hideResults();
    hideError();
    patientQuery.focus();
    
    // Scroll to top
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Keyboard shortcuts
document.addEventListener('keydown', function(event) {
    // Ctrl+Enter or Cmd+Enter to generate response
    if ((event.ctrlKey || event.metaKey) && event.key === 'Enter') {
        const activeElement = document.activeElement;
        if (activeElement === patientQuery) {
            event.preventDefault();
            generateResponse();
        }
    }
    
    // Escape to reset form
    if (event.key === 'Escape') {
        resetForm();
    }
});

// Auto-resize textareas
function autoResizeTextarea(textarea) {
    textarea.style.height = 'auto';
    textarea.style.height = textarea.scrollHeight + 'px';
}

// Add auto-resize to textareas
[patientQuery, editableReply].forEach(textarea => {
    textarea.addEventListener('input', () => autoResizeTextarea(textarea));
    textarea.addEventListener('focus', () => autoResizeTextarea(textarea));
});

// Initialize on page load
document.addEventListener('DOMContentLoaded', function() {
    // Focus on the query input
    patientQuery.focus();
    
    // Add some sample queries for demonstration (optional)
    const sampleQueries = [
        "I have a severe headache and fever, should I come to the emergency room?",
        "I need to reschedule my appointment for next week.",
        "I received a bill that I don't understand, can you explain it?",
        "What are the visiting hours for the maternity ward?",
        "I'm experiencing chest pain and shortness of breath."
    ];
    
    // You can uncomment the following line to add a sample button for demo purposes
    // addSampleButton(sampleQueries);
});

// Optional: Add sample query button for demo purposes
function addSampleButton(samples) {
    const querySection = document.querySelector('.query-section');
    const sampleContainer = document.createElement('div');
    sampleContainer.style.marginTop = '10px';
    
    const sampleBtn = document.createElement('button');
    sampleBtn.textContent = 'Load Sample Query';
    sampleBtn.style.cssText = `
        background: linear-gradient(135deg, #95a5a6, #7f8c8d);
        padding: 8px 16px;
        font-size: 0.9rem;
        margin-top: 10px;
    `;
    
    sampleBtn.addEventListener('click', () => {
        const randomSample = samples[Math.floor(Math.random() * samples.length)];
        patientQuery.value = randomSample;
        autoResizeTextarea(patientQuery);
    });
    
    sampleContainer.appendChild(sampleBtn);
    querySection.appendChild(sampleContainer);
}

// Add smooth scroll behavior
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({ behavior: 'smooth' });
        }
    });
});

// Add visual feedback for form interactions
patientQuery.addEventListener('focus', function() {
    this.parentElement.style.transform = 'scale(1.02)';
    this.parentElement.style.transition = 'transform 0.2s ease';
});

patientQuery.addEventListener('blur', function() {
    this.parentElement.style.transform = 'scale(1)';
});

editableReply.addEventListener('focus', function() {
    this.parentElement.style.transform = 'scale(1.02)';
    this.parentElement.style.transition = 'transform 0.2s ease';
});

editableReply.addEventListener('blur', function() {
    this.parentElement.style.transform = 'scale(1)';
});
