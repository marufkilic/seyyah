# Testler

Mac'te Chrome ve Node 22 yeter, kurulacak paket yok. Oyun klasöründe:

    node test/hepsi.mjs          # hepsi, yaklaşık 10 dakika
    node test/hepsi.mjs kisa     # görevler hariç, yaklaşık 3 dakika
    node test/hepsi.mjs g-kud    # tek parça (adlar hepsi.mjs içinde)
    node test/hiz.mjs 14900      # işlemci 6 kat yavaşken her şehrin kare süresi

- Ayrıntı ve ekran görüntüleri `test/cikti/` içine yazılır, git'e girmez.
- `KOK=/başka/klasör` verilirse o klasördeki oyun denenir (yayınlanmamış değişiklikleri ayırmak için).
- `python3 test/canli.py`: yayındaki dosyalar son commit ile aynı mı.

## Yayından önce

1. Bir js ya da css değiştiyse `?v=` sayısını `sw.js`, `index.html` ve `deneme3d.html` içinde birlikte artır.
2. Yeni görevi `js/uc-yedek.js` içindeki YGOREV listesinin **sonuna** ekle. Sıra değişirse eski kayıt kodları bozulur. Yeni şehir eklenirse `js/uc-mektup.js` içindeki MEKTUP ve MEKYER listelerinin de **sonuna** eklenir; kayıt kodunun uzunluğu değişeceği için `js/uc-yedek.js` sürüm harfi de artırılır.
3. `node test/hepsi.mjs` temiz çıkmalı.
