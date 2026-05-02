from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import IsAuthenticated
from rest_framework.response import Response
from rest_framework import status
from ai.models import Lead

from .serializers import RegisterSerializer, LoginSerializer
from rest_framework_simplejwt.tokens import RefreshToken  # type: ignore[import]


@api_view(['POST'])
def register(request):
    serializer = RegisterSerializer(data=request.data)

    if serializer.is_valid():
        user = serializer.save()

        phone = request.data.get("phone")  # 🔥 get phone from request

        # 🔥 SAVE AS LEAD
        if not Lead.objects.filter(email=user.email).exists():
            Lead.objects.create(
                name=user.username,
                email=user.email,
                phone=phone,
                message="Registered via website signup"
            )

        return Response({"message": "User created successfully"})

    return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

@api_view(['POST'])
def login(request):
    serializer = LoginSerializer(data=request.data)

    if not serializer.is_valid():
        return Response(serializer.errors, status=400)

    user = serializer.validated_data

    refresh = RefreshToken.for_user(user)

    return Response({
        "access": str(refresh.access_token),
        "refresh": str(refresh),
    })

@api_view(['GET'])
@permission_classes([IsAuthenticated])
def get_me(request):
    user = request.user

    return Response({
        "username": user.username,
        "email": user.email,
    })