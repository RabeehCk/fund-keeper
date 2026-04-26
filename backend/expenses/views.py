from django.db.models import Sum
from rest_framework import viewsets, status
from rest_framework.decorators import action
from rest_framework.response import Response

from .models import Expense
from .serializers import ExpenseSerializer


class ExpenseViewSet(viewsets.ModelViewSet):
    """
    ViewSet for CRUD operations on Expense records.
    Supports filtering by category and date range via query params.
    """
    queryset = Expense.objects.all()
    serializer_class = ExpenseSerializer

    def get_queryset(self):
        queryset = Expense.objects.all()

        category = self.request.query_params.get('category')
        start_date = self.request.query_params.get('start_date')
        end_date = self.request.query_params.get('end_date')

        if category:
            queryset = queryset.filter(category=category)
        if start_date:
            queryset = queryset.filter(date__gte=start_date)
        if end_date:
            queryset = queryset.filter(date__lte=end_date)

        return queryset

    @action(detail=False, methods=['get'], url_path='summary')
    def summary(self, request):
        """
        Returns total spend per category for a given month.
        Query params: month (1-12), year (e.g. 2025)
        """
        month = request.query_params.get('month')
        year = request.query_params.get('year')

        queryset = Expense.objects.all()

        if month and year:
            queryset = queryset.filter(date__month=month, date__year=year)
        elif year:
            queryset = queryset.filter(date__year=year)

        summary = (
            queryset
            .values('category')
            .annotate(total=Sum('amount'))
            .order_by('-total')
        )

        total_spend = queryset.aggregate(grand_total=Sum('amount'))['grand_total'] or 0

        return Response({
            'summary': list(summary),
            'total': total_spend,
            'filters': {'month': month, 'year': year}
        }, status=status.HTTP_200_OK)
