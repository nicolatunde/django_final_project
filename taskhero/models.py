from django.db import models 
from django.contrib.auth import get_user_model
from datetime import datetime,date
user = get_user_model()
# Create your models here.
class Task(models.Model):
    class PriorityChoice(models.TextChoices):
        MEDIUM = "MID", "Medium"
        LOW = "LOW", "Low"
        HIGH = "HIGH", "High"

    class StatusChoice(models.TextChoices):
        TODO = "TD", "To do"
        COMPLETED = "COMP", "Completed"
        INPROGRESS = "PROG", "In progress"

    title = models.CharField(max_length=255)
    description = models.TextField()
    created_on = models.DateField(auto_now_add=True)
    status = models.CharField(max_length=5, choices=StatusChoice.choices,default=StatusChoice.TODO)
    priority = models.CharField(max_length=4, choices=PriorityChoice.choices,default=PriorityChoice.MEDIUM) 
    due_date = models.DateField()
    user = models.ForeignKey(user, on_delete=models.CASCADE)



    def __str__(self):
        return f"{self.title} created on {self.created_on}"
    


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
   
