from django.urls import path
from .views import upload_document, ask_question, assistant_chat, ai_tutor

urlpatterns = [
    path('upload/', upload_document),
    path('ask/', ask_question),
    path('assistant/', assistant_chat),
    path("tutor/", ai_tutor),
]