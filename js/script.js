// Student Registration System JavaScript

// Array to store student records
let students = [];
let editingIndex = -1;

// DOM Elements
const form = document.getElementById('registrationForm');
const fullNameInput = document.getElementById('fullName');
const emailInput = document.getElementById('email');
const phoneInput = document.getElementById('phone');
const courseInput = document.getElementById('course');
const submitBtn = document.getElementById('submitBtn');
const updateBtn = document.getElementById('updateBtn');
const cancelBtn = document.getElementById('cancelBtn');
const studentTableBody = document.getElementById('studentTableBody');
const noRecords = document.getElementById('noRecords');
const alertContainer = document.getElementById('alertContainer');

// Form validation functions
function validateFullName(name) {
    if (!name || name.trim() === '') {
        return 'Full name is required';
    }
    if (name.length < 3) {
        return 'Full name must be at least 3 characters';
    }
    if (!/^[a-zA-Z\s]+$/.test(name)) {
        return 'Full name should only contain letters and spaces';
    }
    return '';
}

function validateEmail(email) {
    if (!email || email.trim() === '') {
        return 'Email is required';
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        return 'Please enter a valid email address';
    }
    return '';
}

function validatePhone(phone) {
    if (!phone || phone.trim() === '') {
        return 'Phone number is required';
    }
    const phoneRegex = /^[0-9]{10,15}$/;
    if (!phoneRegex.test(phone.replace(/[-\s]/g, ''))) {
        return 'Please enter a valid phone number (10-15 digits)';
    }
    return '';
}

function validateCourse(course) {
    if (!course || course.trim() === '') {
        return 'Course name is required';
    }
    if (course.length < 2) {
        return 'Course name must be at least 2 characters';
    }
    return '';
}

// Display error message
function showError(inputElement, errorElementId, errorMessage) {
    const errorElement = document.getElementById(errorElementId);
    inputElement.classList.add('is-invalid');
    errorElement.textContent = errorMessage;
    errorElement.classList.add('show');
}

// Clear error message
function clearError(inputElement, errorElementId) {
    const errorElement = document.getElementById(errorElementId);
    inputElement.classList.remove('is-invalid');
    errorElement.textContent = '';
    errorElement.classList.remove('show');
}

// Show alert notification
function showAlert(message, type = 'success') {
    const alert = document.createElement('div');
    alert.className = `alert alert-custom alert-${type}`;
    
    let icon = '';
    switch(type) {
        case 'success':
            icon = 'bi-check-circle-fill';
            break;
        case 'warning':
            icon = 'bi-exclamation-triangle-fill';
            break;
        case 'danger':
            icon = 'bi-x-circle-fill';
            break;
    }
    
    alert.innerHTML = `
        <i class="bi ${icon} alert-icon"></i>
        <span>${message}</span>
        <button type="button" class="btn-close ms-auto" onclick="this.parentElement.remove()"></button>
    `;
    
    alertContainer.appendChild(alert);
    
    // Auto-remove after 4 seconds
    setTimeout(() => {
        alert.style.animation = 'fadeOut 0.3s ease forwards';
        setTimeout(() => {
            if (alert.parentElement) {
                alert.remove();
            }
        }, 300);
    }, 4000);
}

// Validate all form fields
function validateForm() {
    let isValid = true;
    
    // Validate Full Name
    const fullNameError = validateFullName(fullNameInput.value);
    if (fullNameError) {
        showError(fullNameInput, 'fullNameError', fullNameError);
        isValid = false;
    } else {
        clearError(fullNameInput, 'fullNameError');
    }
    
    // Validate Email
    const emailError = validateEmail(emailInput.value);
    if (emailError) {
        showError(emailInput, 'emailError', emailError);
        isValid = false;
    } else {
        clearError(emailInput, 'emailError');
    }
    
    // Validate Phone
    const phoneError = validatePhone(phoneInput.value);
    if (phoneError) {
        showError(phoneInput, 'phoneError', phoneError);
        isValid = false;
    } else {
        clearError(phoneInput, 'phoneError');
    }
    
    // Validate Course
    const courseError = validateCourse(courseInput.value);
    if (courseError) {
        showError(courseInput, 'courseError', courseError);
        isValid = false;
    } else {
        clearError(courseInput, 'courseError');
    }
    
    return isValid;
}

