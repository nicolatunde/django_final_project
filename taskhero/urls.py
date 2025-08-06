from django.urls import path

from . import views
app_name = 'task_hero'

urlpatterns = [
    path('',views.landing_page,name='landing_page'),
    path('dash_board',views.dash_board,name='dash_board'),
    path('task_details/<int:id>/', views.task_details, name='task_details'),
    path('update_task/<int:id>/', views.task_update, name='update_task'),
    path('create_task/', views.create_task, name='create_task'),
    path('delete_task/<int:id>/', views.confirm_delete, name='delete'),

]