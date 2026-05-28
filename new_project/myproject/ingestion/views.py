import pandas as pd
from rest_framework.views import APIView
from rest_framework.response import Response
from .models import RawRecord
from emissions.models import NormalizedRecord

class UploadView(APIView):
    def post(self, request):
        file = request.FILES['file']
        df = pd.read_csv(file)

        for _, row in df.iterrows():
            raw = RawRecord.objects.create(
                source_id=request.data['source_id'],
                raw_data=row.to_dict()
            )

            # Example normalization
            value = float(row.get("value", 0))
            emission = value * 2.5

            NormalizedRecord.objects.create(
                raw=raw,
                category="Scope 1",
                activity_type="Fuel",
                value=value,
                unit="liters",
                normalized_value=emission,
                normalized_unit="kgCO2e"
            )

        return Response({"status": "success"})