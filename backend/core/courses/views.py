from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import IsAuthenticated

from rest_framework.response import Response
from .models import Course, Enrollment, Lesson


@api_view(['GET'])
def get_courses(request):
    courses = Course.objects.all()

    data = [
        {
            "id": c.id,
            "title": c.title,
            "description": c.description,
            "price": c.price,
            "duration": c.duration,
        }
        for c in courses
    ]

    return Response(data)

@api_view(['GET'])
def get_course_detail(request, id):
    try:
        c = Course.objects.get(id=id)

        data = {
            "id": c.id,
            "title": c.title,
            "description": c.description,
            "price": c.price,
            "duration": c.duration,
        }

        return Response(data)

    except Course.DoesNotExist:
        return Response({"error": "Not found"}, status=404)

@api_view(['GET'])
@permission_classes([IsAuthenticated])
def get_user_courses(request):
    enrollments = Enrollment.objects.filter(student=request.user)

    data = [
        {
            "id": e.course.id,
            "title": e.course.title,
            "description": e.course.description,
        }
        for e in enrollments
    ]

    return Response(data)

@api_view(['GET'])
@permission_classes([IsAuthenticated])
def get_course_lessons(request, course_id):
    # 🔒 Check enrollment
    is_enrolled = Enrollment.objects.filter(
        student=request.user,
        course_id=course_id
    ).exists()

    if not is_enrolled:
        return Response({"error": "You are not enrolled in this course"}, status=403)

    lessons = Lesson.objects.filter(course_id=course_id).order_by("order")

    data = [
        {
            "id": l.id,
            "title": l.title,
            "content": l.content,
            "video_url": l.video_url,
            "pdf": request.build_absolute_uri(l.pdf.url) if l.pdf else None,
            "order": l.order
        }
        for l in lessons
    ]

    return Response(data)