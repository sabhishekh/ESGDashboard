from django.urls import path
from .views import ReviewView, ApproveView

urlpatterns = [
    path('', ReviewView.as_view()),   # IMPORTANT
    path('approve/<int:id>/', ApproveView.as_view()),
]