from rest_framework.decorators import api_view
from rest_framework.response import Response
from rest_framework import status
from .models import Product, CartItem


@api_view(['GET'])
def product_list(request):
    products = Product.objects.all()
    data = [
        {
            'id': p.id,
            'name': p.name,
            'price': str(p.price),
            'image': request.build_absolute_uri(p.image.url) if p.image else None,
            'quantity': p.quantity,
        }
        for p in products
    ]
    return Response(data)


@api_view(['POST'])
def add_to_cart(request):
    product_id = request.data.get('product_id')
    quantity = int(request.data.get('quantity', 1))

    try:
        product = Product.objects.get(id=product_id)
    except Product.DoesNotExist:
        return Response({'error': 'Product not found'}, status=status.HTTP_404_NOT_FOUND)

    cart_item, created = CartItem.objects.get_or_create(product=product)
    if not created:
        cart_item.quantity += quantity
    else:
        cart_item.quantity = quantity
    cart_item.save()

    return Response({
        'message': 'Added to cart',
        'product': product.name,
        'cart_quantity': cart_item.quantity,
    }, status=status.HTTP_200_OK)