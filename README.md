# 09 BASIC — USA Hudi

Bakı, 9-cu mikrorayon üçün sadə, sürətli mağaza saytı.
Sayt tamamilə **Azərbaycan türkcəsidir**. Bir model, üç rəng:

- Ağ USA Hudi — **27 ₼** (real fotoşəkil)
- Boz USA Hudi — **27 ₼** (real fotoşəkil)
- Qara USA Hudi — **27 ₼** (real fotoşəkil)

Ölçülər: **S, M, L, XL**. Ödəniş: **qapıda**. Sifariş: **WhatsApp**.

---

## 1. Fayllar

| Fayl | Nə üçün |
|---|---|
| `index.html` | Saytın strukturu və mətnləri |
| `styles.css` | Dizayn, rənglər, mobil uyğunluq |
| `app.js` | Səbət, ölçü seçimi, WhatsApp sifarişi |
| `products.js` | WhatsApp nömrəsi, çatdırılma qeydi, məhsullar və qiymətlər |
| `images/` | Üç rəngin real fotoşəkilləri (`usa-hoodie-white/gray/black.jpg`) |
| `robots.txt` | Axtarış sistemləri üçün icazə faylı |
| `README.md` | Bu təlimat |

Üç modelin də **real fotoşəkili** saytdadır. Yeni rəng əlavə etmək üçün şəkli
`images/` qovluğuna qoy və `products.js` faylında həmin məhsula
`image: "images/fayl-adı.jpg"` sətri əlavə et.

---

## 2. Saytı açmaq

`index.html` faylını iki dəfə kliklə. Sayt brauzerdə açılacaq.
Səbət `localStorage`-də saxlanılır, saytı yeniləsən də itmir.

---

## 3. Nəyi harada dəyişmək olar?

### WhatsApp nömrəsi

`products.js` faylında:

```js
whatsapp: "994555922592",
```

Format: ölkə kodu + nömrə, **boşluq və + olmadan**.
Hazırkı nömrə: **055 592 25 92** → `994555922592`.

### Qiymət və məhsul

`products.js` → `PRODUCTS` siyahısı.
Hər məhsulda `name`, `price`, `sizes`, `desc`, `color`, `tone` sahələri var.
Real foto üçün `image: "images/fayl-adı.jpg"` əlavə et.

`tone` sahəsi kartın fon rəngini seçir: `light` (tünd fon), `gray` (boz fon), `dark` (lime fon).

### Çatdırılma qeydi

```js
deliveryNote: "Bakı, 9-cu mikrorayon və ətrafı • Qapıda ödəniş",
```

---

## 4. Pul hesabı — 20 ₼ alış, 27 ₼ satış

| Gəlir / xərc | Məbləğ |
|---|---:|
| Bir hudinin satışı | 27 ₼ |
| Alış (normal) | −20 ₼ |
| Alış (endirimlə) | −17 ₼ |
| **Brüt qazanc** | **7–10 ₼** |
| Paket / şəffaf poşet | −0,5–1 ₼ |
| **Qalan (təxmini)** | **~6–9,5 ₼** |

Qaydalar:

1. **27 ₼-dən aşağı satma.** Endirim istəsələr, əvvəlcə alış qiymətini aşağı sal.
2. **Yaxın əraziyə özün çatdır.** 9-cu mikrorayon, 8-ci, 10-cu, 11-ci — piyada və ya ailə ilə.
3. **Kuryer 5–8 ₼ istəsə, qazanc yox olur.** Kuryer lazımdırsa, ödənişi müştəri etsin — bunu WhatsApp-da əvvəlcədən de.
4. **Sifariş dəqiqləşmədən mal alma.** Əvvəlcə müştəri, sonra 20 ₼ mal.
5. **İlk həftə hədəf: 1 satış.** 27 ₼ gəlir → təxminən 7–10 ₼ kənara qoy.
6. **Qapıda ödənişlə başla.** Müştəri məhsulu görsün, sonra ödəsin.

