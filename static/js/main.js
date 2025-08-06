// Main JavaScript functionality for TaskHero

// DOM Elements
const navToggle = document.getElementById('nav-toggle');
const navMenu = document.getElementById('nav-menu');

// Mobile Navigation Toggle

console.log("Main")

   



if (navToggle && navMenu) {
    navToggle.addEventListener('click', function() {
        navMenu.classList.toggle('active');
        navToggle.classList.toggle('active');
    });

    // Close mobile menu when clicking on a link
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('active');
            navToggle.classList.remove('active');
        });
    });

    // Close mobile menu when clicking outside
    document.addEventListener('click', function(event) {
        const isClickInsideNav = navMenu.contains(event.target) || navToggle.contains(event.target);
        if (!isClickInsideNav && navMenu.classList.contains('active')) {
            navMenu.classList.remove('active');
            navToggle.classList.remove('active');
        }
    });
}

// Task Card Interactions
document.addEventListener('DOMContentLoaded', function() {
    // Task card click handling
    const taskCards = document.querySelectorAll('.task-card');
    taskCards.forEach(card => {
        card.addEventListener('click', function(e) {
            // Don't navigate if clicking on action buttons
            if (e.target.closest('.task-actions')) {
                e.stopPropagation();
                return;
            }
            
            const taskId = this.dataset.taskId;
            if (taskId) {
                // Navigate to task detail page
                window.location.href = `/tasks/${taskId}/`;
            }
        });
    });

    // Edit button functionality
    const editButtons = document.querySelectorAll('.edit-btn');
    editButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            e.stopPropagation();
            const taskCard = this.closest('.task-card');
            const taskId = taskCard.dataset.taskId;
            
            if (taskId) {
                // Navigate to edit page or open modal
                window.location.href = `/tasks/${taskId}/edit/`;
            }
        });
    });

    // Delete button functionality
    const deleteButtons = document.querySelectorAll('.delete-btn');
    deleteButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            e.stopPropagation();
            const taskCard = this.closest('.task-card');
            const taskTitle = taskCard.querySelector('.task-title').textContent;
            
            if (confirm(`Are you sure you want to delete "${taskTitle}"?`)) {
                const taskId = taskCard.dataset.taskId;
                // Here you would make an API call to delete the task
                console.log(`Deleting task with ID: ${taskId}`);
                
                // Animate card removal
                taskCard.style.opacity = '0';
                taskCard.style.transform = 'scale(0.8)';
                setTimeout(() => {
                    taskCard.remove();
                    updateTaskCounts();
                }, 200);
            }
        });
    });

    // Add new task button
    const addTaskBtn = document.getElementById('add-task-btn');
    if (addTaskBtn) {
        addTaskBtn.addEventListener('click', function() {
            // Navigate to add task page or open modal
            window.location.href = '/tasks/add/';
        });
    }

    // Update task counts
    function updateTaskCounts() {
        const todoCount = document.querySelectorAll('#todo-column .task-card').length;
        const progressCount = document.querySelectorAll('#progress-column .task-card').length;
        const completedCount = document.querySelectorAll('#completed-column .task-card').length;
        
        const todoCountElement = document.getElementById('todo-count');
        const progressCountElement = document.getElementById('progress-count');
        const completedCountElement = document.getElementById('completed-count');
        
        if (todoCountElement) todoCountElement.textContent = todoCount;
        if (progressCountElement) progressCountElement.textContent = progressCount;
        if (completedCountElement) completedCountElement.textContent = completedCount;

        // Show empty state if no tasks
        const totalTasks = todoCount + progressCount + completedCount;
        const emptyState = document.getElementById('empty-state');
        const kanbanBoard = document.querySelector('.kanban-board');
        
        if (emptyState && kanbanBoard) {
            if (totalTasks === 0) {
                kanbanBoard.style.display = 'none';
                emptyState.style.display = 'flex';
            } else {
                kanbanBoard.style.display = 'grid';
                emptyState.style.display = 'none';
            }
        }
    }

    // Initial count update
    updateTaskCounts();

    // Quick action buttons on task detail page
    const quickActionButtons = document.querySelectorAll('.quick-actions .btn');
    quickActionButtons.forEach(button => {
        button.addEventListener('click', function() {
            const buttonText = this.textContent.trim();
            
            if (buttonText.includes('Move to In Progress')) {
                console.log('Moving task to In Progress');
                // API call to update task status
            } else if (buttonText.includes('Mark as Completed')) {
                console.log('Marking task as completed');
                // API call to update task status
            } else if (buttonText.includes('Duplicate Task')) {
                console.log('Duplicating task');
                // API call to duplicate task
            }
        });
    });

    // Form validation for auth forms
    const authForms = document.querySelectorAll('.auth-form');
    authForms.forEach(form => {
        form.addEventListener('submit', function(e) {
            const passwords = form.querySelectorAll('input[type="password"]');
            
            if (passwords.length === 2) {
                // Check password confirmation
                const password = passwords[0].value;
                const confirmPassword = passwords[1].value;
                
                if (password !== confirmPassword) {
                    e.preventDefault();
                    alert('Passwords do not match!');
                    return false;
                }
            }
            
            // Basic email validation
            const emailInput = form.querySelector('input[type="email"]');
            if (emailInput) {
                const email = emailInput.value;
                const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                
                if (!emailRegex.test(email)) {
                    e.preventDefault();
                    alert('Please enter a valid email address!');
                    return false;
                }
            }
        });
    });
});

