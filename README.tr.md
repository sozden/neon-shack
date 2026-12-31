# Neon Shack 2027

*[English](README.md)*

Radyo amatörleri için ücretsiz 2027 takvimli duvar kâğıdı; çağrı işaretin neonda.

**[Kendininkini yap: sozden.github.io/neon-shack](https://sozden.github.io/neon-shack/)**

![Modern telsiz ve sıcak beyaz neon yazı](samples/modern.jpg)

| Klasik telsiz, buz mavisi neon | Telefon, pembe neon |
|---|---|
| ![Klasik telsiz](samples/vintage.jpg) | <img src="samples/phone.jpg" height="400" alt="Telefon yerleşimi"> |

## QO-100 sürümü

Telsiz, Es'hail-2'nin dar bant transponderinde 10489.777 MHz'e ayarlıdır. Ekranda buna karşılık gelen 2400.277 MHz çıkış frekansı ve şelalede 10489.750 MHz'teki PSK işaretçisi görünür. Tabelaya küçük bir QO-100 satırı eklenir.

![QO-100 sürümü](samples/qo100.jpg)

## Nasıl kullanılır

1. Çağrı işaretini yaz (en çok 10 karakter; `/P` ve `/QRP` de olur).
2. Telsizi (modern, klasik ya da QO-100), neon rengini ve ekran boyutunu seç.
3. Takvim dilini ve haftanın ilk gününü seç.
4. Duvar kâğıdını JPG ya da PNG olarak indir.

Sayfa kendi ekran boyutunu önerir. Yaygın monitörler, ultra geniş ekranlar, telefonlar ve tabletler için hazır boyutlar var; 320 ile 7680 piksel arasında istediğin boyutu da girebilirsin.

## Gizlilik

Her şey tarayıcında çizilir. Çağrı işaretin hiçbir yere gönderilmez. Seçimlerin yalnızca kendi cihazında hatırlanır.

## Nasıl çalışır

Sunucusu ve dış kütüphanesi olmayan durağan bir sayfadır.

- `neon.js` neon yazıyı, duvara vuran ışığını ve telsizin üzerindeki çağrı işaretini çizer.
- `takvim.js` sahneyi ekrana uydurur ve takvimi çizer.
- `uyg.js` sayfayı çalıştırır.

Kendi bilgisayarında çalıştırmak için klasörü herhangi bir web sunucusuyla sun, örneğin `python -m http.server`, ve verdiği adresi aç.

## Görseller hakkında

Oda (masa, lamba, perde, maniple ve mikrofonlar) Google Gemini ile üretilmiş bir yapay zekâ görselinden gelir. İki telsiz bu proje için tasarlanıp çizildi; gerçek bir marka ya da modeli göstermezler.

## Lisans

Kod [GPL-3.0](LICENSE) lisanslıdır. Oswald yazı tipi [SIL Open Font License](fonts/OFL.txt) ile dağıtılır. Yaptığın duvar kâğıtlarını dilediğin gibi kullanabilir ve paylaşabilirsin.

73!
