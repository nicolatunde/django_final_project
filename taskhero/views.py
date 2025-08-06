from django.shortcuts import render,get_object_or_404,redirect
from .models import Task
from .forms import TaskUpdateForm
from django.contrib.auth.decorators import login_required
from django.http import Http404
from django.contrib import messages


def landing_page(request):
    return render(request,'taskhero/landing.html')




@login_required
def dash_board(request):

    tasks = Task.objects.filter(user=request.user)

    context = {
        'all_task': len(tasks),
        'todo_tasks': tasks.filter(status=Task.StatusChoice.TODO),
        'inprogress_tasks': tasks.filter(status=Task.StatusChoice.INPROGRESS),
        'completed_tasks': tasks.filter(status=Task.StatusChoice.COMPLETED),
        'count_to_do': len(tasks.filter(status=Task.StatusChoice.TODO)),
        'count_progress': len(tasks.filter(status=Task.StatusChoice.INPROGRESS)),
        'count_completed': len(tasks.filter(status=Task.StatusChoice.COMPLETED)),
    }

    return render(request, 'taskhero/dashboard.html', context,)


@login_required
def task_details(request,id):
    task = get_object_or_404(Task, id=id)
    if task.user == request.user:
        return render(request,'taskhero/task_details.html',{'task': task})
    raise Http404("Task not found")

@login_required
def task_update(request,id):
    task = get_object_or_404(Task,id=id)
    if task.user == request.user:
        form = TaskUpdateForm(instance=task)
        if request.method=='POST':
            form = TaskUpdateForm(request.POST,request.FILES,instance=task)
            if form.is_valid():
                form.save()
                return redirect('task_hero:task_details',id=id)
        return render(request,'taskhero/update_task.html',{'task':task,'form':form})
    raise Http404("Task not found")




@login_required
def create_task(request):
    form=TaskUpdateForm()
    if request.method=='POST':
        form = TaskUpdateForm(request.POST,request.FILES)
        if form.is_valid():
            task = form.save(commit=False)
            task.user = request.user        
            task.save()      
            return redirect('task_hero:dash_board')
    return render(request,'taskhero/create_task.html',{'form':form})
    

@login_required      
def confirm_delete(request,id):
    task = get_object_or_404(Task,id=id)
    if task.user == request.user:
        if request.method=='POST':
            task.delete()
            return redirect('task_hero:dash_board')
        return render(request,'taskhero/confirm_delete.html',{'task':task})
    raise Http404("Task not found")
    

   