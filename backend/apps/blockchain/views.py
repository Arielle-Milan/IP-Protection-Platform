from rest_framework import permissions
from rest_framework.views import APIView
from rest_framework.response import Response
from .services import blockchain

class ChainView(APIView):
    permission_classes = [permissions.IsAuthenticated]
    def get(self, request):
        return Response({'blocks': blockchain.chain, 'length': len(blockchain.chain)})

class VerifyView(APIView):
    permission_classes = [permissions.IsAuthenticated]
    def get(self, request):
        valid = True
        for i in range(1, len(blockchain.chain)):
            prev = blockchain.chain[i - 1]
            cur = blockchain.chain[i]
            if cur['previous_hash'] != prev['hash']:
                valid = False
                break
        return Response({
            'valid': valid,
            'blocks': len(blockchain.chain),
            'message': 'Blockchain integrity verified' if valid else 'Chain corrupted',
        })