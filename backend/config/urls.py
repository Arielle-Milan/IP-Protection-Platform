from django.contrib import admin
from django.urls import path, include

urlpatterns = [
    path('admin/', admin.site.urls),
    path('api/auth/', include('apps.accounts.urls')),
    path('api/works/', include('apps.works.urls')),
    path('api/alerts/', include('apps.alerts.urls')),
    path('api/blockchain/', include('apps.blockchain.urls')),
]