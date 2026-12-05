import hashlib
from rest_framework import permissions
from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework.parsers import MultiPartParser, FormParser
from .models import DigitalWork
from .services import compute_sha256
from .search_services import SearchService

class WorkUploadView(APIView):
    permission_classes = [permissions.IsAuthenticated]
    parser_classes = [MultiPartParser, FormParser]

    def post(self, request):
        file_obj = request.FILES.get('file')
        title = request.data.get('title')
        if not title:
            return Response({'error': 'Title required'}, status=400)
        if file_obj:
            file_hash = compute_sha256(file_obj)
        else:
            file_hash = hashlib.md5(title.encode()).hexdigest()
        existing = DigitalWork.objects.filter(file_hash=file_hash).first()
        if existing:
            return Response({
                'alert': 'Potential infringement detected!',
                'original_work': existing.title,
            }, status=409)
        blockchain_ref = hashlib.sha256(f"{file_hash}{request.user.email}".encode()).hexdigest()
        work = DigitalWork.objects.create(
            owner=request.user,
            title=title,
            description=request.data.get('description', ''),
            work_type=request.data.get('work_type', 'literary'),
            file=file_obj,
            file_hash=file_hash,
            file_size=file_obj.size if file_obj else 0,
            blockchain_ref=blockchain_ref,
        )
        return Response({
            'id': work.id,
            'title': work.title,
            'file_hash': file_hash,
            'blockchain_ref': blockchain_ref,
            'created_at': work.created_at,
        }, status=201)

class DashboardView(APIView):
    permission_classes = [permissions.IsAuthenticated]

    def get(self, request):
        works = DigitalWork.objects.filter(owner=request.user)
        return Response({
            'total_works': works.count(),
            'recent_works': [
                {'title': w.title, 'created_at': w.created_at}
                for w in works[:5]
            ],
        })

class SearchView(APIView):
    permission_classes = [permissions.IsAuthenticated]

    def get(self, request):
        query = request.query_params.get('q', '')
        if not query:
            return Response({'error': 'Query required'}, status=400)
        return Response(SearchService.semantic_search(query, user=request.user))