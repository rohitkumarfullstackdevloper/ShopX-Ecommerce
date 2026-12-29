from rest_framework.decorators import api_view
from rest_framework.response import Response


@api_view(["GET"])
def health_check(request):

    data = {
        "success": True,
        "message": "Welcome to ShopX API",
        "project": "ShopX E-commerce Platform",
        "version": "1.0.0",
        "status": "Running",
    }

    return Response(data)
