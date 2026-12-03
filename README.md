TaskHero

TaskHero is a Django task-management application that I built as my first complete Django project.

The project was created to develop my understanding of core Django concepts including models, authentication, forms, views, templates, URL routing and CRUD operations while building a practical multi-user application.

Each authenticated user can create and manage their own tasks, assign priorities and statuses, set due dates, and monitor progress from a personalised dashboard.

Features

- User authentication
- User-specific task management
- Create, view, update and delete tasks
- Task priority levels:
  - Low
  - Medium
  - High
- Task status tracking:
  - To Do
  - In Progress
  - Completed
- Due-date tracking
- Human-readable deadline information
- Personal task dashboard
- Task counts by status
- User-level access control
- Responsive Django template-based interface

Tech Stack

- Python
- Django
- Django ORM
- HTML
- CSS
- JavaScript
- Django Templates
- Font Awesome

Application Structure

The core application is centred around a "Task" model.

Each task contains:

- Title
- Description
- Creation date
- Due date
- Priority
- Status
- Associated user

Tasks are linked to Django users through a foreign-key relationship.

user = models.ForeignKey(user, on_delete=models.CASCADE)

This ensures that each task belongs to a specific authenticated user.

Task Status and Priority

Django "TextChoices" are used to constrain task status and priority values.

class PriorityChoice(models.TextChoices):
    MEDIUM = "MID", "Medium"
    LOW = "LOW", "Low"
    HIGH = "HIGH", "High"

class StatusChoice(models.TextChoices):
    TODO = "TD", "To do"
    COMPLETED = "COMP", "Completed"
    INPROGRESS = "PROG", "In progress"

This keeps the available values consistent throughout the application.

Authentication and User Isolation

Task-management views require authentication using Django's "login_required" decorator.

The application also checks task ownership before allowing a user to view, edit or delete a task.

For example:

@login_required
def task_details(request, id):
    task = get_object_or_404(Task, id=id)

    if task.user == request.user:
        return render(
            request,
            "taskhero/task_details.html",
            {"task": task}
        )

    raise Http404("Task not found")

This prevents one authenticated user from accessing another user's tasks through the application interface.

Dashboard

Each user receives a personalised dashboard containing only their own tasks.

Tasks are separated into:

- To Do
- In Progress
- Completed

The dashboard also displays counts for each category.

tasks = Task.objects.filter(user=request.user)

This was one of the first parts of the project where I worked with Django QuerySets to filter application data based on the authenticated user.

Creating Tasks

Users can create tasks using a Django form.

The authenticated user is assigned automatically rather than being selected from the form.

if form.is_valid():
    task = form.save(commit=False)
    task.user = request.user
    task.save()

This keeps task ownership controlled by the application.

Deadline Logic

TaskHero also calculates how much time remains before a task is due.

The application can display messages such as:

- "5 days left to complete task"
- "1 day left to complete task"
- "Task is due today"
- "1 day behind schedule"
- "4 days behind schedule"

The calculation is performed using the task's due date and the current date.

def expire_date(self):
    now = date.today()
    number_of_days = (self.due_date - now).days

    if now > self.due_date:
        if number_of_days == -1:
            result = "1 day behind schedule"
        else:
            result = f"{abs(number_of_days)} days behind schedule"

    elif now <= self.due_date:
        if number_of_days == 1:
            result = "1 day left to complete task"
        elif number_of_days == 0:
            result = "Task is due today"
        else:
            result = f"{number_of_days} days left to complete task"

    return result

CRUD Operations

The project implements the main CRUD operations expected in a task-management application:

Create

Authenticated users can create new tasks.

Read

Users can view their dashboard and individual task details.

Update

Existing tasks can be edited through a Django form.

Delete

Tasks can be deleted after a confirmation step.

All task-management operations are restricted to authenticated users.

Running the Project Locally

Clone the repository:

git clone https://github.com/nicolatunde/django_final_project.git
cd django_final_project

Create a virtual environment:

python -m venv .venv

Activate it on Windows:

.venv\Scripts\activate

Or on macOS/Linux:

source .venv/bin/activate

Install Django and the project's dependencies.

If a "requirements.txt" file is available:

pip install -r requirements.txt

Apply database migrations:

python manage.py migrate

Start the development server:

python manage.py runserver

Then open:

http://127.0.0.1:8000/

What I Learned

TaskHero was my first complete Django project and gave me practical experience with:

- Django's request-response cycle
- Designing Django models
- Using the Django ORM
- Working with QuerySets
- Django forms
- Function-based views
- Authentication
- User-specific data
- Access control
- Template inheritance
- Static files
- URL routing
- CRUD application design
- Translating application requirements into backend logic

The project gave me the Django fundamentals that I later applied when working on larger applications involving Django REST Framework, PostgreSQL, APIs and separate frontend applications.

What I Would Improve Now

Since building TaskHero, my approach to application development has developed considerably.

If I rebuilt the project today, I would:

- Simplify user ownership checks by filtering objects directly against the authenticated user
- Add automated tests for task creation, editing, deletion and user isolation
- Separate deadline calculations into clearer reusable properties
- Improve database query efficiency on the dashboard
- Add stronger form validation
- Improve error handling
- Add pagination and filtering for larger task lists
- Improve the frontend JavaScript and accessibility
- Introduce a more structured deployment configuration
- Add continuous integration to run tests automatically

For example, instead of retrieving a task and checking ownership separately:

task = get_object_or_404(Task, id=id)

if task.user == request.user:
    ...

I would now use:

task = get_object_or_404(
    Task,
    id=id,
    user=request.user
)

This is simpler and makes the access-control rule explicit in the query itself.

Project Progression

TaskHero represents the beginning of my Django development experience.

I later applied these foundations to more complex projects involving:

- Django REST Framework
- PostgreSQL
- REST APIs
- React and TypeScript
- Automated testing
- Data pipelines
- Cloud deployment
- Multi-component application architecture

That progression can be seen in my other repositories.

Author

Tunde Emmanuel Dada

GitHub: https://github.com/nicolatunde
