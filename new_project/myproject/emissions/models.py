from django.db import models

class NormalizedRecord(models.Model):
    activity_type = models.CharField(max_length=100)
    normalized_value = models.FloatField()
    status = models.CharField(max_length=20, default="PENDING")

    def __str__(self):
        return self.activity_type