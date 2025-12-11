from django.urls import path
from . import views

app_name = 'translate'

urlpatterns = [
    # Add your URL patterns here
    path('', views.translate_text, name='translate'),
    path('languages/', views.supported_languages, name='languages'),
]

