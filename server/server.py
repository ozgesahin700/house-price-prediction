"""Bu kod, oluşturduğumuz makine öğrenmesi modelini
 FastAPI kullanarak bir API haline getiriyor.
 Yani daha önce util.py içerisinde hazırladığımız 
 fiyat tahmin modelini dışarıdan gelen isteklerle çalıştırabiliyoruz."""

from fastapi import FastAPI,status,Response 
"""FastAPI, Python kullanarak API geliştirmemizi sağlayan bir framework'tür.
- FastAPI: API uygulamamızı oluşturur.
- status: HTTP durum kodlarını kullanmamızı sağlar.
- Response: HTTP yanıtlarını özelleştirmemizi sağlar."""
from fastapi.middleware.cors import CORSMiddleware
"""CORS, farklı kaynaklardan gelen uygulama isteklerinin tarayıcı tarafından nasıl ele alınacağını belirleyen güvenlik mekanizmasıdır.
Örneğin:
- Frontend uygulamamız localhost:3000 adresinde,
- Backend uygulamamız localhost:8899 adresinde çalışıyor.
Bunlar farklı portlarda olduğu için farklı origin kabul edilir. CORS ayarları, frontend'in backend'e istek gönderebilmesini sağlar."""
import uvicorn
"""FastAPI uygulamamızı çalıştırmak için kullanacağımız ASGI sunucusudur.
Şöyle düşünebilirsin:
- FastAPI: API'nin kendisini oluşturur.
- Uvicorn: Bu API'yi çalıştıran sunucudur."""
import util
from schema import Input, Output

app=FastAPI()

app.add_middleware(
   CORSMiddleware,
   allow_origins=['*']
)

@app.get('/get_location_names',status_code=status.HTTP_200_OK)
def get_location_names():
    response={
        'locations':util.get_location_names()
    }
    return response
"""Endpoint nedir?
API üzerinden ulaşabileceğimiz belirli adreslere endpoint denir."""

@app.get('/predict_home_price',response_model=Output)
def predict_home_price(location,sqft,bhk,bath):
    estimated_price=util.get_estimated_price(
        location=str(location),
        sqft=float(sqft),
        bhk=int(bhk),
        bath=int(bath)
    )
    result =Output(estimated_price=estimated_price)
    return result

if __name__ =="__main__":
    uvicorn.run(app,host="0.0.0.0",port=8899)