Qısa yekun: **20 ₼ mal + 27 ₼ satış = 7 ₼ brüt**. Endirimlə 17 ₼-yə alsan, **10 ₼** qalır.
Paket və yol xərcini çıxdıqdan sonra da 6–9 ₼ sənin olur.

---

## 5. Vercel-ə yükləmək (pulsuz)

Sayt statikdir — server, verilənlər bazası, kart inteqrasiyası yoxdur.

### Ən asan yol: GitHub + Vercel

1. [github.com](https://github.com) → **New repository** → ad: `09-basic` → **Create**.
2. **Add file → Upload files** → bunları yüklə:
   - `index.html`
   - `styles.css`
   - `app.js`
   - `products.js`
   - `robots.txt`
   - `images/` qovluğu (içində 3 fotoşəkil)
3. **Commit changes**.
4. [vercel.com](https://vercel.com) → **Sign up / Log in with GitHub**.
5. **Add New → Project** → `09-basic` reposunu seç → **Import**.
6. Framework Preset: **Other**. Build komandası lazım deyil. **Deploy**.
7. Vercel sənə bir link verəcək: `https://09-basic-xxxx.vercel.app`.

Sonradan nəyisə dəyişsən: GitHub-da faylı yenilə → Vercel avtomatik yeni versiyanı yayımlayır.

> `09-basic.vercel.app` adı tutulubsa, Vercel başqa ad təklif edəcək. `09-basic-baku` kimi ad seç.

### Alternativ

Kompyuterdə Node.js olsa, `vercel` CLI ilə də yükləmək olar. Hazırda Node.js yoxdur — GitHub yolu daha rahatdır.

---

## 6. Yükləmədən əvvəl test

1. `index.html`-i aç.
2. Ağ hudi kartına kliklə → fotoşəklin yükləndiyini yoxla → ölçü seç → **Səbətə at**.
3. Boz və qara hudini də yoxla.
4. Səbətdə ad, telefon, ünvan yaz → **WhatsApp ilə sifariş et**.
5. WhatsApp-da mesajın düzgün açıldığını yoxla:
   - məhsulun adı və rəngi
   - ölçü
   - cəmi məbləğ (27 ₼)
   - ünvan
6. Telefon nömrəsini **055 592 25 92** kimi yoxla.
7. Mobil telefonda da aç: foto, ölçü seçimi və səbət rahat işləməlidir.

---

## 7. Təhlükəsizlik (13 yaş üçün vacib)

- Saytda **dəqiq ünvanını yazma**: "Mir Cəlal 96" yox, sadəcə "9-cu mikrorayon" kifayətdir.
- Çatdırılmanı **gündüz**, **kalabalık yerdə** (bina/market önü) et.
- İlk görüşlərdə **ailədən biri yanında olsun**.
- Müştərinin telefonunu və sifarişi WhatsApp-da saxla.
- Malı **fişlə** al. Replika/brendli saxta məhsul satma.
- Bank kartı, şirkət, merchant hesabı lazım deyil — saytda kart məlumatı istənilmir.
- "Pul əvvəlcədən" təklif edənlərə ehtiyatlı yanaş; ilk satışlar kapıda ödəniş olsun.

---

## 8. Növbəti addımlar

- [ ] İlk 1 hudini al (20 ₼, endirimlə 17 ₼)
- [ ] 3–5 dostuna göstər, 1 sifariş al
- [ ] WhatsApp Business profilini aç
- [ ] TikTok/Instagram-da 1 qısa video çək
- [ ] 5 satışdan sonra ikinci rəng/model əlavə et

---

**Qeyd:** Saytda ödəniş inteqrasiyası yoxdur. Sifariş WhatsApp-da hazır mesaj kimi açılır; ödəniş qapıda edilir. Bu, 13 yaş üçün ən təhlükəsiz və ən sadə modeldir.
