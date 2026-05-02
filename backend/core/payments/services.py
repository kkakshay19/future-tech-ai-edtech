import razorpay
import os
from dotenv import load_dotenv

load_dotenv()

client = razorpay.Client(auth=(
    os.getenv("RAZORPAY_KEY_ID"),
    os.getenv("RAZORPAY_KEY_SECRET")
))


def create_razorpay_order(amount):
    data = {
        "amount": amount * 100,  # Razorpay uses paise
        "currency": "INR",
        "payment_capture": 1
    }

    order = client.order.create(data=data)
    return order