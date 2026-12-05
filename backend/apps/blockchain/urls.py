from django.urls import path
from .views import ChainView, VerifyView

urlpatterns = [
    path('chain/', ChainView.as_view()),
    path('verify/', VerifyView.as_view()),
]