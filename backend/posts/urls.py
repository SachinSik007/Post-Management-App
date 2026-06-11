from django.urls import path
from .views import post_list, delete_post

urlpatterns = [
    path('posts/', post_list),
    path('posts/<int:post_id>/', delete_post),
]