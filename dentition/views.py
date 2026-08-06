from django.http import HttpResponse
from django.shortcuts import render
def welcome(request):
    test=""" <h1>bienvenue<h1>
    <p>claire est belle<p>"""
    return HttpResponse(test)


def home(request):
    
    return render(request,'home.html')