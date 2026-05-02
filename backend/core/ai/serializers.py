from rest_framework import serializers

class QuestionSerializer(serializers.Serializer):
    question = serializers.CharField(required=True)


class FileUploadSerializer(serializers.Serializer):
    file = serializers.FileField()