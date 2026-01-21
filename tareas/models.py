from django.db import models

# Create your models here.
class Tarea (models.Model):
    nombre=models.CharField(max_length=200)
    detalle=models.TextField(blank=True)
    realizada=models.BooleanField(default=False)

    def __str__(self):
        return self.nombre