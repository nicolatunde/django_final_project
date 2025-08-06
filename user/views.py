from django.shortcuts import render,redirect
# from django.contrib.auth.models\
from.forms import UpdatedUserCreationForm
from django.contrib.auth.views import LoginView
from django.contrib import messages
# Create your views here.

def register(request):
    form = UpdatedUserCreationForm()
    if request.method=='POST':
        form = UpdatedUserCreationForm(request.POST)
        if form.is_valid():
              form.save()
              messages.success(request,"created",extra_tags='account created successfully')
              return redirect('users:login')  
    return render(request,'authentication/register.html',{'form':form})


class UpdatedLoginView(LoginView):
    template_name="authentication/login.html"

    def form_valid(self, form):
        messages.success(self.request, 'success',extra_tags="Login successfull.")
        return super().form_valid(form)
    


