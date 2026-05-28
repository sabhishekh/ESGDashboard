from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import status
from emissions.models import NormalizedRecord


class ReviewView(APIView):
    def get(self, request):
        try:
            data = NormalizedRecord.objects.all()

            result = []
            for item in data:
                result.append({
                    "id": item.id,
                    "activity_type": item.activity_type,
                    "normalized_value": item.normalized_value,
                    "status": item.status,
                })

            return Response(result, status=status.HTTP_200_OK)

        except Exception as e:
            return Response({"error": str(e)}, status=500)


class ApproveView(APIView):
    def post(self, request, id):
        try:
            record = NormalizedRecord.objects.get(id=id)
            record.status = "APPROVED"
            record.save()
            return Response({"message": "Approved"})
        except:
            return Response({"error": "Not found"}, status=404)