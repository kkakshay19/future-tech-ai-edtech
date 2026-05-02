import os
import razorpay

from rest_framework.decorators import api_view
from rest_framework.response import Response

from .models import Payment
from .services import create_razorpay_order
from courses.models import Course, Enrollment


# 🔹 Create Order API
@api_view(['POST'])
def create_payment(request):
    user = request.user
    course_id = request.data.get("course_id")

    try:
        course = Course.objects.get(id=course_id)
    except Course.DoesNotExist:
        return Response({"error": "Course not found"}, status=404)

    amount = course.price or 0

    # ✅ Create Razorpay order
    order = create_razorpay_order(amount)

    # ✅ Save in DB
    payment = Payment.objects.create(
        user=user,
        course=course,
        amount=amount,
        razorpay_order_id=order["id"]
    )

    return Response({
        "order_id": order["id"],
        "amount": amount,
        "key": os.getenv("RAZORPAY_KEY_ID")
    })


# 🔹 Verify Payment API
@api_view(['POST'])
def verify_payment(request):
    data = request.data

    try:
        client = razorpay.Client(auth=(
            os.getenv("RAZORPAY_KEY_ID"),
            os.getenv("RAZORPAY_KEY_SECRET")
        ))

        # ✅ Verify signature
        client.utility.verify_payment_signature({
            'razorpay_order_id': data['razorpay_order_id'],
            'razorpay_payment_id': data['razorpay_payment_id'],
            'razorpay_signature': data['razorpay_signature']
        })

        payment = Payment.objects.get(
            razorpay_order_id=data['razorpay_order_id']
        )

        payment.status = "paid"
        payment.razorpay_payment_id = data['razorpay_payment_id']
        payment.razorpay_signature = data['razorpay_signature']
        payment.save()

        # ✅ Enroll user after payment
        Enrollment.objects.create(
            student=payment.user,
            course=payment.course
        )

        return Response({"message": "Payment successful & enrolled"})

    except Exception as e:
        return Response({"error": str(e)}, status=400)