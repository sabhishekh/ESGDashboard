from emissions.models import NormalizedRecord

def run():
    NormalizedRecord.objects.create(
        activity_type="Travel",
        normalized_value=150,
        status="PENDING"
    )

    NormalizedRecord.objects.create(
        activity_type="Fuel",
        normalized_value=300,
        status="PENDING"
    )

    NormalizedRecord.objects.create(
        activity_type="Electricity",
        normalized_value=500,
        status="APPROVED"
    )

    print("✅ Data inserted successfully!")