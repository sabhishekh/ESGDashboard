from django.db import models   # ✅ REQUIRED

class AuditLog(models.Model):
    record = models.ForeignKey('emissions.NormalizedRecord', on_delete=models.CASCADE)
    action = models.CharField(max_length=50)
    user = models.CharField(max_length=100)