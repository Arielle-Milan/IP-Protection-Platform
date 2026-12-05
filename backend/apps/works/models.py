import uuid
from django.db import models
from django.conf import settings

class DigitalWork(models.Model):
    WORK_TYPES = [
        ('literary', 'Literary Work'),
        ('artistic', 'Artistic Work'),
        ('musical', 'Musical Composition'),
        ('software', 'Software/Code'),
        ('invention', 'Invention/Patent'),
    ]

    id = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)
    owner = models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.CASCADE)
    title = models.CharField(max_length=300)
    description = models.TextField(blank=True)
    work_type = models.CharField(max_length=50, choices=WORK_TYPES, default='literary')
    file = models.FileField(upload_to='works/%Y/%m/', null=True, blank=True)
    file_hash = models.CharField(max_length=64, blank=True)
    file_size = models.BigIntegerField(default=0)
    blockchain_ref = models.CharField(max_length=64, blank=True)
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ['-created_at']

    def __str__(self):
        return self.title