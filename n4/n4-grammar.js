// ===================================================================
// Qategori Nihongo - Materi Bunpou (文法) JLPT N4
// window.N4_GRAMMAR: array bab, tiap bab punya beberapa pola.
// ===================================================================
window.N4_GRAMMAR = [

  {bab:1, judul:"Bentuk Te Lanjutan", pola:[
    {bentuk:"〜ておく", arti:"melakukan ~ sebagai persiapan", penjelasan:"Menyatakan suatu tindakan dilakukan sebelumnya untuk persiapan atau supaya kondisinya tetap begitu.",
     rumus:"Kata kerja bentuk-て + おく\n〜ておきます / 〜ておきません / 〜ておきますか",
     contoh:[
       {jp:"旅行の前に切符を買っておきます。", romaji:"Ryokou no mae ni kippu o katte okimasu.", id:"Sebelum bepergian, saya beli tiket dulu (untuk persiapan)."},
       {jp:"ドアを開けておいてください。", romaji:"Doa o akete oite kudasai.", id:"Tolong biarkan pintunya terbuka."}
     ],
     kalimat:{positif:{jp:"明日の会議のために、資料を印刷しておきます。", romaji:"Ashita no kaigi no tame ni, shiryou o insatsu shite okimasu.", id:"Demi rapat besok, saya mencetak dokumennya dulu."},
              negatif:{jp:"窓は閉めておきません。開けておきます。", romaji:"Mado wa shimete okimasen. Akete okimasu.", id:"Jendelanya tidak saya tutup; saya biarkan terbuka."},
              tanya:{jp:"パーティーの前に、部屋を掃除しておきますか。", romaji:"Paatii no mae ni, heya o souji shite okimasu ka.", id:"Sebelum pesta, apakah kamarnya akan dibersihkan dulu?"}}},
    {bentuk:"〜てしまう", arti:"terlanjur/selesai melakukan ~ (kadang menyesal)", penjelasan:"Menyatakan sesuatu selesai total, atau terjadi tanpa sengaja/disesalkan.",
     rumus:"Kata kerja bentuk-て + しまう\n〜てしまいます / 〜てしまいません / 〜てしまいますか",
     contoh:[
       {jp:"宿題をもう終わってしまいました。", romaji:"Shukudai o mou owatte shimaimashita.", id:"PR saya sudah selesai semuanya."},
       {jp:"電車の中で寝てしまいました。", romaji:"Densha no naka de nete shimaimashita.", id:"Saya tanpa sadar tertidur di kereta."}
     ],
     kalimat:{positif:{jp:"彼はケーキを全部食べてしまいました。", romaji:"Kare wa keeki o zenbu tabete shimaimashita.", id:"Dia menghabiskan seluruh kuenya."},
              negatif:null,
              tanya:{jp:"もうレポートを書いてしまいましたか。", romaji:"Mou repooto o kaite shimaimashita ka.", id:"Apakah laporannya sudah selesai ditulis?"}}},
    {bentuk:"〜てみる", arti:"mencoba melakukan ~", penjelasan:"Menyatakan mencoba melakukan sesuatu untuk melihat hasilnya.",
     rumus:"Kata kerja bentuk-て + みる\n〜てみます / 〜てみません / 〜てみますか",
     contoh:[
       {jp:"この服を着てみてもいいですか。", romaji:"Kono fuku o kite mite mo ii desu ka.", id:"Boleh saya coba pakai baju ini?"},
       {jp:"一度富士山に登ってみたいです。", romaji:"Ichido Fujisan ni nobotte mitai desu.", id:"Saya ingin coba naik Gunung Fuji sekali."}
     ],
     kalimat:{positif:{jp:"新しい店のラーメンを食べてみます。", romaji:"Atarashii mise no raamen o tabete mimasu.", id:"Saya akan mencoba makan ramen di toko baru itu."},
              negatif:null,
              tanya:{jp:"この新しいアプリを使ってみますか。", romaji:"Kono atarashii apuri o tsukatte mimasu ka.", id:"Mau mencoba memakai aplikasi baru ini?"}}},
    {bentuk:"〜てくる / 〜ていく", arti:"terjadi menuju ke sini / menuju ke sana (perubahan bertahap)", penjelasan:"てくる = perubahan yang mendekat/menuju sekarang; ていく = perubahan yang berlanjut ke depan.",
     rumus:"Kata kerja bentuk-て + くる (perubahan menuju sekarang) / Kata kerja bentuk-て + いく (perubahan berlanjut ke depan)\n〜てきます / 〜ていきます",
     contoh:[
       {jp:"だんだん暖かくなってきました。", romaji:"Dandan atatakaku natte kimashita.", id:"Cuaca semakin lama semakin hangat (menuju sekarang)."},
       {jp:"これからも日本語を勉強していきます。", romaji:"Korekara mo nihongo o benkyou shite ikimasu.", id:"Saya akan terus belajar bahasa Jepang ke depannya."}
     ],
     kalimat:{positif:{jp:"最近、この町は人が増えてきました。", romaji:"Saikin, kono machi wa hito ga fuete kimashita.", id:"Akhir-akhir ini, orang di kota ini makin bertambah."},
              negatif:null,
              tanya:{jp:"これから人口は減っていきますか。", romaji:"Korekara jinkou wa hette ikimasu ka.", id:"Apakah populasinya akan terus berkurang mulai sekarang?"}}},
    {bentuk:"〜てある", arti:"sudah dalam keadaan ~ (hasil persiapan)", penjelasan:"Menyatakan hasil dari suatu tindakan yang sengaja dilakukan dan masih berlaku sekarang.",
     rumus:"Kata kerja transitif bentuk-て + ある\n〜てあります / 〜てありません / 〜てありますか",
     contoh:[
       {jp:"壁に絵が飾ってあります。", romaji:"Kabe ni e ga kazatte arimasu.", id:"Ada lukisan yang dipajang di dinding."},
       {jp:"もう予約してあります。", romaji:"Mou yoyaku shite arimasu.", id:"Sudah dipesan/dibooking sebelumnya."}
     ],
     kalimat:{positif:{jp:"テーブルの上に手紙が置いてあります。", romaji:"Teeburu no ue ni tegami ga oite arimasu.", id:"Ada surat yang diletakkan di atas meja."},
              negatif:{jp:"会議の資料はまだ用意してありません。", romaji:"Kaigi no shiryou wa mada youi shite arimasen.", id:"Dokumen rapatnya belum disiapkan."},
              tanya:{jp:"ドアには鍵がかけてありますか。", romaji:"Doa ni wa kagi ga kakete arimasu ka.", id:"Apakah pintunya sudah dikunci?"}}}
  ]},

  {bab:2, judul:"Kemampuan, Izin & Larangan", pola:[
    {bentuk:"〜られる (kanoukei)", arti:"bisa melakukan ~", penjelasan:"Bentuk potensial kata kerja, menyatakan kemampuan melakukan sesuatu.",
     rumus:"Bentuk potensial kata kerja (読む→読める、食べる→食べられる、する→できる、来る→来られる)\n〜ます / 〜ません / 〜ますか (dari bentuk potensial)",
     contoh:[
       {jp:"漢字が少し読めます。", romaji:"Kanji ga sukoshi yomemasu.", id:"Saya bisa membaca kanji sedikit."},
       {jp:"辛い物が食べられません。", romaji:"Karai mono ga taberaremasen.", id:"Saya tidak bisa makan yang pedas."}
     ],
     kalimat:{positif:{jp:"妹はピアノが弾けます。", romaji:"Imouto wa piano ga hikemasu.", id:"Adik perempuan saya bisa bermain piano."},
              negatif:{jp:"彼は泳げません。", romaji:"Kare wa oyogemasen.", id:"Dia tidak bisa berenang."},
              tanya:{jp:"明日、早く来られますか。", romaji:"Ashita, hayaku koraremasu ka.", id:"Besok, bisakah datang lebih awal?"}}},
    {bentuk:"〜てもいい", arti:"boleh melakukan ~", penjelasan:"Memberi atau meminta izin untuk melakukan sesuatu.",
     rumus:"Kata kerja bentuk-て + もいい\n〜てもいいです / 〜てもいいですか (negatifnya memakai 〜てはいけない)",
     contoh:[
       {jp:"ここに座ってもいいですか。", romaji:"Koko ni suwatte mo ii desu ka.", id:"Boleh saya duduk di sini?"},
       {jp:"写真を撮ってもいいです。", romaji:"Shashin o totte mo ii desu.", id:"Boleh mengambil foto."}
     ],
     kalimat:{positif:{jp:"この辞書を使ってもいいです。", romaji:"Kono jisho o tsukatte mo ii desu.", id:"Boleh memakai kamus ini."},
              negatif:null,
              tanya:{jp:"窓を開けてもいいですか。", romaji:"Mado o akete mo ii desu ka.", id:"Bolehkah saya membuka jendela?"}}},
    {bentuk:"〜てはいけない", arti:"tidak boleh melakukan ~", penjelasan:"Menyatakan larangan yang cukup tegas.",
     rumus:"Kata kerja bentuk-て + はいけない\n〜てはいけません (larangan; tidak ada bentuk negatif/tanya yang wajar)",
     contoh:[
       {jp:"ここでたばこを吸ってはいけません。", romaji:"Koko de tabako o sutte wa ikemasen.", id:"Tidak boleh merokok di sini."},
       {jp:"授業中に携帯電話を使ってはいけません。", romaji:"Jugyouchuu ni keitaidenwa o tsukatte wa ikemasen.", id:"Tidak boleh pakai HP saat pelajaran."}
     ],
     kalimat:{positif:{jp:"図書館で大きい声で話してはいけません。", romaji:"Toshokan de ookii koe de hanashite wa ikemasen.", id:"Tidak boleh berbicara dengan suara keras di perpustakaan."},
              negatif:null,
              tanya:null}},
    {bentuk:"〜なくてもいい", arti:"tidak perlu melakukan ~", penjelasan:"Menyatakan sesuatu tidak wajib dilakukan.",
     rumus:"Kata kerja bentuk-ない → 〜なくて + もいい\n〜なくてもいいです / 〜なくてもいいですか",
     contoh:[
       {jp:"明日は来なくてもいいです。", romaji:"Ashita wa konakute mo ii desu.", id:"Besok tidak perlu datang."},
       {jp:"心配しなくてもいいですよ。", romaji:"Shinpai shinakute mo ii desu yo.", id:"Tidak perlu khawatir lho."}
     ],
     kalimat:{positif:{jp:"名前は書かなくてもいいです。", romaji:"Namae wa kakanakute mo ii desu.", id:"Namanya tidak perlu ditulis."},
              negatif:null,
              tanya:{jp:"明日は制服を着なくてもいいですか。", romaji:"Ashita wa seifuku o kinakute mo ii desu ka.", id:"Besok apakah tidak perlu memakai seragam?"}}},
    {bentuk:"〜なければならない", arti:"harus melakukan ~", penjelasan:"Menyatakan kewajiban atau keharusan.",
     rumus:"Kata kerja bentuk-ない → 〜なければ + ならない\n〜なければなりません / 〜なければなりませんか (negatifnya memakai 〜なくてもいい)",
     contoh:[
       {jp:"毎日薬を飲まなければなりません。", romaji:"Mainichi kusuri o nomanakereba narimasen.", id:"Harus minum obat setiap hari."},
       {jp:"レポートを明日までに出さなければなりません。", romaji:"Repooto o ashita made ni dasanakereba narimasen.", id:"Laporan harus dikumpulkan sebelum besok."}
     ],
     kalimat:{positif:{jp:"明日までにビザを更新しなければなりません。", romaji:"Ashita made ni biza o koushin shinakereba narimasen.", id:"Saya harus memperpanjang visa sebelum besok."},
              negatif:null,
              tanya:{jp:"この書類にも名前を書かなければなりませんか。", romaji:"Kono shorui ni mo namae o kakanakereba narimasen ka.", id:"Apakah di dokumen ini juga harus menulis nama?"}}}
  ]},

  {bab:3, judul:"Keinginan, Rencana & Tujuan", pola:[
    {bentuk:"〜たい / 〜たがる", arti:"ingin melakukan ~ (diri sendiri / orang lain)", penjelasan:"たい dipakai untuk keinginan diri sendiri, たがる untuk menyatakan keinginan orang lain yang terlihat dari luar.",
     rumus:"Kata kerja bentuk-ます (buang ます) + たい (diri sendiri) / + たがる (orang lain)\n〜たいです / 〜たくありません / 〜たいですか",
     contoh:[
       {jp:"温泉に行きたいです。", romaji:"Onsen ni ikitai desu.", id:"Saya ingin pergi ke onsen."},
       {jp:"弟はゲームを買いたがっています。", romaji:"Otouto wa geemu o kaitagatte imasu.", id:"Adik laki-laki saya ingin membeli game."}
     ],
     kalimat:{positif:{jp:"週末、映画を見たいです。", romaji:"Shuumatsu, eiga o mitai desu.", id:"Akhir pekan ini saya ingin menonton film."},
              negatif:{jp:"今日は疲れたので、どこへも行きたくありません。", romaji:"Kyou wa tsukareta node, doko e mo ikitaku arimasen.", id:"Karena hari ini lelah, saya tidak ingin pergi ke mana pun."},
              tanya:{jp:"何を食べたいですか。", romaji:"Nani o tabetai desu ka.", id:"Mau makan apa?"}}},
    {bentuk:"〜つもりだ", arti:"berniat/berencana melakukan ~", penjelasan:"Menyatakan niat atau rencana pribadi yang sudah dipikirkan.",
     rumus:"Kata kerja bentuk kamus / bentuk-ない + つもりだ\n〜つもりです / 〜ないつもりです / 〜つもりですか",
     contoh:[
       {jp:"来年国へ帰るつもりです。", romaji:"Rainen kuni e kaeru tsumori desu.", id:"Tahun depan saya berencana pulang ke negara sendiri."},
       {jp:"今度の休みは何もしないつもりです。", romaji:"Kondo no yasumi wa nani mo shinai tsumori desu.", id:"Liburan kali ini saya berencana tidak melakukan apa-apa."}
     ],
     kalimat:{positif:{jp:"来年、日本語能力試験を受けるつもりです。", romaji:"Rainen, Nihongo Nouryoku Shiken o ukeru tsumori desu.", id:"Tahun depan saya berencana mengikuti ujian kemampuan bahasa Jepang."},
              negatif:{jp:"今日はお酒を飲まないつもりです。", romaji:"Kyou wa osake o nomanai tsumori desu.", id:"Hari ini saya berniat tidak minum alkohol."},
              tanya:{jp:"卒業したら、どうするつもりですか。", romaji:"Sotsugyou shitara, dou suru tsumori desu ka.", id:"Setelah lulus, kamu berencana bagaimana?"}}},
    {bentuk:"〜(よ)うと思う", arti:"berpikir akan melakukan ~", penjelasan:"Menyatakan niat/keputusan yang baru dipikirkan, lebih santai dari つもり.",
     rumus:"Kata kerja bentuk kehendak 〜(よ)う + と思う\n〜(よ)うと思います / 〜(よ)うと思っていますか",
     contoh:[
       {jp:"来月引っ越そうと思います。", romaji:"Raigetsu hikkosou to omoimasu.", id:"Saya berpikir akan pindah rumah bulan depan."},
       {jp:"週末は家で休もうと思います。", romaji:"Shuumatsu wa ie de yasumou to omoimasu.", id:"Akhir pekan saya berpikir akan istirahat di rumah."}
     ],
     kalimat:{positif:{jp:"明日から毎日走ろうと思います。", romaji:"Ashita kara mainichi hashirou to omoimasu.", id:"Mulai besok saya berpikir akan lari setiap hari."},
              negatif:null,
              tanya:{jp:"卒業後はどうしようと思っていますか。", romaji:"Sotsugyougo wa dou shiyou to omotte imasu ka.", id:"Setelah lulus, kamu berpikir akan bagaimana?"}}},
    {bentuk:"〜ために", arti:"demi/untuk tujuan ~", penjelasan:"Menyatakan tujuan dari suatu tindakan.",
     rumus:"Kata kerja bentuk kamus + ために / Kata benda + のために\nDiletakkan sebelum kalimat utama yang menunjukkan usaha untuk mencapai tujuan itu",
     contoh:[
       {jp:"健康のために毎朝走っています。", romaji:"Kenkou no tame ni maiasa hashitte imasu.", id:"Demi kesehatan, saya lari setiap pagi."},
       {jp:"日本で働くために日本語を勉強しています。", romaji:"Nihon de hataraku tame ni nihongo o benkyou shite imasu.", id:"Saya belajar bahasa Jepang untuk bisa bekerja di Jepang."}
     ],
     kalimat:{positif:{jp:"車を買うために、お金をためています。", romaji:"Kuruma o kau tame ni, okane o tamete imasu.", id:"Saya menabung uang untuk membeli mobil."},
              negatif:null,
              tanya:{jp:"何のために日本語を勉強していますか。", romaji:"Nan no tame ni nihongo o benkyou shite imasu ka.", id:"Untuk apa kamu belajar bahasa Jepang?"}}},
    {bentuk:"〜予定だ", arti:"dijadwalkan/direncanakan ~", penjelasan:"Menyatakan jadwal atau rencana yang lebih resmi/pasti.",
     rumus:"Kata kerja bentuk kamus + 予定だ / Kata benda + の予定だ\n〜予定です / 〜予定はありません / 〜予定ですか",
     contoh:[
       {jp:"会議は3時に始まる予定です。", romaji:"Kaigi wa sanji ni hajimaru yotei desu.", id:"Rapat dijadwalkan dimulai jam 3."},
       {jp:"来週出張する予定です。", romaji:"Raishuu shucchou suru yotei desu.", id:"Minggu depan dijadwalkan dinas luar kota."}
     ],
     kalimat:{positif:{jp:"来月、新しい店が開店する予定です。", romaji:"Raigetsu, atarashii mise ga kaiten suru yotei desu.", id:"Bulan depan, toko baru dijadwalkan dibuka."},
              negatif:{jp:"明日は会議をする予定はありません。", romaji:"Ashita wa kaigi o suru yotei wa arimasen.", id:"Besok tidak ada jadwal rapat."},
              tanya:{jp:"電車は何時に出発する予定ですか。", romaji:"Densha wa nanji ni shuppatsu suru yotei desu ka.", id:"Keretanya dijadwalkan berangkat jam berapa?"}}}
  ]},

  {bab:4, judul:"Perkiraan & Dugaan", pola:[
    {bentuk:"〜でしょう", arti:"mungkin ~, kan?", penjelasan:"Menyatakan perkiraan atau meminta konfirmasi dengan sopan.",
     rumus:"Kata kerja/kata sifat bentuk biasa + でしょう / Kata benda・kata sifat-な + でしょう\n〜でしょう / 〜ないでしょう / 〜でしょうか",
     contoh:[
       {jp:"明日は晴れるでしょう。", romaji:"Ashita wa hareru deshou.", id:"Besok mungkin cerah."},
       {jp:"これでいいでしょうか。", romaji:"Kore de ii deshou ka.", id:"Apakah ini sudah benar ya?"}
     ],
     kalimat:{positif:{jp:"彼はもう家に着いたでしょう。", romaji:"Kare wa mou ie ni tsuita deshou.", id:"Dia mungkin sudah sampai di rumah."},
              negatif:{jp:"明日は雨が降らないでしょう。", romaji:"Ashita wa ame ga furanai deshou.", id:"Besok mungkin tidak hujan."},
              tanya:{jp:"田中さんは来るでしょうか。", romaji:"Tanaka-san wa kuru deshou ka.", id:"Apakah Tanaka akan datang ya?"}}},
    {bentuk:"〜かもしれない", arti:"mungkin/bisa jadi ~", penjelasan:"Menyatakan kemungkinan dengan tingkat keyakinan yang lebih rendah dari でしょう.",
     rumus:"Kata kerja/kata sifat bentuk biasa + かもしれない / Kata benda・kata sifat-な + かもしれない\n〜かもしれません / 〜ないかもしれません",
     contoh:[
       {jp:"明日雨が降るかもしれません。", romaji:"Ashita ame ga furu kamoshiremasen.", id:"Besok mungkin hujan."},
       {jp:"彼はまだ知らないかもしれません。", romaji:"Kare wa mada shiranai kamoshiremasen.", id:"Dia mungkin belum tahu."}
     ],
     kalimat:{positif:{jp:"電車が遅れるかもしれません。", romaji:"Densha ga okureru kamoshiremasen.", id:"Keretanya mungkin terlambat."},
              negatif:{jp:"彼は来ないかもしれません。", romaji:"Kare wa konai kamoshiremasen.", id:"Dia mungkin tidak datang."},
              tanya:null}},
    {bentuk:"〜はずだ", arti:"seharusnya ~", penjelasan:"Menyatakan keyakinan kuat berdasarkan alasan/informasi yang logis.",
     rumus:"Kata kerja/kata sifat bentuk biasa + はずだ / Kata benda・kata sifat-な + のはずだ\n〜はずです / 〜ないはずです",
     contoh:[
       {jp:"彼はもう着いているはずです。", romaji:"Kare wa mou tsuite iru hazu desu.", id:"Dia seharusnya sudah tiba."},
       {jp:"今日は休みのはずです。", romaji:"Kyou wa yasumi no hazu desu.", id:"Hari ini seharusnya libur."}
     ],
     kalimat:{positif:{jp:"荷物はもう届いたはずです。", romaji:"Nimotsu wa mou todoita hazu desu.", id:"Paketnya seharusnya sudah sampai."},
              negatif:{jp:"部屋に誰もいないはずです。", romaji:"Heya ni dare mo inai hazu desu.", id:"Seharusnya tidak ada siapa pun di kamar."},
              tanya:null}},
    {bentuk:"〜そうだ (様態)", arti:"kelihatannya ~ (dari penampilan)", penjelasan:"Menyatakan dugaan berdasarkan apa yang terlihat langsung.",
     rumus:"Kata kerja bentuk-ます (buang ます) + そうだ / Kata sifat-い (buang い) + そうだ / Kata sifat-な + そうだ\n〜そうです / 〜なさそうです / 〜そうですか (いい→よさそう)",
     contoh:[
       {jp:"このケーキは美味しそうです。", romaji:"Kono keeki wa oishisou desu.", id:"Kue ini kelihatannya enak."},
       {jp:"雨が降りそうです。", romaji:"Ame ga furisou desu.", id:"Kelihatannya akan turun hujan."}
     ],
     kalimat:{positif:{jp:"このスープは熱そうです。", romaji:"Kono suupu wa atsusou desu.", id:"Sup ini kelihatannya panas."},
              negatif:{jp:"この店はあまり高くなさそうです。", romaji:"Kono mise wa amari takaku nasasou desu.", id:"Toko ini kelihatannya tidak terlalu mahal."},
              tanya:{jp:"雨が降りそうですか。", romaji:"Ame ga furisou desu ka.", id:"Apakah kelihatannya akan hujan?"}}},
    {bentuk:"〜ようだ", arti:"sepertinya ~", penjelasan:"Menyatakan dugaan berdasarkan pengamatan/perasaan pembicara.",
     rumus:"Kata kerja/kata sifat bentuk biasa + ようだ / Kata benda・kata sifat-な + なようだ\n〜ようです / 〜ないようです",
     contoh:[
       {jp:"誰か来たようです。", romaji:"Dareka kita you desu.", id:"Sepertinya ada seseorang yang datang."},
       {jp:"彼は忙しいようです。", romaji:"Kare wa isogashii you desu.", id:"Dia sepertinya sibuk."}
     ],
     kalimat:{positif:{jp:"外は寒いようです。", romaji:"Soto wa samui you desu.", id:"Di luar sepertinya dingin."},
              negatif:{jp:"彼はあまり忙しくないようです。", romaji:"Kare wa amari isogashikunai you desu.", id:"Dia sepertinya tidak terlalu sibuk."},
              tanya:null}}
  ]},

  {bab:5, judul:"Perbandingan & Pilihan", pola:[
    {bentuk:"〜より〜のほうが", arti:"lebih ~ daripada ~", penjelasan:"Pola dasar perbandingan dua hal.",
     rumus:"A + より + B + のほうが + kata sifat/kata kerja\nBのほうが〜です / Bのほうが〜ですか",
     contoh:[
       {jp:"電車よりバスのほうが安いです。", romaji:"Densha yori basu no hou ga yasui desu.", id:"Bus lebih murah daripada kereta."},
       {jp:"夏より冬のほうが好きです。", romaji:"Natsu yori fuyu no hou ga suki desu.", id:"Saya lebih suka musim dingin daripada musim panas."}
     ],
     kalimat:{positif:{jp:"昨日より今日のほうが暖かいです。", romaji:"Kinou yori kyou no hou ga atatakai desu.", id:"Hari ini lebih hangat daripada kemarin."},
              negatif:null,
              tanya:{jp:"りんごよりみかんのほうが安いですか。", romaji:"Ringo yori mikan no hou ga yasui desu ka.", id:"Apakah jeruk lebih murah daripada apel?"}}},
    {bentuk:"〜ほど〜ない", arti:"tidak se~ ~", penjelasan:"Menyatakan sesuatu tidak mencapai tingkat pembanding.",
     rumus:"A + は + B + ほど + kata sifat-くない / kata kerja bentuk-ない\n〜ほど〜くないです / 〜ほど〜くないですか (pola ini sendiri berbentuk negatif)",
     contoh:[
       {jp:"今日は昨日ほど暑くないです。", romaji:"Kyou wa kinou hodo atsukunai desu.", id:"Hari ini tidak sepanas kemarin."},
       {jp:"私は彼ほど上手に話せません。", romaji:"Watashi wa kare hodo jouzu ni hanasemasen.", id:"Saya tidak bisa bicara sefasih dia."}
     ],
     kalimat:{positif:{jp:"この鞄はあの鞄ほど重くないです。", romaji:"Kono kaban wa ano kaban hodo omokunai desu.", id:"Tas ini tidak seberat tas itu."},
              negatif:null,
              tanya:{jp:"今年の冬は去年の冬ほど寒くないですか。", romaji:"Kotoshi no fuyu wa kyonen no fuyu hodo samukunai desu ka.", id:"Apakah musim dingin tahun ini tidak sedingin tahun lalu?"}}},
    {bentuk:"〜ほうがいい", arti:"sebaiknya ~", penjelasan:"Memberi saran untuk melakukan atau tidak melakukan sesuatu.",
     rumus:"Kata kerja bentuk-た + ほうがいい (saran melakukan) / Kata kerja bentuk-ない + ほうがいい (saran tidak melakukan)\n〜たほうがいいです / 〜ないほうがいいです / 〜たほうがいいですか",
     contoh:[
       {jp:"早く病院に行ったほうがいいです。", romaji:"Hayaku byouin ni itta hou ga ii desu.", id:"Sebaiknya cepat pergi ke rumah sakit."},
       {jp:"無理しないほうがいいですよ。", romaji:"Muri shinai hou ga ii desu yo.", id:"Sebaiknya jangan memaksakan diri lho."}
     ],
     kalimat:{positif:{jp:"疲れているときは、早く寝たほうがいいです。", romaji:"Tsukarete iru toki wa, hayaku neta hou ga ii desu.", id:"Saat lelah, sebaiknya cepat tidur."},
              negatif:{jp:"夜遅くコーヒーを飲まないほうがいいです。", romaji:"Yoru osoku koohii o nomanai hou ga ii desu.", id:"Sebaiknya jangan minum kopi larut malam."},
              tanya:{jp:"薬を飲んだほうがいいですか。", romaji:"Kusuri o nonda hou ga ii desu ka.", id:"Apakah sebaiknya saya minum obat?"}}},
    {bentuk:"〜たり〜たりする", arti:"kadang ~ kadang ~ (contoh kegiatan)", penjelasan:"Menyebutkan beberapa contoh tindakan yang dilakukan secara bergantian.",
     rumus:"Kata kerja bentuk-た + り、kata kerja bentuk-た + り + する\n〜たり〜たりします",
     contoh:[
       {jp:"週末は映画を見たり本を読んだりします。", romaji:"Shuumatsu wa eiga o mitari hon o yondari shimasu.", id:"Akhir pekan kadang nonton film kadang baca buku."},
       {jp:"公園で走ったり遊んだりしました。", romaji:"Kouen de hashittari asondari shimashita.", id:"Di taman saya lari-lari dan bermain-main."}
     ],
     kalimat:{positif:{jp:"休みの日は掃除をしたり、買い物をしたりします。", romaji:"Yasumi no hi wa souji o shitari, kaimono o shitari shimasu.", id:"Pada hari libur saya kadang bersih-bersih, kadang belanja."},
              negatif:null,
              tanya:null}},
    {bentuk:"〜し〜し", arti:"selain itu ~, dan juga ~", penjelasan:"Menyebutkan beberapa alasan/sifat sekaligus.",
     rumus:"Kata kerja/kata sifat bentuk biasa + し、〜し\n〜し、〜です (menyebutkan beberapa alasan/sifat sekaligus)",
     contoh:[
       {jp:"この部屋は広いし、静かです。", romaji:"Kono heya wa hiroishi, shizuka desu.", id:"Kamar ini luas, dan juga tenang."},
       {jp:"高いし、おいしくないので買いません。", romaji:"Takaishi, oishikunai node kaimasen.", id:"Karena mahal dan tidak enak, saya tidak beli."}
     ],
     kalimat:{positif:{jp:"このレストランは安いし、おいしいです。", romaji:"Kono resutoran wa yasui shi, oishii desu.", id:"Restoran ini murah, dan juga enak."},
              negatif:{jp:"この店は安くないし、店員も親切ではありません。", romaji:"Kono mise wa yasukunai shi, ten'in mo shinsetsu de wa arimasen.", id:"Toko ini tidak murah, dan pegawainya juga tidak ramah."},
              tanya:null}}
  ]},

  {bab:6, judul:"Sebab Akibat Dasar", pola:[
    {bentuk:"〜から", arti:"karena ~ (alasan subjektif)", penjelasan:"Menyatakan alasan menurut pandangan pembicara, sering diikuti ajakan/perintah.",
     rumus:"Kata kerja/kata sifat bentuk biasa + から / Kata benda・kata sifat-な + だから\n〜から、〜ます",
     contoh:[
       {jp:"寒いから窓を閉めましょう。", romaji:"Samui kara mado o shimemashou.", id:"Karena dingin, ayo tutup jendelanya."},
       {jp:"疲れたから休みます。", romaji:"Tsukareta kara yasumimasu.", id:"Karena lelah, saya akan istirahat."}
     ],
     kalimat:{positif:{jp:"明日は試験があるから、今夜は勉強します。", romaji:"Ashita wa shiken ga aru kara, kon'ya wa benkyou shimasu.", id:"Karena besok ada ujian, malam ini saya belajar."},
              negatif:{jp:"寒くないから、コートを着ません。", romaji:"Samukunai kara, kooto o kimasen.", id:"Karena tidak dingin, saya tidak memakai mantel."},
              tanya:{jp:"時間がないから、タクシーで行きますか。", romaji:"Jikan ga nai kara, takushii de ikimasu ka.", id:"Karena tidak ada waktu, apakah kita naik taksi saja?"}}},
    {bentuk:"〜ので", arti:"karena ~ (alasan lebih halus/objektif)", penjelasan:"Mirip から namun kesannya lebih sopan dan sering dipakai dalam kalimat formal.",
     rumus:"Kata kerja/kata sifat bentuk biasa + ので / Kata benda・kata sifat-な + なので\n〜ので、〜ます (lebih halus daripada から)",
     contoh:[
       {jp:"雨が降っているので、傘を持って行きます。", romaji:"Ame ga futte iru node, kasa o motte ikimasu.", id:"Karena sedang hujan, saya membawa payung."},
       {jp:"体調が悪いので、休ませてください。", romaji:"Taichou ga warui node, yasumasete kudasai.", id:"Karena kondisi badan kurang baik, izinkan saya istirahat."}
     ],
     kalimat:{positif:{jp:"道が込んでいるので、少し遅れます。", romaji:"Michi ga konde iru node, sukoshi okuremasu.", id:"Karena jalan macet, saya akan sedikit terlambat."},
              negatif:{jp:"雨が降っていないので、傘はいりません。", romaji:"Ame ga futte inai node, kasa wa irimasen.", id:"Karena tidak hujan, payung tidak diperlukan."},
              tanya:{jp:"頭が痛いので、少し休んでもいいですか。", romaji:"Atama ga itai node, sukoshi yasunde mo ii desu ka.", id:"Karena kepala saya sakit, bolehkah saya istirahat sebentar?"}}},
    {bentuk:"〜ため(に) (sebab)", arti:"karena/akibat ~", penjelasan:"Menyatakan sebab yang menimbulkan suatu keadaan/masalah, kesannya formal.",
     rumus:"Kata benda + のため(に) / Kata kerja bentuk biasa + ため(に)\n〜ため、〜ました (sebab formal yang menimbulkan keadaan/masalah)",
     contoh:[
       {jp:"台風のため、電車が止まりました。", romaji:"Taifuu no tame, densha ga tomarimashita.", id:"Akibat topan, kereta berhenti beroperasi."},
       {jp:"事故のため、道が込んでいます。", romaji:"Jiko no tame, michi ga konde imasu.", id:"Karena kecelakaan, jalanan macet."}
     ],
     kalimat:{positif:{jp:"雪のため、飛行機が遅れました。", romaji:"Yuki no tame, hikouki ga okuremashita.", id:"Akibat salju, pesawat terlambat."},
              negatif:{jp:"強風のため、船は出ませんでした。", romaji:"Kyoufuu no tame, fune wa demasen deshita.", id:"Akibat angin kencang, kapal tidak berangkat."},
              tanya:{jp:"事故のため、電車は遅れていますか。", romaji:"Jiko no tame, densha wa okurete imasu ka.", id:"Apakah kereta terlambat karena kecelakaan?"}}},
    {bentuk:"〜と (otomatis)", arti:"jika/begitu ~ maka ~ (hasil pasti)", penjelasan:"Menyatakan hubungan sebab-akibat yang otomatis/alami terjadi setiap kali syarat terpenuhi.",
     rumus:"Kata kerja bentuk kamus + と\n〜と、〜ます (hasil yang pasti/otomatis terjadi)",
     contoh:[
       {jp:"春になると、桜が咲きます。", romaji:"Haru ni naru to, sakura ga sakimasu.", id:"Kalau sudah musim semi, bunga sakura mekar."},
       {jp:"このボタンを押すと、ドアが開きます。", romaji:"Kono botan o osu to, doa ga akimasu.", id:"Kalau tombol ini ditekan, pintu terbuka."}
     ],
     kalimat:{positif:{jp:"この道をまっすぐ行くと、駅があります。", romaji:"Kono michi o massugu iku to, eki ga arimasu.", id:"Kalau jalan lurus di jalan ini, ada stasiun."},
              negatif:{jp:"ボタンを押さないと、ドアは開きません。", romaji:"Botan o osanai to, doa wa akimasen.", id:"Kalau tombolnya tidak ditekan, pintu tidak terbuka."},
              tanya:{jp:"この薬を飲むと、眠くなりますか。", romaji:"Kono kusuri o nomu to, nemuku narimasu ka.", id:"Kalau minum obat ini, apakah jadi mengantuk?"}}},
    {bentuk:"〜ば", arti:"kalau/jika ~", penjelasan:"Bentuk pengandaian yang menekankan syarat untuk terjadinya sesuatu.",
     rumus:"Kata kerja bentuk-ば (読む→読めば、食べる→食べれば) / Kata sifat-い → 〜ければ\n〜ば、〜ます / 〜なければ、〜ません / どうすれば〜ますか",
     contoh:[
       {jp:"お金があれば、旅行に行きたいです。", romaji:"Okane ga areba, ryokou ni ikitai desu.", id:"Kalau ada uang, saya ingin pergi bepergian."},
       {jp:"急げば、間に合います。", romaji:"Isogeba, maniaimasu.", id:"Kalau bergegas, akan keburu."}
     ],
     kalimat:{positif:{jp:"もっと練習すれば、上手になります。", romaji:"Motto renshuu sureba, jouzu ni narimasu.", id:"Kalau lebih banyak berlatih, akan jadi mahir."},
              negatif:{jp:"練習しなければ、上手になりません。", romaji:"Renshuu shinakereba, jouzu ni narimasen.", id:"Kalau tidak berlatih, tidak akan jadi mahir."},
              tanya:{jp:"どうすれば、日本語が上手になりますか。", romaji:"Dou sureba, nihongo ga jouzu ni narimasu ka.", id:"Bagaimana caranya supaya mahir bahasa Jepang?"}}}
  ]},

  {bab:7, judul:"Pasif & Kausatif Dasar", pola:[
    {bentuk:"〜られる (ukemi/pasif)", arti:"di~ (bentuk pasif)", penjelasan:"Menyatakan subjek dikenai suatu tindakan oleh pihak lain.",
     rumus:"Kata kerja bentuk pasif 〜られる (読む→読まれる、食べる→食べられる、する→される、来る→来られる)\n〜られます / 〜られません / 〜られますか",
     contoh:[
       {jp:"財布を盗まれました。", romaji:"Saifu o nusumaremashita.", id:"Dompet saya dicuri (oleh seseorang)."},
       {jp:"先生に褒められました。", romaji:"Sensei ni homeraremashita.", id:"Saya dipuji oleh guru."}
     ],
     kalimat:{positif:{jp:"この本は多くの人に読まれています。", romaji:"Kono hon wa ooku no hito ni yomarete imasu.", id:"Buku ini dibaca oleh banyak orang."},
              negatif:{jp:"この手紙はまだ読まれていません。", romaji:"Kono tegami wa mada yomarete imasen.", id:"Surat ini belum dibaca."},
              tanya:{jp:"この映画は日本でも見られていますか。", romaji:"Kono eiga wa Nihon de mo mirarete imasu ka.", id:"Apakah film ini juga ditonton di Jepang?"}}},
    {bentuk:"〜させる (shieki/kausatif)", arti:"menyuruh/membiarkan ~", penjelasan:"Menyatakan seseorang menyuruh atau mengizinkan orang lain melakukan sesuatu.",
     rumus:"Kata kerja bentuk kausatif 〜させる (読む→読ませる、食べる→食べさせる、する→させる、来る→来させる)\n〜させます / 〜させません / 〜させますか",
     contoh:[
       {jp:"母は私に部屋を掃除させました。", romaji:"Haha wa watashi ni heya o souji sasemashita.", id:"Ibu menyuruh saya membersihkan kamar."},
       {jp:"子供を自由に遊ばせます。", romaji:"Kodomo o jiyuu ni asobasemasu.", id:"Membiarkan anak bermain dengan bebas."}
     ],
     kalimat:{positif:{jp:"先生は学生に作文を書かせました。", romaji:"Sensei wa gakusei ni sakubun o kakasemashita.", id:"Guru menyuruh siswa menulis karangan."},
              negatif:{jp:"母は子供に夜遅くまでゲームをさせません。", romaji:"Haha wa kodomo ni yoru osoku made geemu o sasemasen.", id:"Ibu tidak membiarkan anaknya bermain game sampai larut malam."},
              tanya:{jp:"子供に一人で買い物に行かせますか。", romaji:"Kodomo ni hitori de kaimono ni ikasemasu ka.", id:"Apakah kamu membiarkan anak pergi belanja sendiri?"}}},
    {bentuk:"〜させられる (shieki-ukemi)", arti:"terpaksa disuruh melakukan ~", penjelasan:"Bentuk kausatif-pasif, menyatakan seseorang dipaksa melakukan sesuatu dengan berat hati.",
     rumus:"Kata kerja bentuk kausatif-pasif 〜させられる (読む→読ませられる、食べる→食べさせられる)\n〜させられます / 〜させられましたか",
     contoh:[
       {jp:"部長に残業させられました。", romaji:"Buchou ni zangyou saseraremashita.", id:"Saya terpaksa disuruh lembur oleh manajer."},
       {jp:"毎日野菜を食べさせられています。", romaji:"Mainichi yasai o tabesaserarete imasu.", id:"Saya dipaksa makan sayur setiap hari."}
     ],
     kalimat:{positif:{jp:"私は先輩に重い荷物を持たせられました。", romaji:"Watashi wa senpai ni omoi nimotsu o motaseraremashita.", id:"Saya terpaksa disuruh senior membawa barang berat."},
              negatif:null,
              tanya:{jp:"学生のとき、よく漢字を書かせられましたか。", romaji:"Gakusei no toki, yoku kanji o kakaseraremashita ka.", id:"Waktu jadi siswa, apakah kamu sering dipaksa menulis kanji?"}}},
    {bentuk:"〜てもらう / てくれる / てあげる (ringkasan)", arti:"menerima/memberi bantuan tindakan", penjelasan:"てもらう=menerima manfaat dari orang lain; てくれる=orang lain berbuat baik ke saya; てあげる=saya berbuat baik ke orang lain.",
     rumus:"Kata kerja bentuk-て + もらう (saya menerima) / + くれる (orang lain memberi ke saya) / + あげる (saya memberi ke orang lain)\n〜てもらいます / 〜てくれません / 〜てくれますか",
     contoh:[
       {jp:"友達に日本語を教えてもらいました。", romaji:"Tomodachi ni nihongo o oshiete moraimashita.", id:"Saya diajari bahasa Jepang oleh teman."},
       {jp:"彼が荷物を持ってくれました。", romaji:"Kare ga nimotsu o motte kuremashita.", id:"Dia membawakan barang saya (baik hati)."}
     ],
     kalimat:{positif:{jp:"友達に駅まで送ってもらいました。", romaji:"Tomodachi ni eki made okutte moraimashita.", id:"Saya diantar teman sampai stasiun."},
              negatif:{jp:"彼は私を手伝ってくれませんでした。", romaji:"Kare wa watashi o tetsudatte kuremasen deshita.", id:"Dia tidak mau membantu saya."},
              tanya:{jp:"この漢字の読み方を教えてくれますか。", romaji:"Kono kanji no yomikata o oshiete kuremasu ka.", id:"Bisakah kamu mengajari saya cara membaca kanji ini?"}}},
    {bentuk:"〜れる/られる (sonkei sederhana)", arti:"bentuk hormat sederhana", penjelasan:"Bentuk yang sama dengan pasif/potensial, dipakai untuk menghormati tindakan orang lain (atasan dsb).",
     rumus:"Kata kerja bentuk 〜れる/〜られる dipakai untuk tindakan orang yang dihormati\n〜られます / 〜られません / 〜られますか",
     contoh:[
       {jp:"社長はもう帰られました。", romaji:"Shachou wa mou kaeraremashita.", id:"Direktur sudah pulang (bentuk sopan)."},
       {jp:"先生は何を食べられますか。", romaji:"Sensei wa nani o taberaremasu ka.", id:"Bapak/Ibu guru mau makan apa?"}
     ],
     kalimat:{positif:{jp:"校長先生は会議に出席されました。", romaji:"Kouchou sensei wa kaigi ni shusseki saremashita.", id:"Kepala sekolah menghadiri rapat."},
              negatif:{jp:"先生は明日来られません。", romaji:"Sensei wa ashita koraremasen.", id:"Bapak/Ibu guru besok tidak bisa datang."},
              tanya:{jp:"部長は何時に来られますか。", romaji:"Buchou wa nanji ni koraremasu ka.", id:"Bapak manajer akan datang jam berapa?"}}}
  ]},

  {bab:8, judul:"Kondisi & Pengandaian", pola:[
    {bentuk:"〜たら", arti:"kalau/setelah ~ (pengandaian umum)", penjelasan:"Bentuk pengandaian paling fleksibel, bisa dipakai untuk syarat maupun urutan waktu.",
     rumus:"Kata kerja/kata sifat bentuk-た + ら\n〜たら、〜ます / 〜たら、〜ません / 〜たら、どうしますか",
     contoh:[
       {jp:"雨が降ったら、行きません。", romaji:"Ame ga futtara, ikimasen.", id:"Kalau hujan turun, saya tidak akan pergi."},
       {jp:"家に着いたら、電話してください。", romaji:"Ie ni tsuitara, denwa shite kudasai.", id:"Setelah sampai rumah, tolong telepon saya."}
     ],
     kalimat:{positif:{jp:"お金があったら、車を買いたいです。", romaji:"Okane ga attara, kuruma o kaitai desu.", id:"Kalau ada uang, saya ingin membeli mobil."},
              negatif:{jp:"明日雨が降ったら、試合はしません。", romaji:"Ashita ame ga futtara, shiai wa shimasen.", id:"Kalau besok hujan, pertandingannya tidak jadi diadakan."},
              tanya:{jp:"もし宝くじに当たったら、何をしますか。", romaji:"Moshi takarakuji ni atattara, nani o shimasu ka.", id:"Kalau menang lotre, kamu akan melakukan apa?"}}},
    {bentuk:"〜なら", arti:"kalau memang ~ (topik/saran)", penjelasan:"Menyatakan pengandaian berdasarkan topik yang disebutkan lawan bicara, sering dipakai untuk memberi saran.",
     rumus:"Kata kerja/kata sifat bentuk biasa + なら / Kata benda・kata sifat-な + なら\n〜なら、〜です / 〜ないなら、〜 / 〜なら、〜ませんか",
     contoh:[
       {jp:"日本へ行くなら、京都がおすすめです。", romaji:"Nihon e iku nara, Kyouto ga osusume desu.", id:"Kalau mau pergi ke Jepang, Kyoto direkomendasikan."},
       {jp:"時間があるなら、手伝ってください。", romaji:"Jikan ga aru nara, tetsudatte kudasai.", id:"Kalau ada waktu, tolong bantu saya."}
     ],
     kalimat:{positif:{jp:"パソコンを買うなら、この店が安いです。", romaji:"Pasokon o kau nara, kono mise ga yasui desu.", id:"Kalau mau membeli komputer, toko ini murah."},
              negatif:{jp:"時間がないなら、無理しなくてもいいです。", romaji:"Jikan ga nai nara, muri shinakute mo ii desu.", id:"Kalau tidak ada waktu, tidak perlu memaksakan diri."},
              tanya:{jp:"明日暇なら、映画に行きませんか。", romaji:"Ashita hima nara, eiga ni ikimasen ka.", id:"Kalau besok senggang, mau pergi menonton film?"}}},
    {bentuk:"〜ば (review) vs 〜と vs 〜たら", arti:"perbandingan pemakaian bentuk pengandaian", penjelasan:"ば menekankan syarat logis, と untuk hasil otomatis/kebiasaan, たら paling umum dan bisa untuk urutan kejadian.",
     rumus:"〜ば = syarat logis; 〜と = hasil otomatis/kebiasaan; 〜たら = paling umum, bisa untuk urutan kejadian\nContoh kalimat: positif = 〜たら, negatif = 〜ば, tanya = 〜と",
     contoh:[
       {jp:"薬を飲めば、治ります。", romaji:"Kusuri o nomeba, naorimasu.", id:"Kalau minum obat, akan sembuh."},
       {jp:"ボタンを押すと、音が出ます。", romaji:"Botan o osu to, oto ga demasu.", id:"Kalau tombol ditekan, keluar suara."}
     ],
     kalimat:{positif:{jp:"家に帰ったら、すぐシャワーを浴びます。", romaji:"Ie ni kaettara, sugu shawaa o abimasu.", id:"Setelah sampai rumah, saya langsung mandi."},
              negatif:{jp:"薬を飲まなければ、熱は下がりません。", romaji:"Kusuri o nomanakereba, netsu wa sagarimasen.", id:"Kalau tidak minum obat, demamnya tidak akan turun."},
              tanya:{jp:"このボタンを押すと、ドアが開きますか。", romaji:"Kono botan o osu to, doa ga akimasu ka.", id:"Kalau tombol ini ditekan, apakah pintunya terbuka?"}}},
    {bentuk:"〜のに", arti:"padahal ~ (kontras/penyesalan)", penjelasan:"Menyatakan sesuatu yang bertentangan dengan harapan, sering mengandung nuansa kecewa/heran.",
     rumus:"Kata kerja/kata sifat bentuk biasa + のに / Kata benda・kata sifat-な + なのに\n〜のに、〜です (hasilnya bertentangan dengan harapan)",
     contoh:[
       {jp:"頑張ったのに、失敗しました。", romaji:"Ganbatta noni, shippai shimashita.", id:"Padahal sudah berusaha, tapi gagal."},
       {jp:"約束したのに、来ませんでした。", romaji:"Yakusoku shita noni, kimasen deshita.", id:"Padahal sudah janji, tapi tidak datang."}
     ],
     kalimat:{positif:{jp:"天気がいいのに、彼は家にいます。", romaji:"Tenki ga ii noni, kare wa ie ni imasu.", id:"Padahal cuacanya bagus, dia tetap di rumah."},
              negatif:{jp:"薬を飲んだのに、熱が下がりません。", romaji:"Kusuri o nonda noni, netsu ga sagarimasen.", id:"Padahal sudah minum obat, demamnya tidak turun."},
              tanya:{jp:"こんなに寒いのに、どうしてコートを着ていないんですか。", romaji:"Konna ni samui noni, doushite kooto o kite inai n desu ka.", id:"Padahal sedingin ini, kenapa kamu tidak memakai mantel?"}}},
    {bentuk:"〜ても", arti:"walaupun/meskipun ~", penjelasan:"Menyatakan sesuatu tetap terjadi/berlaku meskipun ada kondisi tertentu.",
     rumus:"Kata kerja bentuk-て + も / Kata sifat-い → 〜くても / Kata sifat-な・kata benda + でも\n〜ても、〜ます / 〜ても、〜ません / 〜ても、〜ますか",
     contoh:[
       {jp:"雨が降っても、行きます。", romaji:"Ame ga futte mo, ikimasu.", id:"Meskipun hujan, saya akan tetap pergi."},
       {jp:"何度聞いても、わかりません。", romaji:"Nando kiite mo, wakarimasen.", id:"Meskipun sudah bertanya berkali-kali, tetap tidak mengerti."}
     ],
     kalimat:{positif:{jp:"忙しくても、毎日日本語を勉強します。", romaji:"Isogashikute mo, mainichi nihongo o benkyou shimasu.", id:"Meskipun sibuk, saya belajar bahasa Jepang setiap hari."},
              negatif:{jp:"いくら探しても、鍵が見つかりません。", romaji:"Ikura sagashite mo, kagi ga mitsukarimasen.", id:"Berapa kali pun dicari, kuncinya tidak ketemu."},
              tanya:{jp:"雨が降っても、試合をしますか。", romaji:"Ame ga futte mo, shiai o shimasu ka.", id:"Meskipun hujan, apakah pertandingannya tetap diadakan?"}}}
  ]},

  {bab:9, judul:"Perubahan & Keadaan", pola:[
    {bentuk:"〜ようになる", arti:"jadi bisa/berubah menjadi ~", penjelasan:"Menyatakan perubahan kemampuan atau kebiasaan dari tidak menjadi bisa/terjadi.",
     rumus:"Kata kerja bentuk kamus / bentuk potensial + ようになる\n〜ようになります / 〜ようになりましたか",
     contoh:[
       {jp:"漢字が読めるようになりました。", romaji:"Kanji ga yomeru you ni narimashita.", id:"Sekarang saya jadi bisa membaca kanji."},
       {jp:"毎日運動するようになりました。", romaji:"Mainichi undou suru you ni narimashita.", id:"Sekarang saya jadi berolahraga setiap hari."}
     ],
     kalimat:{positif:{jp:"彼は野菜を食べるようになりました。", romaji:"Kare wa yasai o taberu you ni narimashita.", id:"Sekarang dia jadi mau makan sayur."},
              negatif:null,
              tanya:{jp:"いつから日本語が話せるようになりましたか。", romaji:"Itsu kara nihongo ga hanaseru you ni narimashita ka.", id:"Sejak kapan kamu jadi bisa berbicara bahasa Jepang?"}}},
    {bentuk:"〜ことになる", arti:"diputuskan/menjadi akan ~", penjelasan:"Menyatakan keputusan yang ditentukan oleh keadaan/pihak lain, bukan kehendak pribadi.",
     rumus:"Kata kerja bentuk kamus / bentuk-ない + ことになる\n〜ことになりました / 〜ないことになりました / 〜ことになりましたか",
     contoh:[
       {jp:"来月大阪に転勤することになりました。", romaji:"Raigetsu Oosaka ni tenkin suru koto ni narimashita.", id:"Bulan depan diputuskan saya pindah tugas ke Osaka."},
       {jp:"会議は中止することになりました。", romaji:"Kaigi wa chuushi suru koto ni narimashita.", id:"Rapat diputuskan untuk dibatalkan."}
     ],
     kalimat:{positif:{jp:"来年、新しいビルを建てることになりました。", romaji:"Rainen, atarashii biru o tateru koto ni narimashita.", id:"Tahun depan diputuskan akan dibangun gedung baru."},
              negatif:{jp:"今年のパーティーはしないことになりました。", romaji:"Kotoshi no paatii wa shinai koto ni narimashita.", id:"Pesta tahun ini diputuskan untuk tidak diadakan."},
              tanya:{jp:"パーティーはすることになりましたか。", romaji:"Paatii wa suru koto ni narimashita ka.", id:"Apakah pestanya jadi diputuskan untuk diadakan?"}}},
    {bentuk:"〜ことにする", arti:"memutuskan untuk ~ (kehendak sendiri)", penjelasan:"Menyatakan keputusan pribadi yang diambil dengan sengaja.",
     rumus:"Kata kerja bentuk kamus / bentuk-ない + ことにする\n〜ことにしました / 〜ないことにしました / どうすることにしましたか",
     contoh:[
       {jp:"タバコをやめることにしました。", romaji:"Tabako o yameru koto ni shimashita.", id:"Saya memutuskan untuk berhenti merokok."},
       {jp:"毎朝走ることにしています。", romaji:"Maiasa hashiru koto ni shite imasu.", id:"Saya sudah memutuskan (dan menjalani kebiasaan) lari setiap pagi."}
     ],
     kalimat:{positif:{jp:"毎日野菜を食べることにしました。", romaji:"Mainichi yasai o taberu koto ni shimashita.", id:"Saya memutuskan untuk makan sayur setiap hari."},
              negatif:{jp:"夜遅く食べないことにしました。", romaji:"Yoru osoku tabenai koto ni shimashita.", id:"Saya memutuskan untuk tidak makan larut malam."},
              tanya:{jp:"週末はどうすることにしましたか。", romaji:"Shuumatsu wa dou suru koto ni shimashita ka.", id:"Akhir pekan ini kamu memutuskan akan bagaimana?"}}},
    {bentuk:"〜なくなる", arti:"jadi tidak lagi ~", penjelasan:"Menyatakan perubahan dari bisa/ada menjadi tidak bisa/tidak ada.",
     rumus:"Kata kerja bentuk-ない → 〜なく + なる\n〜なくなりました / 〜なくなりましたか (pola ini sendiri menyatakan perubahan ke negatif)",
     contoh:[
       {jp:"最近お酒を飲まなくなりました。", romaji:"Saikin osake o nomanaku narimashita.", id:"Akhir-akhir ini saya jadi tidak minum alkohol lagi."},
       {jp:"時間がなくなりました。", romaji:"Jikan ga nakunarimashita.", id:"Waktunya sudah habis."}
     ],
     kalimat:{positif:{jp:"彼は最近、あまりテレビを見なくなりました。", romaji:"Kare wa saikin, amari terebi o minaku narimashita.", id:"Akhir-akhir ini dia jadi jarang menonton TV."},
              negatif:null,
              tanya:{jp:"あなたは最近、コーヒーを飲まなくなりましたか。", romaji:"Anata wa saikin, koohii o nomanaku narimashita ka.", id:"Akhir-akhir ini kamu jadi tidak minum kopi lagi ya?"}}},
    {bentuk:"〜てきた / 〜ていく (perubahan waktu)", arti:"berubah menuju sekarang / berubah ke depan", penjelasan:"Penekanan pada perubahan keadaan seiring waktu, てきた=sampai sekarang, ていく=mulai sekarang dan seterusnya.",
     rumus:"Kata kerja bentuk-て + きた (perubahan sampai sekarang) / Kata kerja bentuk-て + いく (perubahan mulai sekarang)\n〜てきました / 〜ていきますか",
     contoh:[
       {jp:"日本語が上手になってきました。", romaji:"Nihongo ga jouzu ni natte kimashita.", id:"Bahasa Jepang saya jadi makin mahir (sampai sekarang)."},
       {jp:"これからも頑張っていきます。", romaji:"Korekara mo ganbatte ikimasu.", id:"Mulai sekarang saya akan terus berusaha."}
     ],
     kalimat:{positif:{jp:"最近、物価が上がってきました。", romaji:"Saikin, bukka ga agatte kimashita.", id:"Akhir-akhir ini harga-harga makin naik."},
              negatif:null,
              tanya:{jp:"これから物価は上がっていきますか。", romaji:"Korekara bukka wa agatte ikimasu ka.", id:"Apakah harga-harga akan terus naik mulai sekarang?"}}}
  ]},

  {bab:10, judul:"Cara, Tingkat & Larangan", pola:[
    {bentuk:"〜方（かた）", arti:"cara melakukan ~", penjelasan:"Bentuk kata kerja (masu-kei) + 方 menyatakan cara/metode melakukan sesuatu.",
     rumus:"Kata kerja bentuk-ます (buang ます) + 方（かた）\n〜方が〜です / 〜方を教えてください",
     contoh:[
       {jp:"この漢字の読み方がわかりません。", romaji:"Kono kanji no yomikata ga wakarimasen.", id:"Saya tidak tahu cara membaca kanji ini."},
       {jp:"作り方を教えてください。", romaji:"Tsukurikata o oshiete kudasai.", id:"Tolong ajari cara membuatnya."}
     ],
     kalimat:{positif:{jp:"彼女は話し方が丁寧です。", romaji:"Kanojo wa hanashikata ga teinei desu.", id:"Cara bicaranya sopan."},
              negatif:{jp:"彼は字の書き方がきれいではありません。", romaji:"Kare wa ji no kakikata ga kirei de wa arimasen.", id:"Cara menulis hurufnya tidak rapi."},
              tanya:{jp:"駅への行き方を教えてくれますか。", romaji:"Eki e no ikikata o oshiete kuremasu ka.", id:"Bisakah kamu memberi tahu cara pergi ke stasiun?"}}},
    {bentuk:"〜すぎる", arti:"terlalu ~", penjelasan:"Menyatakan sesuatu melebihi batas wajar.",
     rumus:"Kata kerja bentuk-ます (buang ます) + すぎる / Kata sifat-い (buang い) + すぎる / Kata sifat-な + すぎる\n〜すぎます / 〜すぎましたか",
     contoh:[
       {jp:"食べすぎて、お腹が痛いです。", romaji:"Tabesugite, onaka ga itai desu.", id:"Karena kebanyakan makan, perut saya sakit."},
       {jp:"この問題は難しすぎます。", romaji:"Kono mondai wa muzukashisugimasu.", id:"Soal ini terlalu sulit."}
     ],
     kalimat:{positif:{jp:"この鞄は重すぎます。", romaji:"Kono kaban wa omosugimasu.", id:"Tas ini terlalu berat."},
              negatif:null,
              tanya:{jp:"昨夜、飲みすぎましたか。", romaji:"Sakuya, nomisugimashita ka.", id:"Tadi malam kamu kebanyakan minum ya?"}}},
    {bentuk:"〜やすい / 〜にくい", arti:"mudah ~ / sulit ~", penjelasan:"Menyatakan tingkat kemudahan atau kesulitan melakukan sesuatu.",
     rumus:"Kata kerja bentuk-ます (buang ます) + やすい (mudah) / + にくい (sulit)\n〜やすいです / 〜にくいです / 〜やすいですか",
     contoh:[
       {jp:"この本は読みやすいです。", romaji:"Kono hon wa yomiyasui desu.", id:"Buku ini mudah dibaca."},
       {jp:"この漢字は書きにくいです。", romaji:"Kono kanji wa kakinikui desu.", id:"Kanji ini sulit ditulis."}
     ],
     kalimat:{positif:{jp:"このペンは書きやすいです。", romaji:"Kono pen wa kakiyasui desu.", id:"Pena ini enak dipakai menulis."},
              negatif:{jp:"この字は読みにくいです。", romaji:"Kono ji wa yominikui desu.", id:"Huruf ini sulit dibaca."},
              tanya:{jp:"この靴は歩きやすいですか。", romaji:"Kono kutsu wa arukiyasui desu ka.", id:"Apakah sepatu ini nyaman dipakai berjalan?"}}},
    {bentuk:"〜なさい", arti:"perintah untuk ~ (agak lembut, ke bawahan/anak)", penjelasan:"Bentuk perintah yang biasa dipakai orang tua/guru ke anak/murid.",
     rumus:"Kata kerja bentuk-ます (buang ます) + なさい\n〜なさい (perintah dari orang tua/guru ke anak/murid; tidak ada bentuk negatif/tanya)",
     contoh:[
       {jp:"早く寝なさい。", romaji:"Hayaku nenasai.", id:"Cepat tidur."},
       {jp:"宿題をしなさい。", romaji:"Shukudai o shinasai.", id:"Kerjakan PR-mu."}
     ],
     kalimat:{positif:{jp:"手を洗いなさい。", romaji:"Te o arainasai.", id:"Cuci tanganmu."},
              negatif:null,
              tanya:null}},
    {bentuk:"〜な (larangan kasar)", arti:"jangan ~ (kasar/akrab)", penjelasan:"Bentuk larangan langsung dari kata kerja bentuk kamus, terkesan kasar/akrab, sering dipakai laki-laki atau situasi mendesak.",
     rumus:"Kata kerja bentuk kamus + な\n〜な (larangan langsung/kasar; tidak ada bentuk negatif/tanya)",
     contoh:[
       {jp:"ここに入るな。", romaji:"Koko ni hairu na.", id:"Jangan masuk ke sini."},
       {jp:"心配するな。", romaji:"Shinpai suru na.", id:"Jangan khawatir."}
     ],
     kalimat:{positif:{jp:"危ないから、触るな。", romaji:"Abunai kara, sawaru na.", id:"Berbahaya, jangan disentuh."},
              negatif:null,
              tanya:null}}
  ]}
];
