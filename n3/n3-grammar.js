// ===================================================================
// Qategori Nihongo - Materi Bunpou (文法) JLPT N3
// window.N3_GRAMMAR: array bab, tiap bab punya beberapa pola.
// ===================================================================
window.N3_GRAMMAR = [

  {bab:1, judul:"Alasan & Akibat", pola:[
    {bentuk:"〜ため(に)", arti:"karena ~ / demi ~", penjelasan:"Menyatakan alasan (formal) atau tujuan. Diikuti kata benda+の, kata kerja bentuk kamus, atau kata sifat. Lebih formal daripada から.",
     rumus:"Kata benda + の + ため（に）／ kata kerja bentuk kamus + ため（に）／ kata sifat-い + ため（に）、kata sifat-な + な + ため（に）\nCatatan: untuk tujuan biasanya dipakai ために, untuk alasan cukup ため",
     contoh:[
       {jp:"事故のため、電車が遅れています。", romaji:"Jiko no tame, densha ga okurete imasu.", id:"Karena kecelakaan, kereta terlambat."},
       {jp:"家族を養うために、一生懸命働いています。", romaji:"Kazoku o yashinau tame ni, isshoukenmei hataraite imasu.", id:"Demi menafkahi keluarga, saya bekerja keras."}
     ],
     kalimat:{positif:{jp:"病気のため、今日は会社を休みます。", romaji:"Byouki no tame, kyou wa kaisha o yasumimasu.", id:"Karena sakit, hari ini saya libur kerja."},
              negatif:{jp:"資金不足のため、計画は進みませんでした。", romaji:"Shikin busoku no tame, keikaku wa susumimasen deshita.", id:"Karena kekurangan dana, rencananya tidak berjalan."},
              tanya:{jp:"何のために日本語を勉強していますか。", romaji:"Nan no tame ni nihongo o benkyou shite imasu ka.", id:"Untuk apa kamu belajar bahasa Jepang?"}}},
    {bentuk:"〜おかげで", arti:"berkat ~", penjelasan:"Menyatakan akibat positif berkat sesuatu/seseorang. Nuansa rasa terima kasih.",
     rumus:"Kata benda + の + おかげで／ kata kerja bentuk biasa + おかげで／ kata sifat-い + おかげで、kata sifat-な + な + おかげで",
     contoh:[
       {jp:"先生のおかげで、試験に合格できました。", romaji:"Sensei no okage de, shiken ni goukaku dekimashita.", id:"Berkat guru, saya bisa lulus ujian."},
       {jp:"天気が良かったおかげで、旅行が楽しかった。", romaji:"Tenki ga yokatta okage de, ryokou ga tanoshikatta.", id:"Berkat cuaca yang bagus, liburannya menyenangkan."}
     ],
     kalimat:{positif:{jp:"友達が手伝ってくれたおかげで、引っ越しが早く終わりました。", romaji:"Tomodachi ga tetsudatte kureta okage de, hikkoshi ga hayaku owarimashita.", id:"Berkat teman membantu, pindahan selesai lebih cepat."},
              negatif:{jp:"先生が注意してくれたおかげで、大きなミスをしませんでした。", romaji:"Sensei ga chuui shite kureta okage de, ookina misu o shimasen deshita.", id:"Berkat diingatkan guru, saya tidak membuat kesalahan besar."},
              tanya:{jp:"あなたが元気になったのは、誰のおかげですか。", romaji:"Anata ga genki ni natta no wa, dare no okage desu ka.", id:"Berkat siapa kamu jadi sehat kembali?"}}},
    {bentuk:"〜せいで", arti:"gara-gara ~", penjelasan:"Menyatakan akibat negatif, menyalahkan sesuatu/seseorang. Kebalikan dari おかげで.",
     rumus:"Kata benda + の + せいで／ kata kerja bentuk biasa + せいで／ kata sifat-い + せいで、kata sifat-な + な + せいで",
     contoh:[
       {jp:"渋滞のせいで、会議に遅れた。", romaji:"Juutai no sei de, kaigi ni okureta.", id:"Gara-gara macet, saya terlambat rapat."},
       {jp:"寝坊したせいで、朝ごはんを食べられなかった。", romaji:"Nebou shita sei de, asagohan o taberarenakatta.", id:"Gara-gara kesiangan, saya tidak sempat sarapan."}
     ],
     kalimat:{positif:{jp:"電車が止まったせいで、会社に遅刻しました。", romaji:"Densha ga tomatta sei de, kaisha ni chikoku shimashita.", id:"Gara-gara kereta berhenti, saya terlambat ke kantor."},
              negatif:{jp:"雨のせいで、試合ができませんでした。", romaji:"Ame no sei de, shiai ga dekimasen deshita.", id:"Gara-gara hujan, pertandingannya tidak bisa dilaksanakan."},
              tanya:{jp:"誰のせいで遅れたんですか。", romaji:"Dare no sei de okureta n desu ka.", id:"Gara-gara siapa kamu terlambat?"}}},
    {bentuk:"〜ことから", arti:"berdasarkan hal bahwa ~ / karena ~", penjelasan:"Menyatakan alasan yang menjadi dasar suatu kesimpulan/nama, sering dipakai dalam penjelasan asal-usul.",
     rumus:"Kata kerja / kata sifat bentuk biasa + ことから",
     contoh:[
       {jp:"この町は温泉が多いことから「温泉の町」と呼ばれている。", romaji:"Kono machi wa onsen ga ooi koto kara \"onsen no machi\" to yobarete iru.", id:"Karena banyak pemandian air panas, kota ini disebut \"kota onsen\"."},
       {jp:"顔が似ていることから、姉妹だとわかった。", romaji:"Kao ga nite iru koto kara, shimai da to wakatta.", id:"Karena wajahnya mirip, jadi ketahuan kalau mereka bersaudara."}
     ],
     kalimat:{positif:{jp:"形が富士山に似ていることから、この山は「小富士」と呼ばれています。", romaji:"Katachi ga Fujisan ni nite iru koto kara, kono yama wa \"Kofuji\" to yobarete imasu.", id:"Karena bentuknya mirip Gunung Fuji, gunung ini disebut \"Fuji Kecil\"."},
              negatif:{jp:"資料が少ないことから、詳しいことは分かりません。", romaji:"Shiryou ga sukunai koto kara, kuwashii koto wa wakarimasen.", id:"Karena datanya sedikit, detailnya tidak diketahui."},
              tanya:null}},
    {bentuk:"〜あまり", arti:"karena terlalu ~", penjelasan:"Menyatakan bahwa suatu keadaan/perasaan berlebihan menyebabkan akibat tertentu (biasanya negatif).",
     rumus:"Kata benda + の + あまり／ kata kerja bentuk kamus + あまり／ kata sifat-な + な + あまり\nCatatan: kata sifat-い diubah jadi kata benda dulu, misalnya 嬉しい → 嬉しさのあまり",
     contoh:[
       {jp:"緊張のあまり、声が震えてしまった。", romaji:"Kinchou no amari, koe ga furuete shimatta.", id:"Karena terlalu tegang, suara saya sampai bergetar."},
       {jp:"嬉しさのあまり、涙が出た。", romaji:"Ureshisa no amari, namida ga deta.", id:"Karena terlalu senang, air mata saya keluar."}
     ],
     kalimat:{positif:{jp:"悲しみのあまり、泣き出してしまいました。", romaji:"Kanashimi no amari, nakidashite shimaimashita.", id:"Karena terlalu sedih, saya sampai menangis."},
              negatif:{jp:"緊張するあまり、名前を言えませんでした。", romaji:"Kinchou suru amari, namae o iemasen deshita.", id:"Karena terlalu gugup, saya tidak bisa menyebutkan nama."},
              tanya:null}}
  ]},

  {bab:2, judul:"Syarat & Pengandaian", pola:[
    {bentuk:"〜さえ〜ば", arti:"asalkan ~", penjelasan:"Menyatakan syarat minimal yang cukup untuk terjadinya sesuatu. Pola: N/Vます形+さえ+すれば/条件形.",
     rumus:"Kata benda + さえ + あれば／ kata kerja bentuk-ます (buang ます) + さえすれば",
     contoh:[
       {jp:"お金さえあれば、何でも買える。", romaji:"Okane sae areba, nan demo kaeru.", id:"Asalkan ada uang, apa saja bisa dibeli."},
       {jp:"練習さえすれば、上手になります。", romaji:"Renshuu sae sureba, jouzu ni narimasu.", id:"Asalkan berlatih, pasti akan mahir."}
     ],
     kalimat:{positif:{jp:"時間さえあれば、ゆっくり旅行したいです。", romaji:"Jikan sae areba, yukkuri ryokou shitai desu.", id:"Asalkan ada waktu, saya ingin jalan-jalan santai."},
              negatif:{jp:"この薬さえ飲めば、もう病院へ行かなくても大丈夫です。", romaji:"Kono kusuri sae nomeba, mou byouin e ikanakute mo daijoubu desu.", id:"Asalkan minum obat ini, tidak perlu ke rumah sakit lagi."},
              tanya:{jp:"お金さえあれば幸せですか。", romaji:"Okane sae areba shiawase desu ka.", id:"Asalkan ada uang, apakah kamu bahagia?"}}},
    {bentuk:"〜としたら／とすれば", arti:"seandainya ~", penjelasan:"Mengandaikan suatu situasi hipotetis lalu menyampaikan konsekuensinya.",
     rumus:"Kata kerja / kata sifat / kata benda bentuk biasa + としたら／とすれば",
     contoh:[
       {jp:"宝くじが当たったとしたら、何を買いますか。", romaji:"Takarakuji ga atatta to shitara, nani o kaimasu ka.", id:"Seandainya menang lotre, kamu akan membeli apa?"},
       {jp:"もし失敗するとすれば、準備不足が原因だろう。", romaji:"Moshi shippai suru to sureba, junbi busoku ga gen'in darou.", id:"Kalau seandainya gagal, penyebabnya mungkin kurang persiapan."}
     ],
     kalimat:{positif:{jp:"明日雨だとしたら、ピクニックは中止です。", romaji:"Ashita ame da to shitara, pikunikku wa chuushi desu.", id:"Seandainya besok hujan, pikniknya dibatalkan."},
              negatif:{jp:"もし彼が来ないとしたら、会議は始められません。", romaji:"Moshi kare ga konai to shitara, kaigi wa hajimeraremasen.", id:"Seandainya dia tidak datang, rapat tidak bisa dimulai."},
              tanya:{jp:"もし一日だけ自由だとしたら、何をしますか。", romaji:"Moshi ichinichi dake jiyuu da to shitara, nani o shimasu ka.", id:"Seandainya bebas satu hari saja, kamu akan melakukan apa?"}}},
    {bentuk:"〜ば〜ほど", arti:"semakin ~ semakin ~", penjelasan:"Menyatakan perubahan berbanding lurus: semakin A, semakin B.",
     rumus:"Kata kerja bentuk-ば + kata kerja bentuk kamus + ほど／ kata sifat-い bentuk-ければ + kata sifat-い + ほど／ kata sifat-な + であればあるほど",
     contoh:[
       {jp:"漢字は勉強すればするほど面白くなる。", romaji:"Kanji wa benkyou sureba suru hodo omoshiroku naru.", id:"Kanji, semakin dipelajari semakin menarik."},
       {jp:"このゲームは難しければ難しいほど楽しい。", romaji:"Kono geemu wa muzukashikereba muzukashii hodo tanoshii.", id:"Game ini, semakin sulit semakin menyenangkan."}
     ],
     kalimat:{positif:{jp:"本を読めば読むほど、新しい言葉を覚えます。", romaji:"Hon o yomeba yomu hodo, atarashii kotoba o oboemasu.", id:"Semakin banyak membaca buku, semakin banyak kata baru yang diingat."},
              negatif:{jp:"考えれば考えるほど、分からなくなります。", romaji:"Kangaereba kangaeru hodo, wakaranaku narimasu.", id:"Semakin dipikirkan, semakin tidak paham."},
              tanya:{jp:"勉強すればするほど、楽しくなりますか。", romaji:"Benkyou sureba suru hodo, tanoshiku narimasu ka.", id:"Apakah semakin belajar, semakin menyenangkan?"}}},
    {bentuk:"〜たとえ〜ても", arti:"walaupun (seandainya) ~", penjelasan:"Menyatakan bahwa hasilnya tetap sama meskipun syarat hipotetis terpenuhi. Sering berpasangan dengan ても/でも.",
     rumus:"たとえ + kata kerja bentuk-て + も／ たとえ + kata sifat-い (buang い) + くても／ たとえ + kata benda・kata sifat-な + でも",
     contoh:[
       {jp:"たとえ雨が降っても、試合は行われます。", romaji:"Tatoe ame ga futte mo, shiai wa okonawaremasu.", id:"Walaupun hujan turun, pertandingan tetap dilaksanakan."},
       {jp:"たとえ無理だとしても、挑戦してみたい。", romaji:"Tatoe muri da to shite mo, chousen shite mitai.", id:"Walaupun seandainya mustahil, saya ingin mencobanya."}
     ],
     kalimat:{positif:{jp:"たとえ忙しくても、家族との時間を作ります。", romaji:"Tatoe isogashikute mo, kazoku to no jikan o tsukurimasu.", id:"Walaupun sibuk, saya tetap meluangkan waktu untuk keluarga."},
              negatif:{jp:"たとえ反対されても、あきらめません。", romaji:"Tatoe hantai sarete mo, akiramemasen.", id:"Walaupun ditentang, saya tidak akan menyerah."},
              tanya:{jp:"たとえ雨でも、行きますか。", romaji:"Tatoe ame demo, ikimasu ka.", id:"Walaupun hujan, kamu tetap pergi?"}}},
    {bentuk:"〜ないことには", arti:"kalau tidak ~ (maka tidak akan)", penjelasan:"Menyatakan bahwa tanpa syarat tersebut, hal berikutnya tidak dapat terjadi.",
     rumus:"Kata kerja bentuk-ない + ことには（〜ない）\nCatatan: kalimat utamanya hampir selalu negatif, artinya \"kalau tidak ~, maka tidak akan ~\"",
     contoh:[
       {jp:"実際に見ないことには、決められません。", romaji:"Jissai ni minai koto ni wa, kimeraremasen.", id:"Kalau tidak lihat langsung, saya tidak bisa memutuskan."},
       {jp:"やってみないことには、成功するかわからない。", romaji:"Yatte minai koto ni wa, seikou suru ka wakaranai.", id:"Kalau tidak mencobanya, tidak akan tahu apakah berhasil."}
     ],
     kalimat:{positif:{jp:"練習しないことには、上手になりません。", romaji:"Renshuu shinai koto ni wa, jouzu ni narimasen.", id:"Kalau tidak berlatih, tidak akan jadi mahir."},
              negatif:null,
              tanya:null}}
  ]},

  {bab:3, judul:"Ungkapan Waktu", pola:[
    {bentuk:"〜うちに", arti:"selagi ~ (sebelum berubah)", penjelasan:"Menyatakan melakukan sesuatu selama suatu kondisi masih berlangsung, sebelum berubah.",
     rumus:"Kata kerja bentuk-て + いるうちに／ kata kerja bentuk-ない + うちに／ kata sifat-い + うちに、kata sifat-な + な + うちに／ kata benda + の + うちに",
     contoh:[
       {jp:"温かいうちに食べてください。", romaji:"Atatakai uchi ni tabete kudasai.", id:"Silakan makan selagi masih hangat."},
       {jp:"若いうちにいろいろな経験をしたほうがいい。", romaji:"Wakai uchi ni iroiro na keiken o shita hou ga ii.", id:"Sebaiknya mencoba banyak pengalaman selagi masih muda."}
     ],
     kalimat:{positif:{jp:"雨が降らないうちに、買い物へ行ってきます。", romaji:"Ame ga furanai uchi ni, kaimono e itte kimasu.", id:"Selagi hujan belum turun, saya pergi belanja dulu."},
              negatif:{jp:"若いうちに勉強しなかったことを後悔しています。", romaji:"Wakai uchi ni benkyou shinakatta koto o koukai shite imasu.", id:"Saya menyesal tidak belajar selagi masih muda."},
              tanya:{jp:"明るいうちに帰れますか。", romaji:"Akarui uchi ni kaeremasu ka.", id:"Bisa pulang selagi masih terang?"}}},
    {bentuk:"〜間に", arti:"selama ~ (di sela waktu itu)", penjelasan:"Menyatakan sesuatu terjadi di dalam rentang waktu tertentu (sekali saja, bukan berkelanjutan).",
     rumus:"Kata kerja bentuk-て + いる間に／ kata kerja bentuk kamus + 間に／ kata benda + の + 間に",
     contoh:[
       {jp:"子供が寝ている間に、家事を済ませた。", romaji:"Kodomo ga nete iru aida ni, kaji o sumaseta.", id:"Selama anak sedang tidur, saya menyelesaikan pekerjaan rumah."},
       {jp:"休憩の間に、コーヒーを飲んだ。", romaji:"Kyuukei no aida ni, koohii o nonda.", id:"Di sela istirahat, saya minum kopi."}
     ],
     kalimat:{positif:{jp:"母が料理している間に、私は部屋を掃除しました。", romaji:"Haha ga ryouri shite iru aida ni, watashi wa heya o souji shimashita.", id:"Selama ibu memasak, saya membersihkan kamar."},
              negatif:{jp:"夏休みの間に、一度も海へ行きませんでした。", romaji:"Natsuyasumi no aida ni, ichido mo umi e ikimasen deshita.", id:"Selama liburan musim panas, saya tidak pergi ke laut sekali pun."},
              tanya:{jp:"留守の間に、誰か来ましたか。", romaji:"Rusu no aida ni, dareka kimashita ka.", id:"Selama saya tidak di rumah, apakah ada yang datang?"}}},
    {bentuk:"〜たとたん(に)", arti:"begitu ~ langsung ~", penjelasan:"Menyatakan sesuatu terjadi persis setelah suatu aksi selesai, tanpa jeda, sering mengandung kejutan.",
     rumus:"Kata kerja bentuk-た + とたん（に）",
     contoh:[
       {jp:"ドアを開けたとたん、猫が飛び出した。", romaji:"Doa o aketa totan, neko ga tobidashita.", id:"Begitu pintu dibuka, kucingnya langsung melompat keluar."},
       {jp:"彼の顔を見たとたん、名前を思い出した。", romaji:"Kare no kao o mita totan, namae o omoidashita.", id:"Begitu melihat wajahnya, saya langsung ingat namanya."}
     ],
     kalimat:{positif:{jp:"家を出たとたん、雨が降り出しました。", romaji:"Ie o deta totan, ame ga furidashimashita.", id:"Begitu keluar rumah, hujan langsung turun."},
              negatif:{jp:"立ち上がったとたん、めまいがして歩けなくなった。", romaji:"Tachiagatta totan, memai ga shite arukenaku natta.", id:"Begitu berdiri, saya pusing dan jadi tidak bisa berjalan."},
              tanya:{jp:"家を出たとたん雨が降ったんですか。", romaji:"Ie o deta totan ame ga futta n desu ka.", id:"Begitu keluar rumah langsung hujan, ya?"}}},
    {bentuk:"〜て以来", arti:"sejak ~", penjelasan:"Menyatakan suatu keadaan berlanjut sejak suatu peristiwa terjadi.",
     rumus:"Kata kerja bentuk-て + 以来",
     contoh:[
       {jp:"日本に来て以来、一度も国に帰っていません。", romaji:"Nihon ni kite irai, ichido mo kuni ni kaette imasen.", id:"Sejak datang ke Jepang, saya belum pernah pulang ke negara asal sekali pun."},
       {jp:"卒業して以来、彼とは会っていない。", romaji:"Sotsugyou shite irai, kare to wa atte inai.", id:"Sejak lulus, saya belum pernah bertemu dengannya."}
     ],
     kalimat:{positif:{jp:"引っ越して以来、毎日自転車で通勤しています。", romaji:"Hikkoshite irai, mainichi jitensha de tsuukin shite imasu.", id:"Sejak pindah rumah, setiap hari saya berangkat kerja naik sepeda."},
              negatif:{jp:"けがをして以来、サッカーをしていません。", romaji:"Kega o shite irai, sakkaa o shite imasen.", id:"Sejak cedera, saya tidak bermain sepak bola."},
              tanya:{jp:"日本に来て以来、国へ帰りましたか。", romaji:"Nihon ni kite irai, kuni e kaerimashita ka.", id:"Sejak datang ke Jepang, apakah kamu pernah pulang ke negara asal?"}}},
    {bentuk:"〜たびに", arti:"setiap kali ~", penjelasan:"Menyatakan sesuatu selalu terjadi setiap kali suatu peristiwa/tindakan berlangsung.",
     rumus:"Kata kerja bentuk kamus + たびに／ kata benda + の + たびに",
     contoh:[
       {jp:"この写真を見るたびに、故郷を思い出す。", romaji:"Kono shashin o miru tabi ni, kokyou o omoidasu.", id:"Setiap kali melihat foto ini, saya teringat kampung halaman."},
       {jp:"彼女に会うたびに、元気をもらう。", romaji:"Kanojo ni au tabi ni, genki o morau.", id:"Setiap kali bertemu dia, saya jadi bersemangat."}
     ],
     kalimat:{positif:{jp:"試験のたびに、とても緊張します。", romaji:"Shiken no tabi ni, totemo kinchou shimasu.", id:"Setiap kali ujian, saya sangat gugup."},
              negatif:{jp:"この歌を聞くたびに、涙が止まらなくなります。", romaji:"Kono uta o kiku tabi ni, namida ga tomaranaku narimasu.", id:"Setiap kali mendengar lagu ini, air mata saya tidak berhenti."},
              tanya:{jp:"この店に来るたびに、同じものを注文しますか。", romaji:"Kono mise ni kuru tabi ni, onaji mono o chuumon shimasu ka.", id:"Setiap kali datang ke toko ini, apakah kamu memesan menu yang sama?"}}}
  ]},

  {bab:4, judul:"Perkiraan & Kemungkinan", pola:[
    {bentuk:"〜らしい", arti:"katanya ~ / kelihatannya ~", penjelasan:"Perkiraan berdasarkan informasi dari luar (dengar/baca). Berbeda dengan ようだ yang lebih berdasar pengamatan langsung.",
     rumus:"Kata kerja / kata sifat-い bentuk biasa + らしい／ kata sifat-な + らしい／ kata benda + らしい\n〜らしいです / 〜らしくありません / 〜らしいですか",
     contoh:[
       {jp:"天気予報によると、明日は雨らしい。", romaji:"Tenki yohou ni yoru to, ashita wa ame rashii.", id:"Menurut ramalan cuaca, katanya besok akan hujan."},
       {jp:"あの店のラーメンはとても美味しいらしい。", romaji:"Ano mise no raamen wa totemo oishii rashii.", id:"Katanya ramen di toko itu sangat enak."}
     ],
     kalimat:{positif:{jp:"彼は来月、結婚するらしいです。", romaji:"Kare wa raigetsu, kekkon suru rashii desu.", id:"Katanya dia akan menikah bulan depan."},
              negatif:{jp:"そんなミスをするなんて、彼らしくありません。", romaji:"Sonna misu o suru nante, kare rashiku arimasen.", id:"Melakukan kesalahan seperti itu tidak seperti dirinya."},
              tanya:{jp:"明日は晴れるらしいですか。", romaji:"Ashita wa hareru rashii desu ka.", id:"Katanya besok cerah, ya?"}}},
    {bentuk:"〜ようだ", arti:"sepertinya ~ (berdasarkan pengamatan)", penjelasan:"Perkiraan subjektif berdasarkan apa yang dilihat/dirasakan sendiri oleh pembicara.",
     rumus:"Kata kerja / kata sifat-い bentuk biasa + ようだ／ kata sifat-な + な + ようだ／ kata benda + の + ようだ\n〜ようです / 〜ようではありません / 〜ようですか",
     contoh:[
       {jp:"隣の部屋に誰かいるようだ。", romaji:"Tonari no heya ni dareka iru you da.", id:"Sepertinya ada seseorang di kamar sebelah."},
       {jp:"彼は今日、元気がないようだ。", romaji:"Kare wa kyou, genki ga nai you da.", id:"Sepertinya dia hari ini kurang bersemangat."}
     ],
     kalimat:{positif:{jp:"彼はもう帰ったようです。", romaji:"Kare wa mou kaetta you desu.", id:"Sepertinya dia sudah pulang."},
              negatif:{jp:"今日は雨が降らないようです。", romaji:"Kyou wa ame ga furanai you desu.", id:"Sepertinya hari ini tidak akan hujan."},
              tanya:{jp:"彼は疲れているようですか。", romaji:"Kare wa tsukarete iru you desu ka.", id:"Apakah dia kelihatan lelah?"}}},
    {bentuk:"〜みたいだ", arti:"kelihatannya ~ (versi santai dari ようだ)", penjelasan:"Sama makna dengan ようだ tetapi digunakan dalam percakapan santai (bisa langsung menempel ke kata benda/na-keiyoushi tanpa の/な).",
     rumus:"Kata kerja / kata sifat / kata benda bentuk biasa + みたいだ（kata benda dan kata sifat-な tidak perlu の・な）\n〜みたいです / 〜みたいじゃありません / 〜みたいですか",
     contoh:[
       {jp:"外は雨が降っているみたいだ。", romaji:"Soto wa ame ga futte iru mitai da.", id:"Kelihatannya di luar sedang hujan."},
       {jp:"彼女は猫みたいな性格だ。", romaji:"Kanojo wa neko mitai na seikaku da.", id:"Kepribadiannya seperti kucing."}
     ],
     kalimat:{positif:{jp:"あの人は先生みたいです。", romaji:"Ano hito wa sensei mitai desu.", id:"Orang itu kelihatannya seperti guru."},
              negatif:{jp:"今日はあまり寒くないみたいです。", romaji:"Kyou wa amari samukunai mitai desu.", id:"Hari ini kelihatannya tidak terlalu dingin."},
              tanya:{jp:"外、雨みたいですか。", romaji:"Soto, ame mitai desu ka.", id:"Di luar, kelihatannya hujan, ya?"}}},
    {bentuk:"〜かもしれない", arti:"mungkin ~", penjelasan:"Menyatakan kemungkinan dengan tingkat keyakinan rendah-sedang.",
     rumus:"Kata kerja / kata sifat-い bentuk biasa + かもしれない／ kata sifat-な + かもしれない／ kata benda + かもしれない\n〜かもしれません（bentuk sopan）",
     contoh:[
       {jp:"彼は今日来ないかもしれない。", romaji:"Kare wa kyou konai kamoshirenai.", id:"Mungkin dia hari ini tidak datang."},
       {jp:"このニュースはうそかもしれない。", romaji:"Kono nyuusu wa uso kamoshirenai.", id:"Berita ini mungkin bohong."}
     ],
     kalimat:{positif:{jp:"明日は雪が降るかもしれません。", romaji:"Ashita wa yuki ga furu kamoshiremasen.", id:"Besok mungkin turun salju."},
              negatif:{jp:"彼は今日、来られないかもしれません。", romaji:"Kare wa kyou, korarenai kamoshiremasen.", id:"Dia mungkin tidak bisa datang hari ini."},
              tanya:null}},
    {bentuk:"〜にちがいない", arti:"pasti ~", penjelasan:"Menyatakan keyakinan tinggi bahwa sesuatu benar, berdasarkan bukti/alasan kuat.",
     rumus:"Kata kerja / kata sifat-い bentuk biasa + に違いない／ kata sifat-な + に違いない／ kata benda + に違いない\n〜に違いありません（bentuk sopan）",
     contoh:[
       {jp:"この字は田中さんが書いたに違いない。", romaji:"Kono ji wa Tanaka-san ga kaita ni chigainai.", id:"Tulisan ini pasti ditulis oleh Pak/Bu Tanaka."},
       {jp:"あんなに練習したのだから、合格するに違いない。", romaji:"Anna ni renshuu shita no dakara, goukaku suru ni chigainai.", id:"Karena sudah berlatih sebanyak itu, pasti akan lulus."}
     ],
     kalimat:{positif:{jp:"彼はもう知っているに違いありません。", romaji:"Kare wa mou shitte iru ni chigai arimasen.", id:"Dia pasti sudah tahu."},
              negatif:{jp:"そんな話、本当ではないに違いありません。", romaji:"Sonna hanashi, hontou de wa nai ni chigai arimasen.", id:"Cerita seperti itu pasti tidak benar."},
              tanya:null}}
  ]},

  {bab:5, judul:"Perubahan & Kecenderungan", pola:[
    {bentuk:"〜ようになる", arti:"menjadi bisa/terbiasa ~", penjelasan:"Menyatakan perubahan kemampuan atau kebiasaan dari tidak bisa/tidak terjadi menjadi bisa/terjadi.",
     rumus:"Kata kerja bentuk kamus / bentuk potensial + ようになる\n〜ようになります / 〜ようになりましたか",
     contoh:[
       {jp:"毎日練習して、泳げるようになった。", romaji:"Mainichi renshuu shite, oyogeru you ni natta.", id:"Karena berlatih tiap hari, saya jadi bisa berenang."},
       {jp:"最近、野菜を食べるようになった。", romaji:"Saikin, yasai o taberu you ni natta.", id:"Akhir-akhir ini, saya jadi (terbiasa) makan sayur."}
     ],
     kalimat:{positif:{jp:"漢字が読めるようになりました。", romaji:"Kanji ga yomeru you ni narimashita.", id:"Saya jadi bisa membaca kanji."},
              negatif:null,
              tanya:{jp:"日本語が話せるようになりましたか。", romaji:"Nihongo ga hanaseru you ni narimashita ka.", id:"Apakah kamu sudah jadi bisa berbahasa Jepang?"}}},
    {bentuk:"〜つつある", arti:"sedang berlangsung menuju ~", penjelasan:"Menyatakan suatu perubahan sedang berlangsung secara bertahap (gaya formal/tulisan).",
     rumus:"Kata kerja bentuk-ます (buang ます) + つつある\n〜つつあります / 〜つつありますか",
     contoh:[
       {jp:"景気は少しずつ回復しつつある。", romaji:"Keiki wa sukoshizutsu kaifuku shitsutsu aru.", id:"Kondisi ekonomi sedang berangsur pulih."},
       {jp:"高齢化が進みつつある社会。", romaji:"Koureika ga susumitsutsu aru shakai.", id:"Masyarakat yang penuaan populasinya sedang berkembang."}
     ],
     kalimat:{positif:{jp:"この町の人口は増えつつあります。", romaji:"Kono machi no jinkou wa fuetsutsu arimasu.", id:"Populasi kota ini sedang bertambah."},
              negatif:null,
              tanya:{jp:"景気は回復しつつありますか。", romaji:"Keiki wa kaifuku shitsutsu arimasu ka.", id:"Apakah kondisi ekonomi sedang pulih?"}}},
    {bentuk:"〜がちだ", arti:"cenderung sering ~", penjelasan:"Menyatakan kecenderungan suatu hal (biasanya negatif) sering terjadi.",
     rumus:"Kata kerja bentuk-ます (buang ます) + がちだ／ kata benda + がちだ\n〜がちです / 〜がちですか",
     contoh:[
       {jp:"最近、体調を崩しがちだ。", romaji:"Saikin, taichou o kuzushigachi da.", id:"Akhir-akhir ini, kondisi tubuh saya cenderung sering drop."},
       {jp:"雨の日は忘れ物をしがちだ。", romaji:"Ame no hi wa wasuremono o shigachi da.", id:"Di hari hujan, cenderung sering lupa barang."}
     ],
     kalimat:{positif:{jp:"冬は風邪を引きがちです。", romaji:"Fuyu wa kaze o hikigachi desu.", id:"Di musim dingin, saya cenderung mudah masuk angin."},
              negatif:null,
              tanya:{jp:"あなたは忘れ物をしがちですか。", romaji:"Anata wa wasuremono o shigachi desu ka.", id:"Apakah kamu cenderung sering lupa barang?"}}},
    {bentuk:"〜っぽい", arti:"kelihatan seperti ~ / mudah ~", penjelasan:"Menyatakan kesan atau kecenderungan suatu sifat (agak informal).",
     rumus:"Kata benda + っぽい／ kata sifat-い (buang い) + っぽい／ kata kerja bentuk-ます (buang ます) + っぽい\n〜っぽいです / 〜っぽくありません / 〜っぽいですか",
     contoh:[
       {jp:"彼は子供っぽい性格だ。", romaji:"Kare wa kodomoppoi seikaku da.", id:"Dia berkepribadian seperti anak kecil."},
       {jp:"このシャツは白っぽい色だ。", romaji:"Kono shatsu wa shiroppoi iro da.", id:"Kemeja ini warnanya keputih-putihan."}
     ],
     kalimat:{positif:{jp:"彼は怒りっぽい性格です。", romaji:"Kare wa okorippoi seikaku desu.", id:"Dia berwatak mudah marah."},
              negatif:{jp:"彼女は子供っぽくありません。", romaji:"Kanojo wa kodomoppoku arimasen.", id:"Dia tidak kekanak-kanakan."},
              tanya:{jp:"この色、少し黄色っぽいですか。", romaji:"Kono iro, sukoshi kiiroppoi desu ka.", id:"Warna ini agak kekuningan, ya?"}}},
    {bentuk:"〜気味", arti:"agak/sedikit ~ (kecenderungan ringan)", penjelasan:"Menyatakan kecenderungan ringan pada suatu keadaan (biasanya negatif), dilekatkan pada kata benda/kata kerja ます形.",
     rumus:"Kata benda + 気味／ kata kerja bentuk-ます (buang ます) + 気味\n〜気味です / 〜気味ですか",
     contoh:[
       {jp:"最近、疲れ気味です。", romaji:"Saikin, tsukare-gimi desu.", id:"Akhir-akhir ini agak lelah."},
       {jp:"風邪気味なので、早く寝ます。", romaji:"Kaze-gimi na node, hayaku nemasu.", id:"Karena agak flu, saya akan tidur lebih awal."}
     ],
     kalimat:{positif:{jp:"最近、少し太り気味です。", romaji:"Saikin, sukoshi futorigimi desu.", id:"Akhir-akhir ini badan saya agak gemuk."},
              negatif:null,
              tanya:{jp:"風邪気味ですか。大丈夫ですか。", romaji:"Kaze-gimi desu ka. Daijoubu desu ka.", id:"Kamu agak flu, ya? Kamu baik-baik saja?"}}}
  ]},

  {bab:6, judul:"Kewajiban & Larangan", pola:[
    {bentuk:"〜べきだ", arti:"seharusnya ~", penjelasan:"Menyatakan kewajiban moral/anjuran kuat bahwa sesuatu sepatutnya dilakukan.",
     rumus:"Kata kerja bentuk kamus + べきだ（する → するべきだ／すべきだ）\n〜べきです / 〜べきではありません / 〜べきですか",
     contoh:[
       {jp:"約束は守るべきだ。", romaji:"Yakusoku wa mamoru beki da.", id:"Janji seharusnya ditepati."},
       {jp:"もっと早く相談するべきだった。", romaji:"Motto hayaku soudan suru beki datta.", id:"Seharusnya saya berkonsultasi lebih cepat."}
     ],
     kalimat:{positif:{jp:"学生は毎日勉強するべきです。", romaji:"Gakusei wa mainichi benkyou suru beki desu.", id:"Pelajar seharusnya belajar setiap hari."},
              negatif:{jp:"人の悪口を言うべきではありません。", romaji:"Hito no warukuchi o iu beki de wa arimasen.", id:"Kita tidak seharusnya menjelekkan orang lain."},
              tanya:{jp:"謝るべきですか。", romaji:"Ayamaru beki desu ka.", id:"Apakah saya seharusnya minta maaf?"}}},
    {bentuk:"〜わけにはいかない", arti:"tidak bisa begitu saja ~", penjelasan:"Menyatakan tidak bisa melakukan sesuatu karena alasan sosial/moral/tanggung jawab, walau ingin.",
     rumus:"Kata kerja bentuk kamus + わけにはいかない／ kata kerja bentuk-ない + わけにはいかない\nCatatan: bentuknya sudah negatif, artinya \"tidak bisa begitu saja ~\"",
     contoh:[
       {jp:"明日は大事な会議があるので、休むわけにはいかない。", romaji:"Ashita wa daiji na kaigi ga aru node, yasumu wake ni wa ikanai.", id:"Karena besok ada rapat penting, saya tidak bisa begitu saja libur."},
       {jp:"約束したのだから、行かないわけにはいかない。", romaji:"Yakusoku shita no dakara, ikanai wake ni wa ikanai.", id:"Karena sudah berjanji, saya tidak bisa begitu saja tidak pergi."}
     ],
     kalimat:{positif:{jp:"大切な仕事があるので、途中で帰るわけにはいきません。", romaji:"Taisetsu na shigoto ga aru node, tochuu de kaeru wake ni wa ikimasen.", id:"Karena ada pekerjaan penting, saya tidak bisa pulang di tengah jalan."},
              negatif:null,
              tanya:{jp:"帰るわけにはいかないんですか。", romaji:"Kaeru wake ni wa ikanai n desu ka.", id:"Jadi kamu tidak bisa pulang begitu saja, ya?"}}},
    {bentuk:"〜ざるをえない", arti:"terpaksa ~", penjelasan:"Menyatakan keadaan di mana pembicara terpaksa melakukan sesuatu meski tidak ingin (bentuk formal, dari Vない形 diganti ざるを得ない, kecuali する→せざるを得ない).",
     rumus:"Kata kerja bentuk-ない (buang ない) + ざるを得ない（する → せざるを得ない）\n〜ざるを得ません / 〜ざるを得ませんでした",
     contoh:[
       {jp:"上司の命令なので、従わざるを得ない。", romaji:"Joushi no meirei na node, shitagawazaru o enai.", id:"Karena perintah atasan, saya terpaksa mematuhinya."},
       {jp:"台風のため、旅行を中止せざるを得なかった。", romaji:"Taifuu no tame, ryokou o chuushi sezaru o enakatta.", id:"Karena topan, terpaksa membatalkan perjalanan."}
     ],
     kalimat:{positif:{jp:"証拠があるので、認めざるを得ません。", romaji:"Shouko ga aru node, mitomezaru o emasen.", id:"Karena ada bukti, saya terpaksa mengakuinya."},
              negatif:null,
              tanya:null}},
    {bentuk:"〜ことになっている", arti:"sudah ditetapkan/aturannya ~", penjelasan:"Menyatakan aturan, jadwal, atau kesepakatan yang berlaku secara tetap.",
     rumus:"Kata kerja bentuk kamus / bentuk-ない + ことになっている\n〜ことになっています / 〜ことになっていません / 〜ことになっていますか",
     contoh:[
       {jp:"このクラスでは日本語で話すことになっている。", romaji:"Kono kurasu de wa nihongo de hanasu koto ni natte iru.", id:"Di kelas ini sudah menjadi aturan untuk berbicara dalam bahasa Jepang."},
       {jp:"会議は毎週月曜日に行うことになっている。", romaji:"Kaigi wa maishuu getsuyoubi ni okonau koto ni natte iru.", id:"Sudah ditetapkan rapat diadakan setiap hari Senin."}
     ],
     kalimat:{positif:{jp:"この店では、予約をすることになっています。", romaji:"Kono mise de wa, yoyaku o suru koto ni natte imasu.", id:"Di toko ini, aturannya harus reservasi."},
              negatif:{jp:"日曜日は働くことになっていません。", romaji:"Nichiyoubi wa hataraku koto ni natte imasen.", id:"Hari Minggu bukan jadwalnya bekerja."},
              tanya:{jp:"会議は何時から始まることになっていますか。", romaji:"Kaigi wa nanji kara hajimaru koto ni natte imasu ka.", id:"Rapat dijadwalkan mulai jam berapa?"}}},
    {bentuk:"〜ないと(いけない)", arti:"harus ~ (bentuk percakapan)", penjelasan:"Bentuk singkat percakapan dari 〜なければならない, menyatakan kewajiban.",
     rumus:"Kata kerja bentuk-ない + と（いけない）\nCatatan: bentuk percakapan dari 〜なければならない, sering dipotong menjadi 〜ないと",
     contoh:[
       {jp:"もう帰らないと。", romaji:"Mou kaeranai to.", id:"Sudah harus pulang nih."},
       {jp:"早く準備しないと、遅刻するよ。", romaji:"Hayaku junbi shinai to, chikoku suru yo.", id:"Kalau tidak segera bersiap, nanti terlambat lho."}
     ],
     kalimat:{positif:{jp:"もう寝ないと、明日早いんです。", romaji:"Mou nenai to, ashita hayai n desu.", id:"Saya harus tidur sekarang, besok bangun pagi."},
              negatif:null,
              tanya:{jp:"もう帰らないといけないんですか。", romaji:"Mou kaeranai to ikenai n desu ka.", id:"Kamu sudah harus pulang, ya?"}}}
  ]},

  {bab:7, judul:"Kontras & Perlawanan", pola:[
    {bentuk:"〜にもかかわらず", arti:"meskipun ~ (tetap saja)", penjelasan:"Menyatakan hasil yang berlawanan dengan yang diharapkan dari kondisi sebelumnya (formal).",
     rumus:"Kata kerja / kata sifat-い bentuk biasa + にもかかわらず／ kata sifat-な + な + にもかかわらず／ kata benda + にもかかわらず",
     contoh:[
       {jp:"雨が降っているにもかかわらず、試合が行われた。", romaji:"Ame ga futte iru ni mo kakawarazu, shiai ga okonawareta.", id:"Meskipun hujan turun, pertandingan tetap dilaksanakan."},
       {jp:"努力したにもかかわらず、結果は出なかった。", romaji:"Doryoku shita ni mo kakawarazu, kekka wa denakatta.", id:"Meskipun sudah berusaha, hasilnya tidak keluar."}
     ],
     kalimat:{positif:{jp:"忙しいにもかかわらず、彼は手伝ってくれました。", romaji:"Isogashii ni mo kakawarazu, kare wa tetsudatte kuremashita.", id:"Meskipun sibuk, dia tetap membantu saya."},
              negatif:{jp:"たくさん勉強したにもかかわらず、合格できませんでした。", romaji:"Takusan benkyou shita ni mo kakawarazu, goukaku dekimasen deshita.", id:"Meskipun sudah banyak belajar, saya tidak bisa lulus."},
              tanya:null}},
    {bentuk:"〜くせに", arti:"padahal ~ (nada mencela)", penjelasan:"Menyatakan kontras dengan nada kritis/mencela, biasanya pada orang lain.",
     rumus:"Kata kerja / kata sifat-い bentuk biasa + くせに／ kata sifat-な + な + くせに／ kata benda + の + くせに",
     contoh:[
       {jp:"下手なくせに、自信満々だ。", romaji:"Heta na kuse ni, jishin manman da.", id:"Padahal tidak jago, tapi percaya diri sekali."},
       {jp:"知っているくせに、教えてくれない。", romaji:"Shitte iru kuse ni, oshiete kurenai.", id:"Padahal tahu, tapi tidak mau memberi tahu."}
     ],
     kalimat:{positif:{jp:"自分もできないくせに、人に文句ばかり言う。", romaji:"Jibun mo dekinai kuse ni, hito ni monku bakari iu.", id:"Padahal sendiri juga tidak bisa, tapi selalu mengeluh ke orang lain."},
              negatif:{jp:"お金があるくせに、少しも貸してくれない。", romaji:"Okane ga aru kuse ni, sukoshi mo kashite kurenai.", id:"Padahal punya uang, tapi tidak mau meminjamkan sedikit pun."},
              tanya:{jp:"できるくせに、なぜ手伝ってくれないんですか。", romaji:"Dekiru kuse ni, naze tetsudatte kurenai n desu ka.", id:"Padahal bisa, kenapa tidak mau membantu?"}}},
    {bentuk:"〜ものの", arti:"walaupun ~ (tetapi ada kesenjangan)", penjelasan:"Menyatakan kondisi yang diakui benar, tetapi hasil/kelanjutannya tidak sesuai harapan.",
     rumus:"Kata kerja bentuk-た + ものの／ kata sifat-い + ものの、kata sifat-な + な + ものの",
     contoh:[
       {jp:"日本語を勉強したものの、まだ上手に話せない。", romaji:"Nihongo o benkyou shita mono no, mada jouzu ni hanasenai.", id:"Walaupun sudah belajar bahasa Jepang, masih belum bisa bicara dengan lancar."},
       {jp:"薬を飲んだものの、熱が下がらない。", romaji:"Kusuri o nonda mono no, netsu ga sagaranai.", id:"Walaupun sudah minum obat, demamnya tidak turun."}
     ],
     kalimat:{positif:{jp:"日本語を勉強しているものの、会話はまだ難しいです。", romaji:"Nihongo o benkyou shite iru mono no, kaiwa wa mada muzukashii desu.", id:"Walaupun sedang belajar bahasa Jepang, percakapan masih sulit."},
              negatif:{jp:"約束したものの、守れませんでした。", romaji:"Yakusoku shita mono no, mamoremasen deshita.", id:"Walaupun sudah berjanji, saya tidak bisa menepatinya."},
              tanya:null}},
    {bentuk:"〜わりに(は)", arti:"padahal (dibandingkan) ~", penjelasan:"Menyatakan hasil yang tidak sesuai/melebihi ekspektasi dibandingkan kondisi yang disebutkan.",
     rumus:"Kata kerja / kata sifat-い bentuk biasa + わりに（は）／ kata sifat-な + な + わりに（は）／ kata benda + の + わりに（は）",
     contoh:[
       {jp:"値段が高いわりに、味はあまり良くない。", romaji:"Nedan ga takai wari ni, aji wa amari yokunai.", id:"Padahal harganya mahal, rasanya kurang enak."},
       {jp:"練習しなかったわりには、うまくできた。", romaji:"Renshuu shinakatta wari ni wa, umaku dekita.", id:"Padahal tidak berlatih, hasilnya lumayan bagus."}
     ],
     kalimat:{positif:{jp:"彼は年のわりに若く見えます。", romaji:"Kare wa toshi no wari ni wakaku miemasu.", id:"Dia terlihat muda untuk usianya."},
              negatif:{jp:"この店は有名なわりには、あまりおいしくありません。", romaji:"Kono mise wa yuumei na wari ni wa, amari oishiku arimasen.", id:"Padahal toko ini terkenal, makanannya kurang enak."},
              tanya:{jp:"値段のわりには、おいしいですか。", romaji:"Nedan no wari ni wa, oishii desu ka.", id:"Untuk harganya, apakah enak?"}}},
    {bentuk:"〜つつ(も)", arti:"sambil ~ (namun bertentangan)", penjelasan:"Menyatakan dua hal yang bertentangan terjadi bersamaan: menyadari A tetapi tetap melakukan B.",
     rumus:"Kata kerja bentuk-ます (buang ます) + つつ（も）",
     contoh:[
       {jp:"体に悪いと知りつつも、タバコをやめられない。", romaji:"Karada ni warui to shiritsutsu mo, tabako o yamerarenai.", id:"Meskipun tahu buruk bagi tubuh, tetap tidak bisa berhenti merokok."},
       {jp:"申し訳ないと思いつつ、また遅刻してしまった。", romaji:"Moushiwakenai to omoitsutsu, mata chikoku shite shimatta.", id:"Meski merasa tidak enak, saya terlambat lagi."}
     ],
     kalimat:{positif:{jp:"悪いと思いつつも、つい嘘をついてしまった。", romaji:"Warui to omoitsutsu mo, tsui uso o tsuite shimatta.", id:"Meski tahu itu buruk, saya terlanjur berbohong."},
              negatif:{jp:"ダイエット中だと言いつつ、お菓子をやめられない。", romaji:"Daietto-chuu da to iitsutsu, okashi o yamerarenai.", id:"Meski bilang sedang diet, tetap tidak bisa berhenti makan camilan."},
              tanya:null}}
  ]},

  {bab:8, judul:"Ukemi, Shieki & Sonkeigo Ringan", pola:[
    {bentuk:"〜(ら)れる (受身/Ukemi)", arti:"bentuk pasif: di~", penjelasan:"Menyatakan subjek dikenai suatu aksi. Godan: え段+れる, Ichidan: 語幹+られる, する→される, 来る→来られる.",
     rumus:"Kata kerja golongan 1: bunyi akhir diubah ke baris あ + れる（書く→書かれる、読む→読まれる）；golongan 2: buang る + られる；する→される、来る→来られる\n〜（ら）れます / 〜（ら）れません / 〜（ら）れましたか",
     contoh:[
       {jp:"財布を盗まれました。", romaji:"Saifu o nusumaremashita.", id:"Dompet saya dicuri."},
       {jp:"先生に褒められて嬉しかった。", romaji:"Sensei ni homerarete ureshikatta.", id:"Saya senang dipuji oleh guru."}
     ],
     kalimat:{positif:{jp:"この本は多くの人に読まれています。", romaji:"Kono hon wa ooku no hito ni yomarete imasu.", id:"Buku ini dibaca oleh banyak orang."},
              negatif:{jp:"この秘密は誰にも知られていません。", romaji:"Kono himitsu wa dare ni mo shirarete imasen.", id:"Rahasia ini tidak diketahui siapa pun."},
              tanya:{jp:"先生に叱られましたか。", romaji:"Sensei ni shikararemashita ka.", id:"Apakah kamu dimarahi guru?"}}},
    {bentuk:"〜(さ)せる (使役/Shieki)", arti:"bentuk kausatif: menyuruh/membiarkan ~", penjelasan:"Menyatakan menyuruh atau membiarkan seseorang melakukan sesuatu. Godan: あ段+せる, Ichidan: 語幹+させる, する→させる, 来る→来させる.",
     rumus:"Kata kerja golongan 1: bunyi akhir diubah ke baris あ + せる（書く→書かせる）；golongan 2: buang る + させる；する→させる、来る→来させる\n〜（さ）せます / 〜（さ）せません / 〜（さ）せましたか",
     contoh:[
       {jp:"先生は学生に本を読ませた。", romaji:"Sensei wa gakusei ni hon o yomaseta.", id:"Guru menyuruh murid membaca buku."},
       {jp:"子供を一人で行かせるのは心配だ。", romaji:"Kodomo o hitori de ikaseru no wa shinpai da.", id:"Membiarkan anak pergi sendirian itu mengkhawatirkan."}
     ],
     kalimat:{positif:{jp:"社長は部下に資料を作らせました。", romaji:"Shachou wa buka ni shiryou o tsukurasemashita.", id:"Direktur menyuruh bawahannya membuat dokumen."},
              negatif:{jp:"子供に遅くまでゲームをさせません。", romaji:"Kodomo ni osoku made geemu o sasemasen.", id:"Saya tidak membiarkan anak bermain game sampai larut."},
              tanya:{jp:"子供を一人で買い物に行かせますか。", romaji:"Kodomo o hitori de kaimono ni ikasemasu ka.", id:"Apakah kamu membiarkan anak pergi belanja sendirian?"}}},
    {bentuk:"〜(さ)せられる (使役受身)", arti:"terpaksa disuruh ~", penjelasan:"Gabungan kausatif+pasif, menyatakan pembicara terpaksa melakukan sesuatu karena disuruh orang lain.",
     rumus:"Bentuk kausatif 〜（さ）せる diubah menjadi pasif 〜（さ）せられる（食べさせられる）；golongan 1 sering dipendekkan jadi 〜される（書かされる）；する→させられる\n〜（さ）せられます / 〜（さ）せられません / 〜（さ）せられましたか",
     contoh:[
       {jp:"上司に残業させられた。", romaji:"Joushi ni zangyou saserareta.", id:"Saya disuruh (terpaksa) lembur oleh atasan."},
       {jp:"子供の頃、嫌いな野菜を食べさせられた。", romaji:"Kodomo no koro, kirai na yasai o tabesaserareta.", id:"Waktu kecil, saya dipaksa makan sayur yang tidak disukai."}
     ],
     kalimat:{positif:{jp:"飲み会で、たくさん歌わせられました。", romaji:"Nomikai de, takusan utawaseraremashita.", id:"Di acara minum-minum, saya dipaksa menyanyi banyak."},
              negatif:{jp:"今日は待たされませんでした。", romaji:"Kyou wa matasaremasen deshita.", id:"Hari ini saya tidak dibuat menunggu."},
              tanya:{jp:"子供の頃、ピアノを習わせられましたか。", romaji:"Kodomo no koro, piano o narawaseraremashita ka.", id:"Waktu kecil, apakah kamu dipaksa les piano?"}}},
    {bentuk:"〜(さ)せてもらう／いただく", arti:"mohon izin untuk ~", penjelasan:"Meminta izin secara sopan untuk melakukan sesuatu demi kepentingan sendiri; いただく lebih sopan (kepada atasan/orang lain).",
     rumus:"Kata kerja bentuk kausatif-て + もらう／いただく（帰らせていただく）\n〜させていただきます / 〜させてもらえますか",
     contoh:[
       {jp:"今日は早く帰らせていただきます。", romaji:"Kyou wa hayaku kaerasete itadakimasu.", id:"Hari ini mohon izin untuk pulang lebih awal."},
       {jp:"少し休ませてもらえますか。", romaji:"Sukoshi yasumasete moraemasu ka.", id:"Bolehkah saya beristirahat sebentar?"}
     ],
     kalimat:{positif:{jp:"資料をコピーさせていただきます。", romaji:"Shiryou o kopii sasete itadakimasu.", id:"Mohon izin saya memfotokopi dokumennya."},
              negatif:null,
              tanya:{jp:"ここに座らせてもらえますか。", romaji:"Koko ni suwarasete moraemasu ka.", id:"Bolehkah saya duduk di sini?"}}},
    {bentuk:"お／ご〜になる、お／ご〜する", arti:"bentuk sonkeigo/kenjougo dasar", penjelasan:"お/ご+Vます形+になる untuk meninggikan lawan bicara (sonkeigo); お/ご+Vます形+する untuk merendahkan diri (kenjougo).",
     rumus:"お + kata kerja bentuk-ます (buang ます) + になる（sonkeigo, untuk orang lain）／ お + kata kerja bentuk-ます (buang ます) + する（kenjougo, untuk diri sendiri）；kata benda dari する memakai ご（ご説明になる／ご説明する）\n〜になります / 〜になりません / 〜になりますか",
     contoh:[
       {jp:"社長はもうお帰りになりました。", romaji:"Shachou wa mou okaeri ni narimashita.", id:"Direktur sudah pulang (bentuk hormat)."},
       {jp:"荷物をお持ちしましょうか。", romaji:"Nimotsu o omochi shimashou ka.", id:"Izinkan saya membawakan barangnya."}
     ],
     kalimat:{positif:{jp:"先生はもうお出かけになりました。", romaji:"Sensei wa mou odekake ni narimashita.", id:"Guru sudah berangkat."},
              negatif:{jp:"お客様はまだお座りになっていません。", romaji:"Okyakusama wa mada osuwari ni natte imasen.", id:"Tamu belum duduk."},
              tanya:{jp:"ご説明しましょうか。", romaji:"Gosetsumei shimashou ka.", id:"Bolehkah saya jelaskan?"}}}
  ]},

  {bab:9, judul:"Penekanan & Batasan", pola:[
    {bentuk:"〜さえ", arti:"bahkan ~ saja", penjelasan:"Menekankan contoh ekstrem untuk menunjukkan hal lain pasti juga berlaku; sering berarti 'bahkan...saja (apalagi yang lain)'.",
     rumus:"Kata benda + さえ（partikel lain bisa ikut, misalnya にさえ、でさえ）",
     contoh:[
       {jp:"漢字どころか、ひらがなさえ読めない。", romaji:"Kanji dokoro ka, hiragana sae yomenai.", id:"Jangankan kanji, hiragana saja tidak bisa dibaca."},
       {jp:"忙しくて、昼ご飯を食べる時間さえない。", romaji:"Isogashikute, hirugohan o taberu jikan sae nai.", id:"Sangat sibuk sampai waktu untuk makan siang saja tidak ada."}
     ],
     kalimat:{positif:{jp:"子供でさえ知っていることです。", romaji:"Kodomo de sae shitte iru koto desu.", id:"Ini hal yang bahkan anak kecil pun tahu."},
              negatif:{jp:"疲れて、立つ力さえありません。", romaji:"Tsukarete, tatsu chikara sae arimasen.", id:"Lelah sekali sampai tenaga untuk berdiri saja tidak ada."},
              tanya:{jp:"名前さえ知らないんですか。", romaji:"Namae sae shiranai n desu ka.", id:"Namanya saja kamu tidak tahu?"}}},
    {bentuk:"〜てでも", arti:"walau harus ~ sekalipun", penjelasan:"Menyatakan tekad kuat untuk melakukan sesuatu meski harus mengorbankan hal lain.",
     rumus:"Kata kerja bentuk-て + でも",
     contoh:[
       {jp:"借金をしてでも、店を続けたい。", romaji:"Shakkin o shite demo, mise o tsuzuketai.", id:"Walau harus berutang sekalipun, saya ingin melanjutkan toko ini."},
       {jp:"徹夜をしてでも、レポートを終わらせる。", romaji:"Tetsuya o shite demo, repooto o owaraseru.", id:"Walau harus begadang sekalipun, saya akan selesaikan laporan ini."}
     ],
     kalimat:{positif:{jp:"無理をしてでも、締め切りに間に合わせます。", romaji:"Muri o shite demo, shimekiri ni maniawasemasu.", id:"Walau harus memaksakan diri, saya akan mengejar tenggat."},
              negatif:null,
              tanya:{jp:"夜遅くまで働いてでも、目標を達成したいですか。", romaji:"Yoru osoku made hataraite demo, mokuhyou o tassei shitai desu ka.", id:"Walau harus bekerja sampai larut malam, apakah kamu ingin mencapai target?"}}},
    {bentuk:"〜しか〜ない", arti:"hanya ~ (tidak lebih)", penjelasan:"Menyatakan pembatasan tegas, hanya ada satu pilihan/jumlah tersebut, selalu diikuti bentuk negatif.",
     rumus:"Kata benda + しか + kata kerja bentuk-ない／ kata kerja bentuk kamus + しかない\nCatatan: selalu berpasangan dengan bentuk negatif, artinya \"hanya\"",
     contoh:[
       {jp:"財布に千円しかない。", romaji:"Saifu ni sen'en shika nai.", id:"Di dompet hanya ada seribu yen."},
       {jp:"あきらめるしかなかった。", romaji:"Akirameru shika nakatta.", id:"Tidak ada pilihan lain selain menyerah."}
     ],
     kalimat:{positif:{jp:"あと十分しかありません。", romaji:"Ato juppun shika arimasen.", id:"Waktu tinggal sepuluh menit saja."},
              negatif:null,
              tanya:{jp:"これしかないんですか。", romaji:"Kore shika nai n desu ka.", id:"Hanya ini saja?"}}},
    {bentuk:"〜に限って", arti:"khusus/justru pada saat ~ (nuansa sial)", penjelasan:"Menyatakan sesuatu yang tidak diinginkan justru terjadi pada momen tertentu.",
     rumus:"Kata benda + に限って／ kata kerja bentuk kamus・bentuk-ない + ときに限って",
     contoh:[
       {jp:"急いでいる時に限って、電車が遅れる。", romaji:"Isoide iru toki ni kagitte, densha ga okureru.", id:"Justru saat sedang buru-buru, keretanya terlambat."},
       {jp:"傘を持たない日に限って雨が降る。", romaji:"Kasa o motanai hi ni kagitte ame ga furu.", id:"Justru di hari tidak bawa payung, hujan turun."}
     ],
     kalimat:{positif:{jp:"大事な日に限って、寝坊してしまいます。", romaji:"Daiji na hi ni kagitte, nebou shite shimaimasu.", id:"Justru di hari penting, saya kesiangan."},
              negatif:{jp:"彼に限って、そんなことはしません。", romaji:"Kare ni kagitte, sonna koto wa shimasen.", id:"Khusus dia, tidak mungkin melakukan hal seperti itu."},
              tanya:null}},
    {bentuk:"〜どころか", arti:"jangankan ~, malah ~", penjelasan:"Menekankan bahwa kenyataan jauh berbeda (lebih ekstrem) dari yang disebutkan pertama.",
     rumus:"Kata kerja / kata sifat-い bentuk biasa + どころか／ kata sifat-な + な + どころか／ kata benda + どころか",
     contoh:[
       {jp:"忙しいどころか、暇で仕方がない。", romaji:"Isogashii dokoro ka, hima de shikata ga nai.", id:"Jangankan sibuk, malah senggang sekali."},
       {jp:"貯金するどころか、借金が増えている。", romaji:"Chokin suru dokoro ka, shakkin ga fuete iru.", id:"Jangankan menabung, utang malah bertambah."}
     ],
     kalimat:{positif:{jp:"彼は日本語どころか、英語も話せます。", romaji:"Kare wa nihongo dokoro ka, eigo mo hanasemasu.", id:"Jangankan bahasa Jepang, bahasa Inggris pun dia bisa."},
              negatif:{jp:"休むどころか、休憩する時間もありません。", romaji:"Yasumu dokoro ka, kyuukei suru jikan mo arimasen.", id:"Jangankan libur, waktu istirahat pun tidak ada."},
              tanya:null}}
  ]},

  {bab:10, judul:"Ungkapan Formal & Ujian", pola:[
    {bentuk:"〜ものだ", arti:"memang seharusnya begitu / dulu biasa ~", penjelasan:"Menyatakan kebenaran umum/norma (harus begitu), atau kebiasaan/kenangan masa lalu.",
     rumus:"Kata kerja bentuk kamus + ものだ（norma/kebenaran umum）／ kata kerja bentuk-た + ものだ（kenangan masa lalu）\n〜ものです / 〜ものではありません",
     contoh:[
       {jp:"年上の人には敬語を使うものだ。", romaji:"Toshiue no hito ni wa keigo o tsukau mono da.", id:"Kepada orang yang lebih tua memang seharusnya memakai bahasa hormat."},
       {jp:"子供の頃、よくこの川で泳いだものだ。", romaji:"Kodomo no koro, yoku kono kawa de oyoida mono da.", id:"Waktu kecil, saya dulu sering berenang di sungai ini."}
     ],
     kalimat:{positif:{jp:"人の話は最後まで聞くものです。", romaji:"Hito no hanashi wa saigo made kiku mono desu.", id:"Mendengarkan orang bicara sampai selesai itu memang seharusnya."},
              negatif:{jp:"人を簡単に批判するものではありません。", romaji:"Hito o kantan ni hihan suru mono de wa arimasen.", id:"Kita tidak seharusnya mudah mengkritik orang."},
              tanya:null}},
    {bentuk:"〜わけだ", arti:"pantas saja ~ / berarti ~", penjelasan:"Menyatakan kesimpulan logis dari suatu fakta/alasan yang sudah diketahui.",
     rumus:"Kata kerja / kata sifat-い bentuk biasa + わけだ／ kata sifat-な + な + わけだ／ kata benda + な + わけだ\n〜わけです / 〜わけではありません / 〜わけですか",
     contoh:[
       {jp:"3年间日本に住んでいた。だから日本語が上手なわけだ。", romaji:"San-nen kan Nihon ni sunde ita. Dakara nihongo ga jouzu na wake da.", id:"Dia tinggal 3 tahun di Jepang. Pantas saja bahasa Jepangnya lancar."},
       {jp:"12時か。もう眠いわけだ。", romaji:"Juuni-ji ka. Mou nemui wake da.", id:"Sudah jam 12. Pantas saja sudah mengantuk."}
     ],
     kalimat:{positif:{jp:"彼は毎日練習している。だから上手なわけです。", romaji:"Kare wa mainichi renshuu shite iru. Dakara jouzu na wake desu.", id:"Dia berlatih setiap hari. Pantas saja dia mahir."},
              negatif:{jp:"嫌いなわけではありません。ただ、苦手なだけです。", romaji:"Kirai na wake de wa arimasen. Tada, nigate na dake desu.", id:"Bukan berarti saya tidak suka. Hanya saja kurang bisa."},
              tanya:{jp:"つまり、明日は休みというわけですか。", romaji:"Tsumari, ashita wa yasumi to iu wake desu ka.", id:"Jadi maksudnya besok libur, begitu?"}}},
    {bentuk:"〜というものだ", arti:"itulah yang namanya ~", penjelasan:"Menyatakan penilaian/kesimpulan umum pembicara tentang suatu hal, sering dipakai untuk menegaskan pendapat.",
     rumus:"Kata benda + というものだ／ kata kerja・kata sifat bentuk biasa + というものだ\n〜というものです",
     contoh:[
       {jp:"困っている人を助けるのが友達というものだ。", romaji:"Komatte iru hito o tasukeru no ga tomodachi to iu mono da.", id:"Menolong orang yang kesusahan, itulah yang namanya teman."},
       {jp:"それは少し無理というものだ。", romaji:"Sore wa sukoshi muri to iu mono da.", id:"Itu namanya agak mustahil."}
     ],
     kalimat:{positif:{jp:"約束を守ってこそ、信用というものです。", romaji:"Yakusoku o mamotte koso, shinyou to iu mono desu.", id:"Menepati janji, itulah yang namanya kepercayaan."},
              negatif:null,
              tanya:null}},
    {bentuk:"〜一方だ", arti:"terus-menerus semakin ~", penjelasan:"Menyatakan suatu perubahan (biasanya searah) yang terus berlanjut tanpa henti.",
     rumus:"Kata kerja bentuk kamus + 一方だ\n〜一方です",
     contoh:[
       {jp:"物価は上がる一方だ。", romaji:"Bukka wa agaru ippou da.", id:"Harga barang terus-menerus naik."},
       {jp:"人口は減る一方だ。", romaji:"Jinkou wa heru ippou da.", id:"Populasi terus-menerus berkurang."}
     ],
     kalimat:{positif:{jp:"気温は下がる一方です。", romaji:"Kion wa sagaru ippou desu.", id:"Suhu terus-menerus turun."},
              negatif:null,
              tanya:null}},
    {bentuk:"〜上で", arti:"dalam rangka ~ / setelah ~", penjelasan:"(1) N/V-る+上で: dalam proses/rangka melakukan sesuatu. (2) V-た+上で: setelah melakukan sesuatu (baru melakukan yang berikutnya).",
     rumus:"Kata kerja bentuk kamus + 上で（dalam rangka）／ kata kerja bentuk-た + 上で（setelah）／ kata benda + の + 上で",
     contoh:[
       {jp:"日本で働く上で、ルールを守ることが大切だ。", romaji:"Nihon de hataraku ue de, ruuru o mamoru koto ga taisetsu da.", id:"Dalam bekerja di Jepang, mematuhi aturan itu penting."},
       {jp:"よく考えた上で、返事をします。", romaji:"Yoku kangaeta ue de, henji o shimasu.", id:"Setelah dipikirkan matang-matang, saya akan memberi jawaban."}
     ],
     kalimat:{positif:{jp:"契約書を読んだ上で、サインしてください。", romaji:"Keiyakusho o yonda ue de, sain shite kudasai.", id:"Setelah membaca kontrak, silakan tanda tangan."},
              negatif:{jp:"仕事をする上で、無理をしないことが大切です。", romaji:"Shigoto o suru ue de, muri o shinai koto ga taisetsu desu.", id:"Dalam bekerja, penting untuk tidak memaksakan diri."},
              tanya:{jp:"健康の上で、気をつけていることはありますか。", romaji:"Kenkou no ue de, ki o tsukete iru koto wa arimasu ka.", id:"Dalam hal kesehatan, apakah ada yang kamu perhatikan?"}}}
  ]}
];