// Real-time validation
fullNameInput.addEventListener('input', function() {
    const error = validateFullName(this.value);
    if (error) {
        showError(this, 'fullNameError', error);
    } else {
        clearError(this, 'fullNameError');
    }
});

emailInput.addEventListener('input', function() {
    const error = validateEmail(this.value);
    if (error) {
        showError(this, 'emailError', error);
    } else {
        clearError(this, 'emailError');
    }
});

phoneInput.addEventListener('input', function() {
    const error = validatePhone(this.value);
    if (error) {
        showError(this, 'phoneError', error);
    } else {
        clearError(this, 'phoneError');
    }
});

courseInput.addEventListener('input', function() {
    const error = validateCourse(this.value);
    if (error) {
        showError(this, 'courseError', error);
    } else {
        clearError(this, 'courseError');
    }
});

// Add student to table
function addStudent() {
    const student = {
        fullName: fullNameInput.value.trim(),
        email: emailInput.value.trim(),
        phone: phoneInput.value.trim(),
        course: courseInput.value.trim()
    };
    
    students.push(student);
    renderTable();
    clearForm();
    showAlert('Student registered successfully!', 'success');
}

// Update existing student
function updateStudent() {
    if (editingIndex >= 0) {
        students[editingIndex] = {
            fullName: fullNameInput.value.trim(),
            email: emailInput.value.trim(),
            phone: phoneInput.value.trim(),
            course: courseInput.value.trim()
        };
        
        renderTable();
        clearForm();
        resetFormState();
        showAlert('Student updated successfully!', 'warning');
    }
}

// Render table with student data
function renderTable() {
    studentTableBody.innerHTML = '';
    
    if (students.length === 0) {
        noRecords.style.display = 'flex';
        return;
    }
    
    noRecords.style.display = 'none';
    
    students.forEach((student, index) => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${student.fullName}</td>
            <td>${student.email}</td>
            <td>${student.phone}</td>
            <td>${student.course}</td>
            <td>
                <div class="action-buttons">
                    <button class="btn btn-edit" onclick="editStudent(${index})">
                        <i class="bi bi-pencil-square me-1"></i>Edit
                    </button>
                    <button class="btn btn-delete" onclick="deleteStudent(${index})">
                        <i class="bi bi-trash me-1"></i>Delete
                    </button>
                </div>
            </td>
        `;
        studentTableBody.appendChild(row);
    });
}

// Delete student
function deleteStudent(index) {
    if (confirm('Are you sure you want to delete this student record?')) {
        students.splice(index, 1);
        renderTable();
        showAlert('Student deleted successfully!', 'danger');
        
        // If we were editing this student, reset the form
        if (editingIndex === index) {
            clearForm();
            resetFormState();
        } else if (editingIndex > index) {
            editingIndex--;
        }
    }
}

// Edit student
function editStudent(index) {
    const student = students[index];
    
    fullNameInput.value = student.fullName;
    emailInput.value = student.email;
    phoneInput.value = student.phone;
    courseInput.value = student.course;
    
    editingIndex = index;
    
    // Change button visibility
    submitBtn.classList.add('d-none');
    updateBtn.classList.remove('d-none');
    cancelBtn.classList.remove('d-none');
    
    // Clear any validation errors
    clearError(fullNameInput, 'fullNameError');
    clearError(emailInput, 'emailError');
    clearError(phoneInput, 'phoneError');
    clearError(courseInput, 'courseError');
}

// Reset form state
function resetFormState() {
    editingIndex = -1;
    submitBtn.classList.remove('d-none');
    updateBtn.classList.add('d-none');
    cancelBtn.classList.add('d-none');
}

// Clear form fields
function clearForm() {
    fullNameInput.value = '';
    emailInput.value = '';
    phoneInput.value = '';
    courseInput.value = '';
    
    // Clear validation errors
    clearError(fullNameInput, 'fullNameError');
    clearError(emailInput, 'emailError');
    clearError(phoneInput, 'phoneError');
    clearError(courseInput, 'courseError');
}

// Form submission
form.addEventListener('submit', function(e) {
    e.preventDefault();
    
    if (validateForm()) {
        addStudent();
    }
});

// Update button click
updateBtn.addEventListener('click', function() {
    if (validateForm()) {
        updateStudent();
    }
});

// Cancel button click
cancelBtn.addEventListener('click', function() {
    clearForm();
    resetFormState();
});

// Initialize
renderTable();