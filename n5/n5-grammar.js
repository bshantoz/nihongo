// ===================================================================
// Qategori Nihongo - Materi Bunpou (文法) JLPT N5
// window.N5_GRAMMAR: array bab, tiap bab punya beberapa pola.
// ===================================================================
window.N5_GRAMMAR = [

  {bab:1, judul:"Kalimat Dasar です・ます", pola:[
    {bentuk:"〜は〜です", arti:"~ adalah ~", penjelasan:"Pola kalimat paling dasar untuk menyatakan 'A adalah B'.",
     rumus:"Kata benda + は + kata benda + です\n〜です / 〜じゃないです / 〜ですか",
     contoh:[
       {jp:"私は学生です。", romaji:"Watashi wa gakusei desu.", id:"Saya adalah pelajar."},
       {jp:"これは本です。", romaji:"Kore wa hon desu.", id:"Ini adalah buku."}
     ],
     kalimat:{positif:{jp:"彼女は医者です。", romaji:"Kanojo wa isha desu.", id:"Dia adalah dokter."},
              negatif:{jp:"彼は先生じゃないです。", romaji:"Kare wa sensei janai desu.", id:"Dia bukan guru."},
              tanya:{jp:"あなたは学生ですか。", romaji:"Anata wa gakusei desu ka.", id:"Apakah kamu pelajar?"}}},
    {bentuk:"〜ます / 〜ません", arti:"melakukan ~ / tidak melakukan ~ (sekarang/akan datang)", penjelasan:"Bentuk sopan kata kerja untuk kalimat positif dan negatif waktu sekarang/masa depan.",
     rumus:"Batang kata kerja (bentuk-ます tanpa ます) + ます／ません\n〜ます / 〜ません / 〜ますか",
     contoh:[
       {jp:"毎日学校へ行きます。", romaji:"Mainichi gakkou e ikimasu.", id:"Setiap hari saya pergi ke sekolah."},
       {jp:"肉を食べません。", romaji:"Niku o tabemasen.", id:"Saya tidak makan daging."}
     ],
     kalimat:{positif:{jp:"毎朝コーヒーを飲みます。", romaji:"Maiasa koohii o nomimasu.", id:"Setiap pagi saya minum kopi."},
              negatif:{jp:"お酒を飲みません。", romaji:"Osake o nomimasen.", id:"Saya tidak minum minuman beralkohol."},
              tanya:{jp:"日本語を勉強しますか。", romaji:"Nihongo o benkyou shimasu ka.", id:"Apakah kamu belajar bahasa Jepang?"}}},
    {bentuk:"〜ました / 〜ませんでした", arti:"sudah melakukan ~ / tidak melakukan ~ (lampau)", penjelasan:"Bentuk sopan kata kerja waktu lampau, positif dan negatif.",
     rumus:"Batang kata kerja (bentuk-ます tanpa ます) + ました／ませんでした\n〜ました / 〜ませんでした / 〜ましたか",
     contoh:[
       {jp:"昨日映画を見ました。", romaji:"Kinou eiga o mimashita.", id:"Kemarin saya menonton film."},
       {jp:"今朝ご飯を食べませんでした。", romaji:"Kesa gohan o tabemasen deshita.", id:"Tadi pagi saya tidak makan."}
     ],
     kalimat:{positif:{jp:"先週京都へ行きました。", romaji:"Senshuu Kyouto e ikimashita.", id:"Minggu lalu saya pergi ke Kyoto."},
              negatif:{jp:"昨日テレビを見ませんでした。", romaji:"Kinou terebi o mimasen deshita.", id:"Kemarin saya tidak menonton TV."},
              tanya:{jp:"朝ご飯を食べましたか。", romaji:"Asagohan o tabemashita ka.", id:"Sudah sarapan?"}}},
    {bentuk:"〜じゃないです／ではありません", arti:"bukan ~", penjelasan:"Bentuk negatif dari です, dipakai untuk kata benda/kata sifat -na.",
     rumus:"Kata benda / kata sifat-な + じゃないです（ではありません）\n〜じゃないです / 〜じゃないですか（sudah bentuk negatif）",
     contoh:[
       {jp:"今日は休みじゃないです。", romaji:"Kyou wa yasumi janai desu.", id:"Hari ini bukan hari libur."},
       {jp:"これは私の傘ではありません。", romaji:"Kore wa watashi no kasa dewa arimasen.", id:"Ini bukan payung saya."}
     ],
     kalimat:{positif:{jp:"彼は日本人ではありません。", romaji:"Kare wa Nihonjin dewa arimasen.", id:"Dia bukan orang Jepang."},
              negatif:null,
              tanya:{jp:"これはあなたの本じゃないですか。", romaji:"Kore wa anata no hon janai desu ka.", id:"Bukankah ini buku kamu?"}}},
    {bentuk:"〜でした", arti:"dulu adalah ~", penjelasan:"Bentuk lampau dari です, menyatakan keadaan di masa lalu.",
     rumus:"Kata benda / kata sifat-な + でした\n〜でした / 〜じゃありませんでした / 〜でしたか",
     contoh:[
       {jp:"昨日は雨でした。", romaji:"Kinou wa ame deshita.", id:"Kemarin hujan."},
       {jp:"子供のとき、元気でした。", romaji:"Kodomo no toki, genki deshita.", id:"Waktu kecil, saya sehat."}
     ],
     kalimat:{positif:{jp:"去年は学生でした。", romaji:"Kyonen wa gakusei deshita.", id:"Tahun lalu saya masih pelajar."},
              negatif:{jp:"昨日は休みじゃありませんでした。", romaji:"Kinou wa yasumi ja arimasen deshita.", id:"Kemarin bukan hari libur."},
              tanya:{jp:"昨日は雨でしたか。", romaji:"Kinou wa ame deshita ka.", id:"Apakah kemarin hujan?"}}}
  ]},

  {bab:2, judul:"Partikel Dasar", pola:[
    {bentuk:"〜は", arti:"penanda topik", penjelasan:"Menunjukkan topik pembicaraan kalimat.",
     rumus:"Kata benda + は + predikat (は menandai topik kalimat)",
     contoh:[
       {jp:"私は田中です。", romaji:"Watashi wa Tanaka desu.", id:"Saya adalah Tanaka."},
       {jp:"今日は暑いです。", romaji:"Kyou wa atsui desu.", id:"Hari ini panas."}
     ],
     kalimat:{positif:{jp:"母は料理が上手です。", romaji:"Haha wa ryouri ga jouzu desu.", id:"Ibu pandai memasak."},
              negatif:{jp:"父は肉を食べません。", romaji:"Chichi wa niku o tabemasen.", id:"Ayah tidak makan daging."},
              tanya:{jp:"弟さんは学生ですか。", romaji:"Otouto-san wa gakusei desu ka.", id:"Apakah adik laki-lakimu pelajar?"}}},
    {bentuk:"〜が", arti:"penanda subjek", penjelasan:"Menunjukkan subjek kalimat, sering dipakai untuk hal baru/penting atau dengan ある/いる.",
     rumus:"Kata benda + が + predikat (が menandai subjek kalimat)",
     contoh:[
       {jp:"猫がいます。", romaji:"Neko ga imasu.", id:"Ada kucing."},
       {jp:"誰が来ましたか。", romaji:"Dare ga kimashita ka.", id:"Siapa yang datang?"}
     ],
     kalimat:{positif:{jp:"電車が来ました。", romaji:"Densha ga kimashita.", id:"Keretanya sudah datang."},
              negatif:{jp:"猫がいません。", romaji:"Neko ga imasen.", id:"Tidak ada kucing."},
              tanya:{jp:"誰がドアを開けましたか。", romaji:"Dare ga doa o akemashita ka.", id:"Siapa yang membuka pintu?"}}},
    {bentuk:"〜を", arti:"penanda objek", penjelasan:"Menunjukkan objek yang dikenai tindakan kata kerja.",
     rumus:"Kata benda (objek) + を + kata kerja",
     contoh:[
       {jp:"パンを食べます。", romaji:"Pan o tabemasu.", id:"Saya makan roti."},
       {jp:"本を読みます。", romaji:"Hon o yomimasu.", id:"Saya membaca buku."}
     ],
     kalimat:{positif:{jp:"毎晩手紙を書きます。", romaji:"Maiban tegami o kakimasu.", id:"Setiap malam saya menulis surat."},
              negatif:{jp:"今日は新聞を読みません。", romaji:"Kyou wa shinbun o yomimasen.", id:"Hari ini saya tidak membaca koran."},
              tanya:{jp:"何を買いますか。", romaji:"Nani o kaimasu ka.", id:"Kamu mau beli apa?"}}},
    {bentuk:"〜に (waktu/tujuan)", arti:"pada ~ / ke ~", penjelasan:"Menunjukkan waktu tertentu atau tujuan/arah suatu tindakan.",
     rumus:"Kata benda (waktu / tujuan) + に + kata kerja",
     contoh:[
       {jp:"7時に起きます。", romaji:"Shichiji ni okimasu.", id:"Saya bangun jam 7."},
       {jp:"学校に行きます。", romaji:"Gakkou ni ikimasu.", id:"Saya pergi ke sekolah."}
     ],
     kalimat:{positif:{jp:"6時に家へ帰ります。", romaji:"Rokuji ni ie e kaerimasu.", id:"Saya pulang ke rumah jam 6."},
              negatif:{jp:"日曜日に学校へ行きません。", romaji:"Nichiyoubi ni gakkou e ikimasen.", id:"Hari Minggu saya tidak pergi ke sekolah."},
              tanya:{jp:"何時に寝ますか。", romaji:"Nanji ni nemasu ka.", id:"Kamu tidur jam berapa?"}}},
    {bentuk:"〜で (tempat/alat)", arti:"di ~ / dengan ~", penjelasan:"Menunjukkan tempat terjadinya aktivitas, atau alat/cara melakukan sesuatu.",
     rumus:"Kata benda (tempat kegiatan / alat) + で + kata kerja",
     contoh:[
       {jp:"公園で遊びます。", romaji:"Kouen de asobimasu.", id:"Saya bermain di taman."},
       {jp:"バスで学校へ行きます。", romaji:"Basu de gakkou e ikimasu.", id:"Saya pergi ke sekolah naik bus."}
     ],
     kalimat:{positif:{jp:"図書館で本を読みます。", romaji:"Toshokan de hon o yomimasu.", id:"Saya membaca buku di perpustakaan."},
              negatif:{jp:"家で勉強しません。", romaji:"Ie de benkyou shimasen.", id:"Saya tidak belajar di rumah."},
              tanya:{jp:"どこで昼ご飯を食べますか。", romaji:"Doko de hirugohan o tabemasu ka.", id:"Kamu makan siang di mana?"}}}
  ]},

  {bab:3, judul:"Partikel Lanjutan", pola:[
    {bentuk:"〜と", arti:"dan, bersama ~", penjelasan:"Menghubungkan kata benda (dan), atau menunjukkan orang yang menyertai.",
     rumus:"Kata benda + と + kata benda (dan) ／ orang + と + kata kerja (bersama)",
     contoh:[
       {jp:"パンとミルクを買います。", romaji:"Pan to miruku o kaimasu.", id:"Saya membeli roti dan susu."},
       {jp:"友達と映画を見ます。", romaji:"Tomodachi to eiga o mimasu.", id:"Saya menonton film bersama teman."}
     ],
     kalimat:{positif:{jp:"りんごとバナナを買いました。", romaji:"Ringo to banana o kaimashita.", id:"Saya membeli apel dan pisang."},
              negatif:{jp:"今日は友達と遊びません。", romaji:"Kyou wa tomodachi to asobimasen.", id:"Hari ini saya tidak bermain dengan teman."},
              tanya:{jp:"誰と旅行しますか。", romaji:"Dare to ryokou shimasu ka.", id:"Kamu bepergian dengan siapa?"}}},
    {bentuk:"〜も", arti:"juga ~", penjelasan:"Menyatakan 'juga', menggantikan は/が/を dalam konteks penambahan.",
     rumus:"Kata benda + も + predikat (も menggantikan は／が／を)",
     contoh:[
       {jp:"私も学生です。", romaji:"Watashi mo gakusei desu.", id:"Saya juga pelajar."},
       {jp:"これも買います。", romaji:"Kore mo kaimasu.", id:"Ini juga saya beli."}
     ],
     kalimat:{positif:{jp:"妹も日本語を勉強します。", romaji:"Imouto mo Nihongo o benkyou shimasu.", id:"Adik perempuan saya juga belajar bahasa Jepang."},
              negatif:{jp:"私も分かりません。", romaji:"Watashi mo wakarimasen.", id:"Saya juga tidak mengerti."},
              tanya:{jp:"あなたもコーヒーが好きですか。", romaji:"Anata mo koohii ga suki desu ka.", id:"Kamu juga suka kopi?"}}},
    {bentuk:"〜の", arti:"~ nya, kepunyaan", penjelasan:"Menunjukkan kepemilikan atau menghubungkan dua kata benda.",
     rumus:"Kata benda + の + kata benda",
     contoh:[
       {jp:"これは私の本です。", romaji:"Kore wa watashi no hon desu.", id:"Ini buku saya."},
       {jp:"日本語の先生です。", romaji:"Nihongo no sensei desu.", id:"(Dia) guru bahasa Jepang."}
     ],
     kalimat:{positif:{jp:"これは母のかばんです。", romaji:"Kore wa haha no kaban desu.", id:"Ini tas ibu."},
              negatif:{jp:"それは私の本じゃないです。", romaji:"Sore wa watashi no hon janai desu.", id:"Itu bukan buku saya."},
              tanya:{jp:"この傘は誰のですか。", romaji:"Kono kasa wa dare no desu ka.", id:"Payung ini punya siapa?"}}},
    {bentuk:"〜から〜まで", arti:"dari ~ sampai ~", penjelasan:"Menunjukkan rentang waktu atau tempat, awal (から) dan akhir (まで).",
     rumus:"Kata benda (waktu / tempat) + から + kata benda + まで",
     contoh:[
       {jp:"9時から5時まで働きます。", romaji:"Kuji kara goji made hatarakimasu.", id:"Saya bekerja dari jam 9 sampai jam 5."},
       {jp:"家から駅まで歩きます。", romaji:"Ie kara eki made arukimasu.", id:"Saya jalan kaki dari rumah sampai stasiun."}
     ],
     kalimat:{positif:{jp:"授業は10時から12時までです。", romaji:"Jugyou wa juuji kara juuniji made desu.", id:"Pelajaran dari jam 10 sampai jam 12."},
              negatif:null,
              tanya:{jp:"店は何時から何時までですか。", romaji:"Mise wa nanji kara nanji made desu ka.", id:"Toko buka dari jam berapa sampai jam berapa?"}}},
    {bentuk:"〜か", arti:"penanda pertanyaan", penjelasan:"Partikel di akhir kalimat yang membentuk kalimat tanya.",
     rumus:"Kalimat sopan (〜です／〜ます) + か di akhir kalimat",
     contoh:[
       {jp:"これは何ですか。", romaji:"Kore wa nan desu ka.", id:"Ini apa?"},
       {jp:"明日来ますか。", romaji:"Ashita kimasu ka.", id:"Apakah besok datang?"}
     ],
     kalimat:{positif:{jp:"彼は先生ですか。", romaji:"Kare wa sensei desu ka.", id:"Apakah dia guru?"},
              negatif:{jp:"明日は休みじゃないですか。", romaji:"Ashita wa yasumi janai desu ka.", id:"Bukankah besok hari libur?"},
              tanya:null}}
  ]},

  {bab:4, judul:"Kata Sifat い・な Dasar", pola:[
    {bentuk:"〜い です (kata sifat -i)", arti:"~ (sifat -i)", penjelasan:"Kata sifat -i langsung diikuti です tanpa perubahan bentuk untuk kalimat positif biasa.",
     rumus:"Kata sifat-い + です\n〜いです / 〜くないです / 〜いですか",
     contoh:[
       {jp:"この花は美しいです。", romaji:"Kono hana wa utsukushii desu.", id:"Bunga ini indah."},
       {jp:"今日は寒いです。", romaji:"Kyou wa samui desu.", id:"Hari ini dingin."}
     ],
     kalimat:{positif:{jp:"このかばんは重いです。", romaji:"Kono kaban wa omoi desu.", id:"Tas ini berat."},
              negatif:{jp:"この部屋は広くないです。", romaji:"Kono heya wa hirokunai desu.", id:"Kamar ini tidak luas."},
              tanya:{jp:"日本語は難しいですか。", romaji:"Nihongo wa muzukashii desu ka.", id:"Apakah bahasa Jepang sulit?"}}},
    {bentuk:"〜くないです (negatif -i)", arti:"tidak ~ (sifat -i)", penjelasan:"Bentuk negatif kata sifat -i: ganti い jadi くない.",
     rumus:"Kata sifat-い (buang い) + くないです\n〜くないです / 〜くないですか（sudah bentuk negatif）",
     contoh:[
       {jp:"今日は寒くないです。", romaji:"Kyou wa samukunai desu.", id:"Hari ini tidak dingin."},
       {jp:"この本は面白くないです。", romaji:"Kono hon wa omoshirokunai desu.", id:"Buku ini tidak menarik."}
     ],
     kalimat:{positif:{jp:"この店は高くないです。", romaji:"Kono mise wa takakunai desu.", id:"Toko ini tidak mahal."},
              negatif:null,
              tanya:{jp:"今日は暑くないですか。", romaji:"Kyou wa atsukunai desu ka.", id:"Hari ini tidak panas, ya?"}}},
    {bentuk:"〜かったです (lampau -i)", arti:"dulu ~ (sifat -i)", penjelasan:"Bentuk lampau kata sifat -i: ganti い jadi かった.",
     rumus:"Kata sifat-い (buang い) + かったです\n〜かったです / 〜くなかったです / 〜かったですか",
     contoh:[
       {jp:"昨日は楽しかったです。", romaji:"Kinou wa tanoshikatta desu.", id:"Kemarin menyenangkan."},
       {jp:"テストは難しかったです。", romaji:"Tesuto wa muzukashikatta desu.", id:"Tesnya sulit."}
     ],
     kalimat:{positif:{jp:"映画は面白かったです。", romaji:"Eiga wa omoshirokatta desu.", id:"Filmnya menarik."},
              negatif:{jp:"テストは難しくなかったです。", romaji:"Tesuto wa muzukashikunakatta desu.", id:"Tesnya tidak sulit."},
              tanya:{jp:"旅行は楽しかったですか。", romaji:"Ryokou wa tanoshikatta desu ka.", id:"Apakah perjalanannya menyenangkan?"}}},
    {bentuk:"〜な です (kata sifat -na)", arti:"~ (sifat -na)", penjelasan:"Kata sifat -na diikuti です untuk kalimat biasa, tanpa な di akhir kalimat.",
     rumus:"Kata sifat-な (tanpa な) + です\n〜です / 〜じゃないです / 〜ですか",
     contoh:[
       {jp:"この部屋は静かです。", romaji:"Kono heya wa shizuka desu.", id:"Kamar ini tenang."},
       {jp:"彼女はきれいです。", romaji:"Kanojo wa kirei desu.", id:"Dia cantik."}
     ],
     kalimat:{positif:{jp:"この町はにぎやかです。", romaji:"Kono machi wa nigiyaka desu.", id:"Kota ini ramai."},
              negatif:{jp:"彼は暇じゃないです。", romaji:"Kare wa hima janai desu.", id:"Dia tidak punya waktu luang."},
              tanya:{jp:"あなたの部屋はきれいですか。", romaji:"Anata no heya wa kirei desu ka.", id:"Apakah kamarmu rapi?"}}},
    {bentuk:"〜じゃないです (negatif -na)", arti:"tidak ~ (sifat -na)", penjelasan:"Bentuk negatif kata sifat -na, mirip kata benda.",
     rumus:"Kata sifat-な (tanpa な) + じゃないです\n〜じゃないです / 〜じゃないですか（sudah bentuk negatif）",
     contoh:[
       {jp:"ここは静かじゃないです。", romaji:"Koko wa shizuka janai desu.", id:"Di sini tidak tenang."},
       {jp:"彼は親切じゃないです。", romaji:"Kare wa shinsetsu janai desu.", id:"Dia tidak baik hati."}
     ],
     kalimat:{positif:{jp:"彼は元気じゃないです。", romaji:"Kare wa genki janai desu.", id:"Dia kelihatan kurang sehat."},
              negatif:null,
              tanya:{jp:"この町はにぎやかじゃないですか。", romaji:"Kono machi wa nigiyaka janai desu ka.", id:"Bukankah kota ini ramai?"}}}
  ]},

  {bab:5, judul:"Kata Benda: Penunjuk & Pertanyaan", pola:[
    {bentuk:"これ・それ・あれ", arti:"ini / itu (dekat lawan bicara) / itu (jauh)", penjelasan:"Kata ganti tunjuk untuk benda, tergantung jaraknya dari pembicara dan lawan bicara.",
     rumus:"これ／それ／あれ + は + predikat (berdiri sendiri, tanpa kata benda sesudahnya)",
     contoh:[
       {jp:"これは私の本です。", romaji:"Kore wa watashi no hon desu.", id:"Ini buku saya."},
       {jp:"あれは何ですか。", romaji:"Are wa nan desu ka.", id:"Itu (jauh) apa?"}
     ],
     kalimat:{positif:{jp:"それは私の傘です。", romaji:"Sore wa watashi no kasa desu.", id:"Itu payung saya."},
              negatif:{jp:"あれは学校じゃないです。", romaji:"Are wa gakkou janai desu.", id:"Itu (di sana) bukan sekolah."},
              tanya:{jp:"それは何ですか。", romaji:"Sore wa nan desu ka.", id:"Itu apa?"}}},
    {bentuk:"この・その・あの＋名詞", arti:"~ ini / itu / itu (+ kata benda)", penjelasan:"Bentuk yang langsung diikuti kata benda, berbeda dari これ dkk yang berdiri sendiri.",
     rumus:"この／その／あの + kata benda + は + predikat",
     contoh:[
       {jp:"この本は面白いです。", romaji:"Kono hon wa omoshiroi desu.", id:"Buku ini menarik."},
       {jp:"あの人は先生です。", romaji:"Ano hito wa sensei desu.", id:"Orang itu adalah guru."}
     ],
     kalimat:{positif:{jp:"その映画は面白いです。", romaji:"Sono eiga wa omoshiroi desu.", id:"Film itu menarik."},
              negatif:{jp:"この店は安くないです。", romaji:"Kono mise wa yasukunai desu.", id:"Toko ini tidak murah."},
              tanya:{jp:"あの建物は何ですか。", romaji:"Ano tatemono wa nan desu ka.", id:"Gedung itu apa?"}}},
    {bentuk:"ここ・そこ・あそこ", arti:"di sini / di situ / di sana", penjelasan:"Kata ganti tunjuk untuk tempat.",
     rumus:"ここ／そこ／あそこ + は／に + predikat",
     contoh:[
       {jp:"ここは学校です。", romaji:"Koko wa gakkou desu.", id:"Di sini adalah sekolah."},
       {jp:"トイレはあそこです。", romaji:"Toire wa asoko desu.", id:"Toilet ada di sana."}
     ],
     kalimat:{positif:{jp:"そこは郵便局です。", romaji:"Soko wa yuubinkyoku desu.", id:"Di situ kantor pos."},
              negatif:{jp:"ここは駅じゃないです。", romaji:"Koko wa eki janai desu.", id:"Di sini bukan stasiun."},
              tanya:{jp:"あそこに何がありますか。", romaji:"Asoko ni nani ga arimasu ka.", id:"Di sana ada apa?"}}},
    {bentuk:"何・誰・どこ・いつ", arti:"apa / siapa / di mana / kapan", penjelasan:"Kata tanya dasar.",
     rumus:"Kata tanya (何／誰／どこ／いつ) + ですか／ますか",
     contoh:[
       {jp:"これは何ですか。", romaji:"Kore wa nan desu ka.", id:"Ini apa?"},
       {jp:"誕生日はいつですか。", romaji:"Tanjoubi wa itsu desu ka.", id:"Kapan ulang tahunmu?"}
     ],
     kalimat:{positif:{jp:"彼は誰ですか。", romaji:"Kare wa dare desu ka.", id:"Dia siapa?"},
              negatif:null,
              tanya:null}},
    {bentuk:"どう・どうして", arti:"bagaimana / mengapa", penjelasan:"Kata tanya cara dan alasan.",
     rumus:"どう + ですか／ますか（bagaimana）／ どうして + kalimat ますか（mengapa）",
     contoh:[
       {jp:"この漢字はどう読みますか。", romaji:"Kono kanji wa dou yomimasu ka.", id:"Kanji ini dibaca bagaimana?"},
       {jp:"どうして遅れましたか。", romaji:"Doushite okuremashita ka.", id:"Mengapa terlambat?"}
     ],
     kalimat:{positif:{jp:"日本語の勉強はどうですか。", romaji:"Nihongo no benkyou wa dou desu ka.", id:"Bagaimana belajar bahasa Jepangnya?"},
              negatif:null,
              tanya:null}}
  ]},

  {bab:6, judul:"Ada・Punya & Posisi", pola:[
    {bentuk:"〜があります", arti:"ada ~ (benda/tak bernyawa)", penjelasan:"Menyatakan keberadaan benda mati.",
     rumus:"Tempat + に + kata benda + があります\n〜があります / 〜がありません / 〜がありますか",
     contoh:[
       {jp:"机の上に本があります。", romaji:"Tsukue no ue ni hon ga arimasu.", id:"Ada buku di atas meja."},
       {jp:"駅の近くに銀行があります。", romaji:"Eki no chikaku ni ginkou ga arimasu.", id:"Ada bank dekat stasiun."}
     ],
     kalimat:{positif:{jp:"部屋にテレビがあります。", romaji:"Heya ni terebi ga arimasu.", id:"Di kamar ada TV."},
              negatif:{jp:"冷蔵庫に牛乳がありません。", romaji:"Reizouko ni gyuunyuu ga arimasen.", id:"Di kulkas tidak ada susu."},
              tanya:{jp:"近くにコンビニがありますか。", romaji:"Chikaku ni konbini ga arimasu ka.", id:"Apakah ada minimarket di dekat sini?"}}},
    {bentuk:"〜がいます", arti:"ada ~ (makhluk hidup)", penjelasan:"Menyatakan keberadaan manusia/hewan.",
     rumus:"Tempat + に + orang/hewan + がいます\n〜がいます / 〜がいません / 〜がいますか",
     contoh:[
       {jp:"教室に学生がいます。", romaji:"Kyoushitsu ni gakusei ga imasu.", id:"Ada murid di kelas."},
       {jp:"庭に犬がいます。", romaji:"Niwa ni inu ga imasu.", id:"Ada anjing di halaman."}
     ],
     kalimat:{positif:{jp:"公園に子供がいます。", romaji:"Kouen ni kodomo ga imasu.", id:"Di taman ada anak-anak."},
              negatif:{jp:"教室に先生がいません。", romaji:"Kyoushitsu ni sensei ga imasen.", id:"Di kelas tidak ada guru."},
              tanya:{jp:"家に猫がいますか。", romaji:"Ie ni neko ga imasu ka.", id:"Apakah di rumah ada kucing?"}}},
    {bentuk:"〜は〜にあります／います", arti:"~ ada di ~", penjelasan:"Menyatakan lokasi suatu benda/makhluk hidup, dengan subjek yang sudah diketahui sebagai topik.",
     rumus:"Kata benda + は + tempat + にあります／います\n〜にあります / 〜にありません / 〜にありますか",
     contoh:[
       {jp:"トイレは2階にあります。", romaji:"Toire wa nikai ni arimasu.", id:"Toilet ada di lantai 2."},
       {jp:"先生は教室にいます。", romaji:"Sensei wa kyoushitsu ni imasu.", id:"Gurunya ada di kelas."}
     ],
     kalimat:{positif:{jp:"鍵は机の上にあります。", romaji:"Kagi wa tsukue no ue ni arimasu.", id:"Kuncinya ada di atas meja."},
              negatif:{jp:"母は家にいません。", romaji:"Haha wa ie ni imasen.", id:"Ibu tidak ada di rumah."},
              tanya:{jp:"銀行はどこにありますか。", romaji:"Ginkou wa doko ni arimasu ka.", id:"Banknya ada di mana?"}}},
    {bentuk:"〜や〜など", arti:"~ dan ~ dan lain-lain", penjelasan:"Menyebutkan beberapa contoh dari suatu kumpulan, tidak semuanya disebut.",
     rumus:"Kata benda + や + kata benda + など + が／を ...",
     contoh:[
       {jp:"机の上に本やペンなどがあります。", romaji:"Tsukue no ue ni hon ya pen nado ga arimasu.", id:"Di atas meja ada buku, pulpen, dan lain-lain."},
       {jp:"冷蔵庫に卵や野菜などがあります。", romaji:"Reizouko ni tamago ya yasai nado ga arimasu.", id:"Di kulkas ada telur, sayuran, dan lain-lain."}
     ],
     kalimat:{positif:{jp:"かばんの中に本やノートなどがあります。", romaji:"Kaban no naka ni hon ya nooto nado ga arimasu.", id:"Di dalam tas ada buku, buku catatan, dan lain-lain."},
              negatif:null,
              tanya:{jp:"冷蔵庫に卵や牛乳などがありますか。", romaji:"Reizouko ni tamago ya gyuunyuu nado ga arimasu ka.", id:"Apakah di kulkas ada telur, susu, dan lain-lain?"}}},
    {bentuk:"〜に〜があります／います (angka+counter)", arti:"ada ~ sejumlah ~ di ~", penjelasan:"Pola untuk menyatakan jumlah benda/orang di suatu tempat, memakai kata bantu bilangan (counter).",
     rumus:"Tempat + に + kata benda + が + angka + counter + あります／います",
     contoh:[
       {jp:"教室に学生が20人います。", romaji:"Kyoushitsu ni gakusei ga nijuunin imasu.", id:"Ada 20 murid di kelas."},
       {jp:"箱の中にりんごが3個あります。", romaji:"Hako no naka ni ringo ga sanko arimasu.", id:"Ada 3 buah apel di dalam kotak."}
     ],
     kalimat:{positif:{jp:"部屋に椅子が4つあります。", romaji:"Heya ni isu ga yottsu arimasu.", id:"Di kamar ada empat kursi."},
              negatif:null,
              tanya:{jp:"教室に机が10個ありますか。", romaji:"Kyoushitsu ni tsukue ga jukko arimasu ka.", id:"Apakah di kelas ada sepuluh meja?"}}}
  ]},

  {bab:7, judul:"Kata Kerja Bentuk Te Dasar", pola:[
    {bentuk:"〜てください", arti:"tolong lakukan ~", penjelasan:"Meminta seseorang melakukan sesuatu dengan sopan.",
     rumus:"Kata kerja bentuk-て + ください",
     contoh:[
       {jp:"ここに名前を書いてください。", romaji:"Koko ni namae o kaite kudasai.", id:"Tolong tulis nama di sini."},
       {jp:"少し待ってください。", romaji:"Sukoshi matte kudasai.", id:"Tolong tunggu sebentar."}
     ],
     kalimat:{positif:{jp:"窓を開けてください。", romaji:"Mado o akete kudasai.", id:"Tolong buka jendelanya."},
              negatif:null,
              tanya:null}},
    {bentuk:"〜ないでください", arti:"tolong jangan ~", penjelasan:"Meminta seseorang untuk tidak melakukan sesuatu.",
     rumus:"Kata kerja bentuk-ない + でください",
     contoh:[
       {jp:"ここで写真を撮らないでください。", romaji:"Koko de shashin o toranaide kudasai.", id:"Tolong jangan foto di sini."},
       {jp:"心配しないでください。", romaji:"Shinpai shinaide kudasai.", id:"Tolong jangan khawatir."}
     ],
     kalimat:{positif:{jp:"ここに車を止めないでください。", romaji:"Koko ni kuruma o tomenaide kudasai.", id:"Tolong jangan parkir mobil di sini."},
              negatif:null,
              tanya:null}},
    {bentuk:"〜ています (sedang/kebiasaan)", arti:"sedang ~ / biasa ~", penjelasan:"Menyatakan tindakan yang sedang berlangsung, atau kebiasaan/keadaan terus-menerus.",
     rumus:"Kata kerja bentuk-て + います\n〜ています / 〜ていません / 〜ていますか",
     contoh:[
       {jp:"今、ご飯を食べています。", romaji:"Ima, gohan o tabete imasu.", id:"Sekarang saya sedang makan."},
       {jp:"東京に住んでいます。", romaji:"Toukyou ni sunde imasu.", id:"Saya tinggal di Tokyo."}
     ],
     kalimat:{positif:{jp:"弟は今寝ています。", romaji:"Otouto wa ima nete imasu.", id:"Adik laki-laki saya sedang tidur sekarang."},
              negatif:{jp:"彼はまだ来ていません。", romaji:"Kare wa mada kite imasen.", id:"Dia belum datang."},
              tanya:{jp:"何をしていますか。", romaji:"Nani o shite imasu ka.", id:"Kamu sedang apa?"}}},
    {bentuk:"〜てから", arti:"setelah ~", penjelasan:"Menyatakan suatu tindakan dilakukan setelah tindakan lain selesai.",
     rumus:"Kata kerja bentuk-て + から、kalimat berikutnya",
     contoh:[
       {jp:"宿題をしてから、遊びます。", romaji:"Shukudai o shite kara, asobimasu.", id:"Setelah mengerjakan PR, saya bermain."},
       {jp:"手を洗ってから、食べます。", romaji:"Te o aratte kara, tabemasu.", id:"Setelah cuci tangan, saya makan."}
     ],
     kalimat:{positif:{jp:"ご飯を食べてから、散歩します。", romaji:"Gohan o tabete kara, sanpo shimasu.", id:"Setelah makan, saya jalan-jalan."},
              negatif:{jp:"ご飯を食べてから、すぐ寝ません。", romaji:"Gohan o tabete kara, sugu nemasen.", id:"Setelah makan, saya tidak langsung tidur."},
              tanya:{jp:"仕事が終わってから、何をしますか。", romaji:"Shigoto ga owatte kara, nani o shimasu ka.", id:"Setelah kerja selesai, kamu mau apa?"}}},
    {bentuk:"〜ましょう／〜ましょうか", arti:"ayo ~ / mau ~ kah?", penjelasan:"Mengajak melakukan sesuatu bersama, atau menawarkan bantuan.",
     rumus:"Batang kata kerja (bentuk-ます tanpa ます) + ましょう／ましょうか",
     contoh:[
       {jp:"一緒に行きましょう。", romaji:"Issho ni ikimashou.", id:"Ayo pergi bersama."},
       {jp:"手伝いましょうか。", romaji:"Tetsudaimashou ka.", id:"Mau saya bantu?"}
     ],
     kalimat:{positif:{jp:"明日一緒に勉強しましょう。", romaji:"Ashita issho ni benkyou shimashou.", id:"Ayo belajar bersama besok."},
              negatif:null,
              tanya:{jp:"窓を開けましょうか。", romaji:"Mado o akemashou ka.", id:"Mau saya bukakan jendelanya?"}}}
  ]},

  {bab:8, judul:"Keinginan & Ajakan", pola:[
    {bentuk:"〜たいです", arti:"ingin ~", penjelasan:"Menyatakan keinginan diri sendiri untuk melakukan sesuatu.",
     rumus:"Batang kata kerja (bentuk-ます tanpa ます) + たいです\n〜たいです / 〜たくないです / 〜たいですか",
     contoh:[
       {jp:"日本へ行きたいです。", romaji:"Nihon e ikitai desu.", id:"Saya ingin pergi ke Jepang."},
       {jp:"寿司が食べたいです。", romaji:"Sushi ga tabetai desu.", id:"Saya ingin makan sushi."}
     ],
     kalimat:{positif:{jp:"新しい自転車を買いたいです。", romaji:"Atarashii jitensha o kaitai desu.", id:"Saya ingin membeli sepeda baru."},
              negatif:{jp:"今日は働きたくないです。", romaji:"Kyou wa hatarakitakunai desu.", id:"Hari ini saya tidak ingin bekerja."},
              tanya:{jp:"何が食べたいですか。", romaji:"Nani ga tabetai desu ka.", id:"Kamu ingin makan apa?"}}},
    {bentuk:"〜ませんか", arti:"mau ~ tidak?", penjelasan:"Mengajak seseorang melakukan sesuatu dengan sopan.",
     rumus:"Batang kata kerja (bentuk-ます tanpa ます) + ませんか (ajakan sopan)",
     contoh:[
       {jp:"一緒に映画を見ませんか。", romaji:"Issho ni eiga o mimasen ka.", id:"Mau nonton film bersama tidak?"},
       {jp:"お茶を飲みませんか。", romaji:"Ocha o nomimasen ka.", id:"Mau minum teh tidak?"}
     ],
     kalimat:{positif:{jp:"一緒に昼ご飯を食べませんか。", romaji:"Issho ni hirugohan o tabemasen ka.", id:"Mau makan siang bersama tidak?"},
              negatif:null,
              tanya:null}},
    {bentuk:"〜がほしいです", arti:"ingin memiliki ~", penjelasan:"Menyatakan keinginan untuk memiliki suatu benda.",
     rumus:"Kata benda + がほしいです\n〜がほしいです / 〜がほしくないです / 〜がほしいですか",
     contoh:[
       {jp:"新しい靴がほしいです。", romaji:"Atarashii kutsu ga hoshii desu.", id:"Saya ingin sepatu baru."},
       {jp:"時間がほしいです。", romaji:"Jikan ga hoshii desu.", id:"Saya ingin punya waktu."}
     ],
     kalimat:{positif:{jp:"新しいパソコンがほしいです。", romaji:"Atarashii pasokon ga hoshii desu.", id:"Saya ingin komputer baru."},
              negatif:{jp:"今は何もほしくないです。", romaji:"Ima wa nani mo hoshikunai desu.", id:"Sekarang saya tidak ingin apa-apa."},
              tanya:{jp:"誕生日に何がほしいですか。", romaji:"Tanjoubi ni nani ga hoshii desu ka.", id:"Untuk ulang tahun, kamu ingin apa?"}}},
    {bentuk:"〜ながら", arti:"sambil ~", penjelasan:"Menyatakan dua tindakan dilakukan bersamaan oleh orang yang sama.",
     rumus:"Batang kata kerja (bentuk-ます tanpa ます) + ながら、kata kerja utama",
     contoh:[
       {jp:"音楽を聞きながら勉強します。", romaji:"Ongaku o kikinagara benkyou shimasu.", id:"Saya belajar sambil mendengarkan musik."},
       {jp:"歩きながら話しました。", romaji:"Arukinagara hanashimashita.", id:"Kami berbicara sambil berjalan."}
     ],
     kalimat:{positif:{jp:"テレビを見ながら晩ご飯を食べます。", romaji:"Terebi o minagara bangohan o tabemasu.", id:"Saya makan malam sambil menonton TV."},
              negatif:{jp:"テレビを見ながら勉強しません。", romaji:"Terebi o minagara benkyou shimasen.", id:"Saya tidak belajar sambil menonton TV."},
              tanya:{jp:"歌を歌いながら運転しますか。", romaji:"Uta o utainagara unten shimasu ka.", id:"Apakah kamu menyetir sambil bernyanyi?"}}},
    {bentuk:"〜でしょう (perkiraan dasar)", arti:"mungkin ~", penjelasan:"Menyatakan perkiraan sederhana tentang sesuatu.",
     rumus:"Kalimat biasa (kata benda / kata sifat / kata kerja) + でしょう\n〜でしょう / 〜ないでしょう / 〜でしょうか",
     contoh:[
       {jp:"明日は晴れでしょう。", romaji:"Ashita wa hare deshou.", id:"Besok mungkin cerah."},
       {jp:"彼は忙しいでしょう。", romaji:"Kare wa isogashii deshou.", id:"Dia mungkin sibuk."}
     ],
     kalimat:{positif:{jp:"明日は寒いでしょう。", romaji:"Ashita wa samui deshou.", id:"Besok mungkin dingin."},
              negatif:{jp:"今夜は雨が降らないでしょう。", romaji:"Konya wa ame ga furanai deshou.", id:"Malam ini mungkin tidak hujan."},
              tanya:{jp:"明日は晴れるでしょうか。", romaji:"Ashita wa hareru deshou ka.", id:"Apakah besok akan cerah, ya?"}}}
  ]},

  {bab:9, judul:"Kemampuan & Kewajiban Sederhana", pola:[
    {bentuk:"〜ことができます", arti:"bisa melakukan ~", penjelasan:"Menyatakan kemampuan melakukan sesuatu, dengan kata kerja bentuk kamus + ことができる.",
     rumus:"Kata kerja bentuk kamus + ことができます\n〜ことができます / 〜ことができません / 〜ことができますか",
     contoh:[
       {jp:"漢字を書くことができます。", romaji:"Kanji o kaku koto ga dekimasu.", id:"Saya bisa menulis kanji."},
       {jp:"泳ぐことができません。", romaji:"Oyogu koto ga dekimasen.", id:"Saya tidak bisa berenang."}
     ],
     kalimat:{positif:{jp:"ピアノを弾くことができます。", romaji:"Piano o hiku koto ga dekimasu.", id:"Saya bisa bermain piano."},
              negatif:{jp:"車を運転することができません。", romaji:"Kuruma o unten suru koto ga dekimasen.", id:"Saya tidak bisa menyetir mobil."},
              tanya:{jp:"日本語を話すことができますか。", romaji:"Nihongo o hanasu koto ga dekimasu ka.", id:"Bisakah kamu berbicara bahasa Jepang?"}}},
    {bentuk:"〜なければなりません", arti:"harus melakukan ~", penjelasan:"Menyatakan kewajiban melakukan sesuatu (bentuk dasar, lebih lengkap di level N4).",
     rumus:"Kata kerja bentuk-ない (buang い) + ければなりません\n〜なければなりません / 〜なければなりませんか",
     contoh:[
       {jp:"宿題をしなければなりません。", romaji:"Shukudai o shinakereba narimasen.", id:"Saya harus mengerjakan PR."},
       {jp:"毎日学校へ行かなければなりません。", romaji:"Mainichi gakkou e ikanakereba narimasen.", id:"Saya harus pergi ke sekolah setiap hari."}
     ],
     kalimat:{positif:{jp:"薬を飲まなければなりません。", romaji:"Kusuri o nomanakereba narimasen.", id:"Saya harus minum obat."},
              negatif:null,
              tanya:{jp:"明日早く起きなければなりませんか。", romaji:"Ashita hayaku okinakereba narimasen ka.", id:"Apakah besok harus bangun pagi?"}}},
    {bentuk:"〜前に", arti:"sebelum ~", penjelasan:"Menyatakan sesuatu terjadi sebelum tindakan lain.",
     rumus:"Kata kerja bentuk kamus + 前に、kalimat berikutnya (kata benda + の前に)",
     contoh:[
       {jp:"寝る前に歯を磨きます。", romaji:"Neru mae ni ha o migakimasu.", id:"Saya menggosok gigi sebelum tidur."},
       {jp:"食べる前に手を洗います。", romaji:"Taberu mae ni te o araimasu.", id:"Saya cuci tangan sebelum makan."}
     ],
     kalimat:{positif:{jp:"学校へ行く前に朝ご飯を食べます。", romaji:"Gakkou e iku mae ni asagohan o tabemasu.", id:"Sebelum pergi ke sekolah, saya sarapan."},
              negatif:{jp:"寝る前にテレビを見ません。", romaji:"Neru mae ni terebi o mimasen.", id:"Sebelum tidur, saya tidak menonton TV."},
              tanya:{jp:"寝る前に何をしますか。", romaji:"Neru mae ni nani o shimasu ka.", id:"Kamu melakukan apa sebelum tidur?"}}},
    {bentuk:"〜た後で", arti:"setelah ~", penjelasan:"Menyatakan sesuatu terjadi setelah tindakan lain selesai, memakai bentuk lampau (た形).",
     rumus:"Kata kerja bentuk-た + 後で、kalimat berikutnya",
     contoh:[
       {jp:"晩ご飯を食べた後で、テレビを見ます。", romaji:"Bangohan o tabeta ato de, terebi o mimasu.", id:"Setelah makan malam, saya menonton TV."},
       {jp:"勉強した後で、寝ます。", romaji:"Benkyou shita ato de, nemasu.", id:"Setelah belajar, saya tidur."}
     ],
     kalimat:{positif:{jp:"映画を見た後で、喫茶店へ行きます。", romaji:"Eiga o mita ato de, kissaten e ikimasu.", id:"Setelah menonton film, saya pergi ke kafe."},
              negatif:{jp:"勉強した後で、ゲームをしません。", romaji:"Benkyou shita ato de, geemu o shimasen.", id:"Setelah belajar, saya tidak bermain game."},
              tanya:{jp:"仕事をした後で、何をしますか。", romaji:"Shigoto o shita ato de, nani o shimasu ka.", id:"Setelah bekerja, kamu melakukan apa?"}}},
    {bentuk:"〜とき", arti:"waktu/saat ~", penjelasan:"Menyatakan waktu terjadinya sesuatu, bisa diikuti kata kerja, kata sifat, atau kata benda.",
     rumus:"Kata kerja bentuk kamus／た・kata sifat-い／な・kata benda + の + とき、kalimat berikutnya",
     contoh:[
       {jp:"日本へ行くとき、パスポートが要ります。", romaji:"Nihon e iku toki, pasupooto ga irimasu.", id:"Saat pergi ke Jepang, perlu paspor."},
       {jp:"子供のとき、よく公園で遊びました。", romaji:"Kodomo no toki, yoku kouen de asobimashita.", id:"Waktu kecil, saya sering bermain di taman."}
     ],
     kalimat:{positif:{jp:"暇なとき、音楽を聞きます。", romaji:"Hima na toki, ongaku o kikimasu.", id:"Saat luang, saya mendengarkan musik."},
              negatif:{jp:"雨のとき、散歩しません。", romaji:"Ame no toki, sanpo shimasen.", id:"Saat hujan, saya tidak jalan-jalan."},
              tanya:{jp:"暇なとき、何をしますか。", romaji:"Hima na toki, nani o shimasu ka.", id:"Saat luang, kamu biasanya apa?"}}}
  ]},

  {bab:10, judul:"Perbandingan & Pilihan Dasar", pola:[
    {bentuk:"〜より〜のほうが", arti:"lebih ~ daripada ~", penjelasan:"Pola dasar untuk membandingkan dua hal (versi sederhana, diperdalam lagi di N4).",
     rumus:"A + より + B + のほうが + kata sifat／好きです",
     contoh:[
       {jp:"猫より犬のほうが好きです。", romaji:"Neko yori inu no hou ga suki desu.", id:"Saya lebih suka anjing daripada kucing."},
       {jp:"今日より明日のほうが忙しいです。", romaji:"Kyou yori ashita no hou ga isogashii desu.", id:"Besok lebih sibuk daripada hari ini."}
     ],
     kalimat:{positif:{jp:"電車よりバスのほうが安いです。", romaji:"Densha yori basu no hou ga yasui desu.", id:"Bus lebih murah daripada kereta."},
              negatif:null,
              tanya:{jp:"コーヒーより紅茶のほうが好きですか。", romaji:"Koohii yori koucha no hou ga suki desu ka.", id:"Apakah kamu lebih suka teh daripada kopi?"}}},
    {bentuk:"〜と〜とどちらが〜", arti:"mana yang lebih ~, ~ atau ~?", penjelasan:"Menanyakan perbandingan antara dua pilihan.",
     rumus:"A + と + B + とどちらが + kata sifat／好きですか",
     contoh:[
       {jp:"コーヒーと紅茶とどちらが好きですか。", romaji:"Koohii to koucha to dochira ga suki desu ka.", id:"Suka mana, kopi atau teh?"},
       {jp:"バスと電車とどちらが速いですか。", romaji:"Basu to densha to dochira ga hayai desu ka.", id:"Mana yang lebih cepat, bus atau kereta?"}
     ],
     kalimat:{positif:{jp:"りんごとみかんとどちらが好きですか。", romaji:"Ringo to mikan to dochira ga suki desu ka.", id:"Suka mana, apel atau jeruk?"},
              negatif:null,
              tanya:null}},
    {bentuk:"〜の中で〜が一番", arti:"di antara ~, yang paling ~ adalah ~", penjelasan:"Menyatakan superlatif (paling) di antara beberapa pilihan.",
     rumus:"Kelompok + の中で + kata benda + が一番 + kata sifat／好きです",
     contoh:[
       {jp:"果物の中でバナナが一番好きです。", romaji:"Kudamono no naka de banana ga ichiban suki desu.", id:"Di antara buah-buahan, saya paling suka pisang."},
       {jp:"家族の中で父が一番背が高いです。", romaji:"Kazoku no naka de chichi ga ichiban se ga takai desu.", id:"Di antara keluarga, ayah yang paling tinggi."}
     ],
     kalimat:{positif:{jp:"スポーツの中でサッカーが一番好きです。", romaji:"Supootsu no naka de sakkaa ga ichiban suki desu.", id:"Di antara olahraga, saya paling suka sepak bola."},
              negatif:null,
              tanya:{jp:"食べ物の中で何が一番好きですか。", romaji:"Tabemono no naka de nani ga ichiban suki desu ka.", id:"Di antara makanan, apa yang paling kamu suka?"}}},
    {bentuk:"〜ので (dasar)", arti:"karena ~", penjelasan:"Menyatakan alasan secara sederhana (versi lengkap dipelajari lagi di N4).",
     rumus:"Kalimat biasa (kata benda / kata sifat-な + な) + ので、kalimat berikutnya",
     contoh:[
       {jp:"雨が降っているので、傘を持って行きます。", romaji:"Ame ga futte iru node, kasa o motte ikimasu.", id:"Karena sedang hujan, saya membawa payung."},
       {jp:"暑いので、窓を開けます。", romaji:"Atsui node, mado o akemasu.", id:"Karena panas, saya buka jendela."}
     ],
     kalimat:{positif:{jp:"雪が降っているので、電車が遅れています。", romaji:"Yuki ga futte iru node, densha ga okurete imasu.", id:"Karena salju turun, kereta terlambat."},
              negatif:{jp:"忙しいので、パーティーへ行きません。", romaji:"Isogashii node, paatii e ikimasen.", id:"Karena sibuk, saya tidak pergi ke pesta."},
              tanya:{jp:"頭が痛いので、少し休んでもいいですか。", romaji:"Atama ga itai node, sukoshi yasunde mo ii desu ka.", id:"Karena sakit kepala, bolehkah saya istirahat sebentar?"}}},
    {bentuk:"〜から (alasan dasar)", arti:"karena ~", penjelasan:"Bentuk alasan paling umum di level dasar, sering diikuti ajakan/perintah/keputusan.",
     rumus:"Kalimat biasa + から、kalimat berikutnya",
     contoh:[
       {jp:"疲れたから、休みます。", romaji:"Tsukareta kara, yasumimasu.", id:"Karena lelah, saya istirahat."},
       {jp:"時間がないから、急ぎましょう。", romaji:"Jikan ga nai kara, isogimashou.", id:"Karena tidak ada waktu, ayo bergegas."}
     ],
     kalimat:{positif:{jp:"寒いから、コートを着ます。", romaji:"Samui kara, kooto o kimasu.", id:"Karena dingin, saya memakai mantel."},
              negatif:{jp:"疲れたから、今日は勉強しません。", romaji:"Tsukareta kara, kyou wa benkyou shimasen.", id:"Karena lelah, hari ini saya tidak belajar."},
              tanya:{jp:"雨が降っているから、家で映画を見ませんか。", romaji:"Ame ga futte iru kara, ie de eiga o mimasen ka.", id:"Karena hujan, bagaimana kalau nonton film di rumah?"}}}
  ]}
];
