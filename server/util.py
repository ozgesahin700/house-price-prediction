"""OLUŞTURDUĞUMUZ MODELİ ÇALIŞTIRAN KISIM"""

import pickle #Kaydettiğimiz makine öğrenmesi modelini yüklemek
import json #JSON dosyasını okumak
import numpy as np
import os # dosyalarla ilgilenmek için ekledik. Dosya ve klasör yollarıyla çalışmak

ROOT_DIR= os.path.realpath(os.path.join(os.path.dirname(__file__),'.'))
#dosyanın bulunduğu konumu yazdırır.
print(ROOT_DIR)

with open(os.path.join(ROOT_DIR,'artifacts/columns.json'),'r') as f:
    __data_columns=json.load(f)['data_columns'] #kolonları okuduk.
    __locations=__data_columns[3:] #lokasyonları aldık 3.sütundan sonrakileri.


with open(os.path.join(ROOT_DIR,'artifacts/banglore_home_prices_model.pickle'),'rb') as f:
    __model=pickle.load(f)


def get_location_names():
    return __locations

def get_data_columns():
    return __data_columns

def get_estimated_price(location,sqft,bhk,bath):
    try:
        loc_index= __data_columns.index(location.lower()) #tahmin için gönderilen lokasyonun hangi sütunda olduğunu bulur.
    except:
        loc_index= -1 

    x=np.zeros(len(__data_columns))
    x[0]=sqft
    x[1]=bath
    x[2]=bhk
    if loc_index>=0:
        x[loc_index]=1

        return round(__model.predict([x])[0],2)    

if __name__=='__main__':
    print(get_location_names())
    print(get_estimated_price('1st Phase JP Nagar',1000,3,3))



"""__name__ Python'un özel değişkenlerinden biridir.
- Dosyayı doğrudan çalıştırırsan __name__ değeri '__main__' olur.
- Dosyayı başka bir Python dosyasından import edersen __name__ değeri '__main__' olmaz; modülün adı olur."""