// Utility Functions
function formatDate(dateString) {
    const date = new Date(dateString);
    const options = { 
        year: 'numeric', 
        month: 'short', 
        day: 'numeric' 
    };
    return date.toLocaleDateString('en-US', options);
}

function isOverdue(dueDateString) {
    const dueDate = new Date(dueDateString);
    const today = new Date();
    today.setHours(23, 59, 59, 999); // End of today
    return dueDate < today;
}

function getDaysUntilDue(dueDateString) {
    const dueDate = new Date(dueDateString);
    const today = new Date();
    const timeDiff = dueDate.getTime() - today.getTime();
    return Math.ceil(timeDiff / (1000 * 3600 * 24));
}

// Toast notification system
function showToast(message, type = 'info') {
    const toast = document.createElement('div');
    toast.className = `toast toast-${type}`;
    toast.textContent = message;
    
    // Style the toast
    Object.assign(toast.style, {
        position: 'fixed',
        top: '20px',
        right: '20px',
        padding: '12px 24px',
        borderRadius: '8px',
        color: 'white',
        fontWeight: '500',
        zIndex: '9999',
        opacity: '0',
        transform: 'translateY(-20px)',
        transition: 'all 0.3s ease'
    });
    
    // Set background color based on type
    const colors = {
        info: '#3b82f6',
        success: '#10b981',
        warning: '#f59e0b',
        error: '#ef4444'
    };
    toast.style.backgroundColor = colors[type] || colors.info;
    
    document.body.appendChild(toast);
    
    // Animate in
    setTimeout(() => {
        toast.style.opacity = '1';
        toast.style.transform = 'translateY(0)';
    }, 100);
    
    // Remove after 3 seconds
    setTimeout(() => {
        toast.style.opacity = '0';
        toast.style.transform = 'translateY(-20px)';
        setTimeout(() => {
            document.body.removeChild(toast);
        }, 300);
    }, 3000);
}

// Keyboard shortcuts
document.addEventListener('keydown', function(e) {
    // Ctrl/Cmd + N: Add new task (on dashboard)
    if ((e.ctrlKey || e.metaKey) && e.key === 'n') {
        const addTaskBtn = document.getElementById('add-task-btn');
        if (addTaskBtn) {
            e.preventDefault();
            addTaskBtn.click();
        }
    }
    
    // Escape: Close mobile menu
    if (e.key === 'Escape') {
        if (navMenu && navMenu.classList.contains('active')) {
            navMenu.classList.remove('active');
            navToggle.classList.remove('active');
        }
    }
});

// Smooth scrolling for anchor links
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

// Focus management for accessibility
document.addEventListener('keydown', function(e) {
    if (e.key === 'Tab') {
        // Add visible focus indicators for keyboard navigation
        document.body.classList.add('keyboard-nav');
    }
});

document.addEventListener('mousedown', function() {
    // Remove visible focus indicators for mouse navigation
    document.body.classList.remove('keyboard-nav');
});

// Add keyboard navigation styles
const style = document.createElement('style');
style.textContent = `
    .keyboard-nav *:focus {
        outline: 2px solid #667eea !important;
        outline-offset: 2px !important;
    }
    
    .keyboard-nav .task-card:focus {
        border-color: #667eea !important;
        box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.1) !important;
    }
`;
document.head.appendChild(style);
