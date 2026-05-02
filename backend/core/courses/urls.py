from django.urls import path
from .views import get_courses, get_course_detail, get_user_courses, get_course_lessons

urlpatterns = [
    path('', get_courses),
    path('<int:id>/', get_course_detail),
    path('my-courses/', get_user_courses),
    path('<int:course_id>/lessons/', get_course_lessons),
]