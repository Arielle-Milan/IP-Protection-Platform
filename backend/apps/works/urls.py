from django.urls import path
from .views import WorkUploadView, DashboardView, SearchView

urlpatterns = [
    path('upload/', WorkUploadView.as_view()),
    path('dashboard/', DashboardView.as_view()),
    path('search/', SearchView.as_view()),
]