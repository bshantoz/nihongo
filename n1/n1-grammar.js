// ===================================================================
// Qategori Nihongo - Materi Bunpou (文法) JLPT N1
// window.N1_GRAMMAR: array bab, tiap bab punya beberapa pola.
// ===================================================================
window.N1_GRAMMAR = [

  {bab:1, judul:"Menyatakan Meski / Walaupun (Formal)", pola:[
    {bentuk:"〜にもかかわらず", arti:"meskipun ~ (bertentangan dengan harapan)", penjelasan:"Menyatakan sesuatu terjadi bertentangan dengan apa yang diharapkan atau diduga sebelumnya. Lebih formal daripada のに.",
     rumus:"Kata kerja bentuk-た / kata sifat-い / kata benda + にもかかわらず（kata sifat-な: 〜であるにもかかわらず）",
     contoh:[
       {jp:"努力したにもかかわらず、試験に落ちてしまった。", romaji:"Doryoku shita ni mo kakawarazu, shiken ni ochite shimatta.", id:"Meskipun sudah berusaha, saya tetap gagal ujian."},
       {jp:"台風にもかかわらず、会議は予定通り行われた。", romaji:"Taifuu ni mo kakawarazu, kaigi wa yotei doori okonawareta.", id:"Meskipun ada topan, rapat tetap dilaksanakan sesuai jadwal."}
     ],
     kalimat:{positif:{jp:"経験が浅いにもかかわらず、彼は重要なプロジェクトを任された。", romaji:"Keiken ga asai ni mo kakawarazu, kare wa juuyou na purojekuto o makasareta.", id:"Meskipun pengalamannya masih sedikit, dia dipercaya menangani proyek penting."},
              negatif:{jp:"大雪にもかかわらず、電車は運休しなかった。", romaji:"Ooyuki ni mo kakawarazu, densha wa unkyuu shinakatta.", id:"Meskipun salju turun lebat, kereta tidak sampai dibatalkan."},
              tanya:{jp:"悪天候にもかかわらず、イベントは予定通り行われますか。", romaji:"Akutenkou ni mo kakawarazu, ibento wa yotei doori okonawaremasu ka.", id:"Meskipun cuaca buruk, apakah acaranya tetap dilaksanakan sesuai jadwal?"}}},
    {bentuk:"〜ながらも", arti:"meskipun ~ (tetap)", penjelasan:"Menyatakan dua hal yang bertentangan terjadi bersamaan; sesuatu dilakukan meski kondisi sebaliknya berlaku.",
     rumus:"Kata kerja bentuk-ます（buang ます）/ kata sifat-い / kata benda + ながらも（kata sifat-な: 〜でありながらも）",
     contoh:[
       {jp:"忙しいながらも、彼は毎日運動している。", romaji:"Isogashii nagara mo, kare wa mainichi undou shite iru.", id:"Meskipun sibuk, dia tetap berolahraga setiap hari."},
       {jp:"子供ながらも、しっかりした考えを持っている。", romaji:"Kodomo nagara mo, shikkari shita kangae o motte iru.", id:"Meskipun masih anak-anak, dia punya pemikiran yang matang."}
     ],
     kalimat:{positif:{jp:"彼女は不安を抱えながらも、最後まで発表を続けた。", romaji:"Kanojo wa fuan o kakae nagara mo, saigo made happyou o tsuzuketa.", id:"Meskipun diliputi kecemasan, dia melanjutkan presentasinya sampai selesai."},
              negatif:{jp:"小さな会社ながらも、大企業に負けていない。", romaji:"Chiisana kaisha nagara mo, daikigyou ni makete inai.", id:"Meskipun perusahaan kecil, mereka tidak kalah dari perusahaan besar."},
              tanya:null}},
    {bentuk:"〜とはいえ", arti:"meskipun dikatakan ~ / walau begitu", penjelasan:"Mengakui suatu fakta namun menambahkan bahwa kenyataannya tidak sepenuhnya sesuai dengan itu.",
     rumus:"Kalimat bentuk biasa（kata kerja / kata sifat / kata benda + だ）+ とはいえ",
     contoh:[
       {jp:"専門家とはいえ、すべてを知っているわけではない。", romaji:"Senmonka to wa ie, subete o shitte iru wake de wa nai.", id:"Meskipun ahli, bukan berarti dia tahu segalanya."},
       {jp:"景気が回復したとはいえ、まだ油断はできない。", romaji:"Keiki ga kaifuku shita to wa ie, mada yudan wa dekinai.", id:"Meskipun ekonomi sudah pulih, masih belum bisa lengah."}
     ],
     kalimat:{positif:{jp:"新制度が始まったとはいえ、現場にはまだ混乱が残っている。", romaji:"Shin seido ga hajimatta to wa ie, genba ni wa mada konran ga nokotte iru.", id:"Meskipun sistem baru sudah dimulai, di lapangan masih ada kebingungan."},
              negatif:{jp:"値段が下がったとはいえ、決して安くはない。", romaji:"Nedan ga sagatta to wa ie, kesshite yasuku wa nai.", id:"Meskipun harganya turun, sama sekali tidak bisa dibilang murah."},
              tanya:null}},
    {bentuk:"〜ものの", arti:"meskipun ~, namun", penjelasan:"Menyatakan suatu kenyataan diakui, tetapi diikuti hasil yang berbeda dari yang diharapkan.",
     rumus:"Kata kerja bentuk biasa（〜するものの / 〜したものの / 〜ないものの）/ kata sifat-い / kata benda + である + ものの",
     contoh:[
       {jp:"計画は立てたものの、実行には至っていない。", romaji:"Keikaku wa tateta mono no, jikkou ni wa itatte inai.", id:"Meskipun rencananya sudah dibuat, belum sampai dilaksanakan."},
       {jp:"薬を飲んだものの、頭痛は治らなかった。", romaji:"Kusuri o nonda mono no, zutsuu wa naoranakatta.", id:"Meskipun sudah minum obat, sakit kepalanya tidak sembuh."}
     ],
     kalimat:{positif:{jp:"資格を取得したものの、実務経験が不足している。", romaji:"Shikaku o shutoku shita mono no, jitsumu keiken ga fusoku shite iru.", id:"Meskipun sudah memperoleh kualifikasi, pengalaman praktiknya masih kurang."},
              negatif:{jp:"謝罪したものの、相手の怒りは収まらなかった。", romaji:"Shazai shita mono no, aite no ikari wa osamaranakatta.", id:"Meskipun sudah meminta maaf, kemarahan pihak lawan tidak juga reda."},
              tanya:null}},
    {bentuk:"〜をよそに", arti:"tidak mempedulikan ~ / mengabaikan ~", penjelasan:"Menyatakan sesuatu dilakukan tanpa menghiraukan kekhawatiran, harapan, atau situasi sekitar.",
     rumus:"Kata benda + をよそに",
     contoh:[
       {jp:"周囲の反対をよそに、彼は計画を進めた。", romaji:"Shuui no hantai o yoso ni, kare wa keikaku o susumeta.", id:"Tanpa mempedulikan penolakan orang sekitar, dia melanjutkan rencananya."},
       {jp:"親の心配をよそに、娘は一人で旅に出た。", romaji:"Oya no shinpai o yoso ni, musume wa hitori de tabi ni deta.", id:"Mengabaikan kekhawatiran orang tuanya, putrinya pergi bepergian sendiri."}
     ],
     kalimat:{positif:{jp:"市民の不安をよそに、市は再開発計画を発表した。", romaji:"Shimin no fuan o yoso ni, shi wa sai kaihatsu keikaku o happyou shita.", id:"Tanpa mempedulikan kecemasan warga, pemerintah kota mengumumkan rencana pembangunan kembali."},
              negatif:{jp:"周囲の期待をよそに、彼は表舞台に立とうとしなかった。", romaji:"Shuui no kitai o yoso ni, kare wa hyoubutai ni tatou to shinakatta.", id:"Mengabaikan harapan orang-orang di sekitarnya, dia tidak mau tampil di depan publik."},
              tanya:null}}
  ]},

  {bab:2, judul:"Menyatakan Sarana, Dasar, dan Batas", pola:[
    {bentuk:"〜をもって", arti:"dengan ~ / dengan cara ~ / pada saat ~", penjelasan:"Menyatakan sarana formal atau batas waktu/penutupan resmi suatu hal.",
     rumus:"Kata benda + をもって（sarana formal / batas waktu penutupan resmi）; 〜をもってすれば = kalau dengan 〜; 〜をもってしても = meski dengan 〜 pun",
     contoh:[
       {jp:"本日をもって、営業を終了いたします。", romaji:"Honjitsu o motte, eigyou o shuuryou itashimasu.", id:"Mulai hari ini, kami mengakhiri operasional usaha ini."},
       {jp:"彼の実力をもってすれば、合格は間違いない。", romaji:"Kare no jitsuryoku o motte sureba, goukaku wa machigainai.", id:"Dengan kemampuannya, dia pasti akan lulus."}
     ],
     kalimat:{positif:{jp:"彼は誠実な態度をもって、顧客の信頼を勝ち取った。", romaji:"Kare wa seijitsu na taido o motte, kokyaku no shinrai o kachitotta.", id:"Dengan sikap yang tulus, dia berhasil meraih kepercayaan pelanggan."},
              negatif:{jp:"誠意をもってしても、相手の心は動かなかった。", romaji:"Seii o motte shite mo, aite no kokoro wa ugokanakatta.", id:"Meski sudah menunjukkan ketulusan, hati pihak lawan tidak juga tergerak."},
              tanya:null}},
    {bentuk:"〜に基づいて", arti:"berdasarkan ~", penjelasan:"Menyatakan sesuatu dilakukan dengan dasar atau acuan tertentu.",
     rumus:"Kata benda + に基づいて; kata benda + に基づく + kata benda",
     contoh:[
       {jp:"事実に基づいて報告書を作成した。", romaji:"Jijitsu ni motozuite houkokusho o sakusei shita.", id:"Laporan dibuat berdasarkan fakta."},
       {jp:"法律に基づいて処分が決定された。", romaji:"Houritsu ni motozuite shobun ga kettei sareta.", id:"Sanksi ditentukan berdasarkan undang-undang."}
     ],
     kalimat:{positif:{jp:"最新の調査結果に基づいて、政策が見直された。", romaji:"Saishin no chousa kekka ni motozuite, seisaku ga minaosareta.", id:"Berdasarkan hasil survei terbaru, kebijakan itu ditinjau kembali."},
              negatif:{jp:"その判断は十分な証拠に基づいていない。", romaji:"Sono handan wa juubun na shouko ni motozuite inai.", id:"Keputusan itu tidak berdasarkan bukti yang cukup."},
              tanya:{jp:"この料金は、どのような基準に基づいて決められていますか。", romaji:"Kono ryoukin wa, dono you na kijun ni motozuite kimerarete imasu ka.", id:"Berdasarkan kriteria apa tarif ini ditentukan?"}}},
    {bentuk:"〜に即して", arti:"sesuai dengan ~ / selaras dengan ~", penjelasan:"Menyatakan sesuatu disesuaikan dengan kenyataan, situasi, atau standar tertentu.",
     rumus:"Kata benda + に即して; kata benda + に即した + kata benda",
     contoh:[
       {jp:"現実に即して対策を考えるべきだ。", romaji:"Genjitsu ni sokushite taisaku o kangaeru beki da.", id:"Sebaiknya memikirkan solusi yang sesuai dengan kenyataan."},
       {jp:"規則に即して手続きを進める。", romaji:"Kisoku ni sokushite tetsuzuki o susumeru.", id:"Melanjutkan prosedur sesuai dengan aturan."}
     ],
     kalimat:{positif:{jp:"地域の実情に即して、支援策が設計された。", romaji:"Chiiki no jitsujou ni sokushite, shiensaku ga sekkei sareta.", id:"Langkah-langkah dukungan dirancang sesuai dengan kondisi nyata di daerah tersebut."},
              negatif:{jp:"その提案は現実に即していない。", romaji:"Sono teian wa genjitsu ni sokushite inai.", id:"Usulan itu tidak sesuai dengan kenyataan."},
              tanya:{jp:"この計画は地域の実情に即していますか。", romaji:"Kono keikaku wa chiiki no jitsujou ni sokushite imasu ka.", id:"Apakah rencana ini sesuai dengan kondisi nyata di daerah tersebut?"}}},
    {bentuk:"〜の極み", arti:"puncak dari ~ / sangat ~", penjelasan:"Menyatakan sesuatu mencapai tingkat tertinggi/ekstrem, biasanya digunakan dalam ungkapan formal atau sastra.",
     rumus:"Kata benda（perasaan/keadaan, mis. 光栄・感激・無礼）+ の極み（だ / です）",
     contoh:[
       {jp:"このような賞をいただき、光栄の極みです。", romaji:"Kono you na shou o itadaki, kouei no kiwami desu.", id:"Menerima penghargaan seperti ini adalah suatu kehormatan yang luar biasa."},
       {jp:"彼の行動は無礼の極みだ。", romaji:"Kare no koudou wa burei no kiwami da.", id:"Tindakannya sangat tidak sopan."}
     ],
     kalimat:{positif:{jp:"これほどの歓待を受け、感激の極みです。", romaji:"Kore hodo no kantai o uke, kangeki no kiwami desu.", id:"Menerima sambutan sebesar ini sungguh membuat saya sangat terharu."},
              negatif:null,
              tanya:null}},
    {bentuk:"〜をかぎりに", arti:"sebagai batas terakhir ~", penjelasan:"Menyatakan sesuatu berakhir setelah titik waktu tertentu.",
     rumus:"Kata benda（waktu, mis. 今日・今年度）+ をかぎりに",
     contoh:[
       {jp:"今日をかぎりに、たばこをやめることにした。", romaji:"Kyou o kagiri ni, tabako o yameru koto ni shita.", id:"Mulai hari ini, saya memutuskan berhenti merokok."},
       {jp:"今月をかぎりに彼は退職する。", romaji:"Kongetsu o kagiri ni kare wa taishoku suru.", id:"Bulan ini adalah bulan terakhir dia bekerja sebelum pensiun."}
     ],
     kalimat:{positif:{jp:"今年度をかぎりに、この制度は廃止される。", romaji:"Konnendo o kagiri ni, kono seido wa haishi sareru.", id:"Tahun anggaran ini adalah tahun terakhir sebelum sistem ini dihapuskan."},
              negatif:null,
              tanya:null}}
  ]},

  {bab:3, judul:"Menyatakan Tidak Bisa Tidak / Keharusan Kuat", pola:[
    {bentuk:"〜ずにはおかない", arti:"pasti akan ~ / tidak akan membiarkan begitu saja", penjelasan:"Menyatakan sesuatu pasti terjadi secara alami/emosional, tidak bisa dihindari.",
     rumus:"Kata kerja bentuk-ない（buang ない）+ ずにはおかない（する → せずにはおかない）",
     contoh:[
       {jp:"この映画は観客を感動させずにはおかない。", romaji:"Kono eiga wa kankyaku o kandou sasezu ni wa okanai.", id:"Film ini pasti akan menyentuh hati para penonton."},
       {jp:"彼の裏切りは怒りを招かずにはおかなかった。", romaji:"Kare no uragiri wa ikari o manekazu ni wa okanakatta.", id:"Pengkhianatannya pasti memicu kemarahan."}
     ],
     kalimat:{positif:{jp:"彼の熱意は周囲を動かさずにはおかない。", romaji:"Kare no netsui wa shuui o ugokasazu ni wa okanai.", id:"Semangatnya pasti akan menggerakkan orang-orang di sekitarnya."},
              negatif:null,
              tanya:null}},
    {bentuk:"〜ないではいられない", arti:"tidak bisa menahan untuk tidak ~", penjelasan:"Menyatakan perasaan atau dorongan yang kuat sehingga tidak bisa menahan diri untuk melakukan sesuatu.",
     rumus:"Kata kerja bentuk-ない + ではいられない（juga: bentuk-ない buang ない + ずにはいられない）",
     contoh:[
       {jp:"あの光景を見たら、涙を流さないではいられない。", romaji:"Ano koukei o mitara, namida o nagasanaide wa irarenai.", id:"Melihat pemandangan itu, tidak bisa menahan air mata."},
       {jp:"美しい景色を見ると、写真を撮らないではいられない。", romaji:"Utsukushii keshiki o miru to, shashin o toranaide wa irarenai.", id:"Melihat pemandangan indah, tidak tahan untuk tidak memotret."}
     ],
     kalimat:{positif:{jp:"その悲しい知らせを聞いて、彼は泣かないではいられなかった。", romaji:"Sono kanashii shirase o kiite, kare wa nakanaide wa irarenakatta.", id:"Mendengar kabar sedih itu, dia tidak bisa menahan tangis."},
              negatif:null,
              tanya:null}},
    {bentuk:"〜を禁じ得ない", arti:"tidak bisa menahan ~ (perasaan)", penjelasan:"Ungkapan formal menyatakan tidak dapat menahan suatu emosi seperti kemarahan, keharuan, atau keheranan.",
     rumus:"Kata benda（perasaan, mis. 怒り・同情・驚き・涙）+ を禁じ得ない",
     contoh:[
       {jp:"その悲惨な状況に同情を禁じ得ない。", romaji:"Sono hisan na joukyou ni doujou o kinjienai.", id:"Tidak bisa menahan rasa simpati terhadap situasi tragis itu."},
       {jp:"彼の無責任な発言に驚きを禁じ得なかった。", romaji:"Kare no musekinin na hatsugen ni odoroki o kinjienakatta.", id:"Tidak bisa menahan keterkejutan atas pernyataannya yang tidak bertanggung jawab."}
     ],
     kalimat:{positif:{jp:"被災地の映像を見て、涙を禁じ得なかった。", romaji:"Hisaichi no eizou o mite, namida o kinjienakatta.", id:"Melihat rekaman daerah bencana, saya tidak bisa menahan air mata."},
              negatif:null,
              tanya:null}},
    {bentuk:"〜てやまない", arti:"terus-menerus ~ (dari hati)", penjelasan:"Ungkapan formal/sastra untuk menyatakan harapan atau perasaan yang terus berlanjut tanpa henti.",
     rumus:"Kata kerja bentuk-て + やまない（願って・祈って・期待して など）\n〜てやみません（sopan）",
     contoh:[
       {jp:"皆様のご多幸を願ってやみません。", romaji:"Minasama no gotakou o negatte yamimasen.", id:"Saya terus berharap kebahagiaan bagi semua orang."},
       {jp:"彼の成功を期待してやまない。", romaji:"Kare no seikou o kitai shite yamanai.", id:"Saya terus berharap kesuksesannya."}
     ],
     kalimat:{positif:{jp:"被災地の一日も早い復興を祈ってやみません。", romaji:"Hisaichi no ichinichi mo hayai fukkou o inotte yamimasen.", id:"Saya terus-menerus mendoakan pemulihan daerah bencana secepat mungkin."},
              negatif:null,
              tanya:null}},
    {bentuk:"〜べからず / 〜べからざる", arti:"tidak boleh ~ / yang tidak boleh ~", penjelasan:"Bentuk larangan klasik/formal, sering ditemukan pada papan peringatan atau tulisan resmi.",
     rumus:"Kata kerja bentuk kamus + べからず（larangan, akhir kalimat）; kata kerja bentuk kamus + べからざる + kata benda",
     contoh:[
       {jp:"芝生に入るべからず。", romaji:"Shibafu ni hairu bekarazu.", id:"Dilarang masuk ke area rumput (papan larangan)."},
       {jp:"彼は許すべからざる過ちを犯した。", romaji:"Kare wa yurusu bekarazaru ayamachi o okashita.", id:"Dia melakukan kesalahan yang tidak termaafkan."}
     ],
     kalimat:{positif:{jp:"関係者以外、ここに立ち入るべからず。", romaji:"Kankeisha igai, koko ni tachiiru bekarazu.", id:"Selain pihak terkait, dilarang masuk ke area ini."},
              negatif:null,
              tanya:null}}
  ]},

  {bab:4, judul:"Menyatakan Hampir / Sejauh Itu Tidak", pola:[
    {bentuk:"〜ないまでも", arti:"meski tidak sampai ~, setidaknya", penjelasan:"Menyatakan tingkat minimal yang diharapkan meski tidak mencapai tingkat yang lebih tinggi.",
     rumus:"Kata kerja bentuk-ない / kata sifat-くない / kata benda + でない + までも",
     contoh:[
       {jp:"毎日とは言わないまでも、週に一度は運動すべきだ。", romaji:"Mainichi to wa iwanai made mo, shuu ni ichido wa undou subeki da.", id:"Meski tidak harus setiap hari, setidaknya olahraga seminggu sekali."},
       {jp:"完璧ではないまでも、基本はできている。", romaji:"Kanpeki de wa nai made mo, kihon wa dekite iru.", id:"Meski tidak sempurna, setidaknya dasar-dasarnya sudah bisa."}
     ],
     kalimat:{positif:{jp:"毎日練習できないまでも、週末には必ず練習している。", romaji:"Mainichi renshuu dekinai made mo, shuumatsu ni wa kanarazu renshuu shite iru.", id:"Meski tidak bisa berlatih setiap hari, setidaknya pada akhir pekan saya selalu berlatih."},
              negatif:{jp:"完璧に仕上げられないまでも、期限には遅れない。", romaji:"Kanpeki ni shiagerarenai made mo, kigen ni wa okurenai.", id:"Meski tidak bisa menyelesaikannya dengan sempurna, setidaknya saya tidak akan melewati tenggat."},
              tanya:null}},
    {bentuk:"〜に至っては", arti:"sampai pada hal ~ / khususnya mengenai ~", penjelasan:"Menyatakan kasus ekstrem yang disebutkan sebagai contoh dari suatu kondisi, biasanya bernada kritis.",
     rumus:"Kata benda + に至っては",
     contoh:[
       {jp:"弟に至っては、全く勉強しようとしない。", romaji:"Otouto ni itatte wa, mattaku benkyou shiyou to shinai.", id:"Khususnya adik saya, sama sekali tidak mau belajar."},
       {jp:"今年の夏の暑さに至っては、例年の比ではない。", romaji:"Kotoshi no natsu no atsusa ni itatte wa, reinen no hi de wa nai.", id:"Khususnya panas musim panas tahun ini, tidak bisa dibandingkan dengan tahun biasa."}
     ],
     kalimat:{positif:{jp:"週末の観光地に至っては、歩くのも困難なほどの混雑だ。", romaji:"Shuumatsu no kankouchi ni itatte wa, aruku no mo konnan na hodo no konzatsu da.", id:"Khususnya tempat wisata pada akhir pekan, ramainya sampai sulit untuk berjalan."},
              negatif:{jp:"経営陣に至っては、危機感を全く持っていない。", romaji:"Keieijin ni itatte wa, kikikan o mattaku motte inai.", id:"Khususnya jajaran manajemen, mereka sama sekali tidak memiliki rasa krisis."},
              tanya:null}},
    {bentuk:"〜に至るまで", arti:"sampai pada ~ (termasuk hal detail)", penjelasan:"Menyatakan cakupan yang sangat luas, mencakup hal-hal detail sekalipun.",
     rumus:"Kata benda + に至るまで（sering: 〜から〜に至るまで）",
     contoh:[
       {jp:"大きな問題から細かい点に至るまで、全て確認した。", romaji:"Ookina mondai kara komakai ten ni itaru made, subete kakunin shita.", id:"Dari masalah besar hingga detail kecil, semua sudah diperiksa."},
       {jp:"子供から大人に至るまで、幅広い世代に愛されている。", romaji:"Kodomo kara otona ni itaru made, habahiroi sedai ni aisarete iru.", id:"Disukai oleh berbagai generasi, dari anak-anak hingga dewasa."}
     ],
     kalimat:{positif:{jp:"彼は服装から話し方に至るまで、細部に気を配っている。", romaji:"Kare wa fukusou kara hanashikata ni itaru made, saibu ni ki o kubatte iru.", id:"Dia memperhatikan detail, mulai dari pakaian hingga cara berbicara."},
              negatif:{jp:"その調査は個人の生活習慣に至るまで及んでいない。", romaji:"Sono chousa wa kojin no seikatsu shuukan ni itaru made oyonde inai.", id:"Survei itu tidak sampai mencakup kebiasaan hidup pribadi."},
              tanya:{jp:"調査はどの範囲に至るまで行われましたか。", romaji:"Chousa wa dono han'i ni itaru made okonawaremashita ka.", id:"Sampai cakupan sejauh apa survei itu dilakukan?"}}},
    {bentuk:"〜とまではいかないが", arti:"meski tidak sampai pada tingkat ~, tetapi", penjelasan:"Menyatakan sesuatu mendekati namun belum mencapai suatu tingkat tertentu.",
     rumus:"Kata benda / kalimat bentuk biasa + とまではいかないが",
     contoh:[
       {jp:"プロとまではいかないが、かなり上手に弾ける。", romaji:"Puro to made wa ikanai ga, kanari jouzu ni hikeru.", id:"Meski belum sampai level profesional, dia bisa bermain dengan cukup mahir."},
       {jp:"大成功とまではいかないが、まずまずの結果だった。", romaji:"Daiseikou to made wa ikanai ga, mazumazu no kekka datta.", id:"Meski belum sampai sukses besar, hasilnya cukup lumayan."}
     ],
     kalimat:{positif:{jp:"満点とまではいかないが、十分に合格できる点数だ。", romaji:"Manten to made wa ikanai ga, juubun ni goukaku dekiru tensuu da.", id:"Meski belum sampai nilai sempurna, ini nilai yang cukup untuk lulus."},
              negatif:{jp:"有名とまではいかないが、無名でもない。", romaji:"Yuumei to made wa ikanai ga, mumei de mo nai.", id:"Meski belum sampai terkenal, dia juga bukan orang yang tidak dikenal sama sekali."},
              tanya:null}},
    {bentuk:"〜に足る", arti:"cukup untuk ~ / layak untuk ~", penjelasan:"Menyatakan sesuatu memenuhi standar atau cukup sebagai dasar untuk suatu hal.",
     rumus:"Kata kerja bentuk kamus + に足る（= に足りる）; kata benda + に足る",
     contoh:[
       {jp:"彼は信頼するに足る人物だ。", romaji:"Kare wa shinrai suru ni taru jinbutsu da.", id:"Dia adalah orang yang layak dipercaya."},
       {jp:"この結果は満足するに足るものだった。", romaji:"Kono kekka wa manzoku suru ni taru mono datta.", id:"Hasil ini cukup memuaskan."}
     ],
     kalimat:{positif:{jp:"彼の説明は納得するに足るものだった。", romaji:"Kare no setsumei wa nattoku suru ni taru mono datta.", id:"Penjelasannya cukup meyakinkan untuk diterima."},
              negatif:{jp:"その証拠は有罪と判断するに足らない。", romaji:"Sono shouko wa yuuzai to handan suru ni taranai.", id:"Bukti itu tidak cukup untuk menyatakan bersalah."},
              tanya:{jp:"この資料は結論を裏付けるに足りますか。", romaji:"Kono shiryou wa ketsuron o urazukeru ni tarimasu ka.", id:"Apakah data ini cukup untuk mendukung kesimpulan tersebut?"}}}
  ]},

  {bab:5, judul:"Menyatakan Segera Setelah / Begitu Terjadi", pola:[
    {bentuk:"〜や否や", arti:"begitu ~, segera", penjelasan:"Menyatakan suatu kejadian terjadi hampir bersamaan dengan kejadian lain, sangat segera.",
     rumus:"Kata kerja bentuk kamus + や否や",
     contoh:[
       {jp:"ベルが鳴るや否や、生徒たちは教室を飛び出した。", romaji:"Beru ga naru ya ina ya, seito-tachi wa kyoushitsu o tobidashita.", id:"Begitu bel berbunyi, murid-murid langsung berlari keluar kelas."},
       {jp:"彼の顔を見るや否や、泣き出した。", romaji:"Kare no kao o miru ya ina ya, nakidashita.", id:"Begitu melihat wajahnya, dia langsung menangis."}
     ],
     kalimat:{positif:{jp:"会議が終わるや否や、彼は空港へ向かった。", romaji:"Kaigi ga owaru ya ina ya, kare wa kuukou e mukatta.", id:"Begitu rapat selesai, dia langsung menuju bandara."},
              negatif:null,
              tanya:null}},
    {bentuk:"〜が早いか", arti:"begitu ~, segera", penjelasan:"Mirip や否や, menyatakan dua kejadian terjadi hampir bersamaan tanpa jeda.",
     rumus:"Kata kerja bentuk kamus + が早いか",
     contoh:[
       {jp:"席に着くが早いか、電話が鳴った。", romaji:"Seki ni tsuku ga hayai ka, denwa ga natta.", id:"Begitu duduk di kursi, telepon langsung berdering."},
       {jp:"試合終了のホイッスルが鳴るが早いか、観客は総立ちになった。", romaji:"Shiai shuuryou no hoissuru ga naru ga hayai ka, kankyaku wa souidachi ni natta.", id:"Begitu peluit akhir pertandingan berbunyi, penonton langsung berdiri serentak."}
     ],
     kalimat:{positif:{jp:"電車が止まるが早いか、乗客が一斉に降り始めた。", romaji:"Densha ga tomaru ga hayai ka, joukyaku ga issei ni orihajimeta.", id:"Begitu kereta berhenti, para penumpang langsung turun serentak."},
              negatif:null,
              tanya:null}},
    {bentuk:"〜なり", arti:"segera setelah ~", penjelasan:"Menyatakan tindakan kedua terjadi segera setelah tindakan pertama, tanpa jeda waktu.",
     rumus:"Kata kerja bentuk kamus + なり（kejadian kedua langsung menyusul, sering tak terduga）",
     contoh:[
       {jp:"彼は家に帰るなり、すぐに寝てしまった。", romaji:"Kare wa ie ni kaeru nari, sugu ni nete shimatta.", id:"Begitu pulang ke rumah, dia langsung tidur."},
       {jp:"その知らせを聞くなり、彼女は顔色を変えた。", romaji:"Sono shirase o kiku nari, kanojo wa kaoiro o kaeta.", id:"Begitu mendengar kabar itu, wajahnya langsung berubah."}
     ],
     kalimat:{positif:{jp:"彼は手紙を読むなり、部屋を飛び出していった。", romaji:"Kare wa tegami o yomu nari, heya o tobidashite itta.", id:"Begitu membaca surat itu, dia langsung berlari keluar ruangan."},
              negatif:null,
              tanya:null}},
    {bentuk:"〜そばから", arti:"begitu ~, langsung (berulang)", penjelasan:"Menyatakan sesuatu terjadi berulang kali segera setelah hal sebelumnya selesai, biasanya bernada negatif.",
     rumus:"Kata kerja bentuk kamus / bentuk-た + そばから",
     contoh:[
       {jp:"片付けるそばから、子供が散らかす。", romaji:"Katazukeru soba kara, kodomo ga chirakasu.", id:"Begitu dibereskan, anak langsung mengacak-acaknya lagi."},
       {jp:"覚えるそばから忘れてしまう。", romaji:"Oboeru soba kara wasurete shimau.", id:"Begitu dihafal, langsung lupa lagi."}
     ],
     kalimat:{positif:{jp:"掃除するそばから、猫が毛をまき散らす。", romaji:"Souji suru soba kara, neko ga ke o makichirasu.", id:"Begitu selesai dibersihkan, kucing langsung menyebarkan bulunya lagi."},
              negatif:{jp:"説明するそばから質問が来て、話が進まない。", romaji:"Setsumei suru soba kara shitsumon ga kite, hanashi ga susumanai.", id:"Baru saja dijelaskan, pertanyaan langsung datang sehingga pembicaraan tidak maju-maju."},
              tanya:null}},
    {bentuk:"〜や", arti:"begitu ~ (lebih sastra)", penjelasan:"Bentuk sastra yang menyatakan suatu kejadian langsung diikuti kejadian lain.",
     rumus:"Kata kerja bentuk kamus + や（gaya sastra）",
     contoh:[
       {jp:"幕が開くや、場内は静まり返った。", romaji:"Maku ga hiraku ya, jounai wa shizumarikaetta.", id:"Begitu tirai dibuka, seluruh ruangan langsung hening."},
       {jp:"彼女は結果を聞くや、歓声を上げた。", romaji:"Kanojo wa kekka o kiku ya, kansei o ageta.", id:"Begitu mendengar hasilnya, dia langsung bersorak."}
     ],
     kalimat:{positif:{jp:"警報が鳴るや、住民は高台へ避難した。", romaji:"Keihou ga naru ya, juumin wa takadai e hinan shita.", id:"Begitu sirene peringatan berbunyi, warga langsung mengungsi ke tempat tinggi."},
              negatif:null,
              tanya:null}}
  ]},

  {bab:6, judul:"Menyatakan Sebab-Akibat Tingkat Lanjut", pola:[
    {bentuk:"〜ゆえに", arti:"karena ~ / oleh sebab itu", penjelasan:"Ungkapan formal/sastra untuk menyatakan sebab-akibat.",
     rumus:"Kata benda + ゆえに / ゆえの + kata benda; kalimat bentuk biasa + ゆえに（kata benda: 〜であるゆえに）",
     contoh:[
       {jp:"貧しさゆえに、彼は学校へ通えなかった。", romaji:"Mazushisa yue ni, kare wa gakkou e kayoenakatta.", id:"Karena kemiskinan, dia tidak bisa bersekolah."},
       {jp:"経験不足ゆえの失敗だった。", romaji:"Keiken busoku yue no shippai datta.", id:"Itu adalah kegagalan akibat kurangnya pengalaman."}
     ],
     kalimat:{positif:{jp:"彼は若さゆえに、無謀な挑戦を繰り返した。", romaji:"Kare wa wakasa yue ni, mubou na chousen o kurikaeshita.", id:"Karena masih muda, dia berulang kali melakukan tantangan yang nekat."},
              negatif:{jp:"資金不足ゆえに、計画は実行できなかった。", romaji:"Shikin busoku yue ni, keikaku wa jikkou dekinakatta.", id:"Karena kekurangan dana, rencana itu tidak bisa dilaksanakan."},
              tanya:null}},
    {bentuk:"〜につけ", arti:"setiap kali ~ / dalam hal apapun", penjelasan:"Menyatakan sesuatu yang selalu terpikirkan atau dirasakan setiap kali suatu situasi muncul.",
     rumus:"Kata kerja bentuk kamus + につけ; 何かにつけ = dalam hal apa pun",
     contoh:[
       {jp:"この写真を見るにつけ、昔のことを思い出す。", romaji:"Kono shashin o miru ni tsuke, mukashi no koto o omoidasu.", id:"Setiap kali melihat foto ini, saya teringat masa lalu."},
       {jp:"何かにつけ、彼は文句を言う。", romaji:"Nanika ni tsuke, kare wa monku o iu.", id:"Dalam hal apapun, dia selalu mengeluh."}
     ],
     kalimat:{positif:{jp:"故郷の歌を聞くにつけ、母の顔が思い浮かぶ。", romaji:"Kokyou no uta o kiku ni tsuke, haha no kao ga omoiukabu.", id:"Setiap kali mendengar lagu kampung halaman, wajah ibu terbayang di benak saya."},
              negatif:{jp:"何かにつけ彼は人のせいにして、自分では責任を取らない。", romaji:"Nanika ni tsuke kare wa hito no sei ni shite, jibun de wa sekinin o toranai.", id:"Dalam hal apa pun dia menyalahkan orang lain dan tidak mau bertanggung jawab sendiri."},
              tanya:null}},
    {bentuk:"〜手前", arti:"karena posisi/martabat ~ (tidak bisa tidak)", penjelasan:"Menyatakan suatu tindakan harus dilakukan karena posisi sosial atau janji yang sudah dibuat, demi menjaga muka.",
     rumus:"Kata kerja bentuk-た + 手前; kata benda + の手前",
     contoh:[
       {jp:"約束した手前、今さら断れない。", romaji:"Yakusoku shita temae, imasara kotowarenai.", id:"Karena sudah berjanji, sekarang tidak bisa menolak."},
       {jp:"部下の手前、弱音は吐けない。", romaji:"Buka no temae, yowane wa hakenai.", id:"Karena ada bawahan yang melihat, tidak bisa mengeluh."}
     ],
     kalimat:{positif:{jp:"子供の手前、彼は冷静を装った。", romaji:"Kodomo no temae, kare wa reisei o yosootta.", id:"Di hadapan anaknya, dia berpura-pura tenang."},
              negatif:{jp:"後輩の手前、失敗したとは言えなかった。", romaji:"Kouhai no temae, shippai shita to wa ienakatta.", id:"Di hadapan juniornya, dia tidak bisa mengakui bahwa dia telah gagal."},
              tanya:null}},
    {bentuk:"〜ばこそ", arti:"justru karena ~", penjelasan:"Menekankan bahwa alasan yang disebutkan adalah satu-satunya dan sebenarnya penyebab, sering untuk hal positif.",
     rumus:"Kata kerja bentuk-ば / kata sifat-ければ / kata benda + であれば + こそ",
     contoh:[
       {jp:"愛すればこそ、厳しく叱るのだ。", romaji:"Aisureba koso, kibishiku shikaru no da.", id:"Justru karena menyayangi, saya memarahi dengan keras."},
       {jp:"努力したればこそ、今の成功がある。", romaji:"Doryoku shitareba koso, ima no seikou ga aru.", id:"Justru karena usaha keras, kesuksesan sekarang ini ada."}
     ],
     kalimat:{positif:{jp:"健康であればこそ、仕事にも集中できる。", romaji:"Kenkou de areba koso, shigoto ni mo shuuchuu dekiru.", id:"Justru karena sehat, kita bisa berkonsentrasi pada pekerjaan."},
              negatif:null,
              tanya:null}},
    {bentuk:"〜あっての", arti:"berkat adanya ~ (baru bisa ada)", penjelasan:"Menyatakan sesuatu hanya mungkin ada berkat keberadaan hal lain yang disebutkan.",
     rumus:"Kata benda + あっての + kata benda",
     contoh:[
       {jp:"お客様あっての商売だ。", romaji:"Okyakusama atte no shoubai da.", id:"Bisnis ini ada berkat adanya pelanggan."},
       {jp:"健康あっての人生だ。", romaji:"Kenkou atte no jinsei da.", id:"Hidup ini berarti berkat adanya kesehatan."}
     ],
     kalimat:{positif:{jp:"地域の支えあっての学校だ。", romaji:"Chiiki no sasae atte no gakkou da.", id:"Sekolah ini bisa ada berkat dukungan masyarakat setempat."},
              negatif:{jp:"努力あっての成功であり、偶然ではない。", romaji:"Doryoku atte no seikou de ari, guuzen de wa nai.", id:"Kesuksesan ini ada berkat usaha, bukan karena kebetulan."},
              tanya:null}}
  ]},

  {bab:7, judul:"Menyatakan Penilaian & Kritik Formal", pola:[
    {bentuk:"〜のいたり", arti:"sangat ~ (ungkapan kehormatan/malu)", penjelasan:"Ungkapan formal untuk menyatakan perasaan ekstrem seperti kehormatan besar atau rasa malu yang mendalam.",
     rumus:"Kata benda（perasaan, mis. 感激・恐縮・赤面）+ のいたりです",
     contoh:[
       {jp:"このような機会をいただき、感激のいたりです。", romaji:"Kono you na kikai o itadaki, kangeki no itari desu.", id:"Mendapat kesempatan seperti ini sungguh sangat mengharukan."},
       {jp:"失態を演じてしまい、赤面のいたりです。", romaji:"Shittai o enjite shimai, sekimen no itari desu.", id:"Melakukan kesalahan memalukan, sungguh membuat malu."}
     ],
     kalimat:{positif:{jp:"身に余るお言葉をいただき、恐縮のいたりです。", romaji:"Mi ni amaru okotoba o itadaki, kyoushuku no itari desu.", id:"Menerima kata-kata yang terlalu baik untuk saya, saya sungguh merasa sangat sungkan."},
              negatif:null,
              tanya:null}},
    {bentuk:"〜の至り", arti:"puncak dari ~", penjelasan:"Variasi penulisan dari のいたり, menyatakan tingkat tertinggi suatu perasaan atau keadaan.",
     rumus:"Kata benda + の至り（mis. 光栄の至り、若気の至り）",
     contoh:[
       {jp:"若気の至りで無謀な行動をしてしまった。", romaji:"Wakage no itari de mubou na koudou o shite shimatta.", id:"Karena dorongan masa muda, saya melakukan tindakan nekat."},
       {jp:"光栄の至りに存じます。", romaji:"Kouei no itari ni zonjimasu.", id:"Saya merasa ini adalah suatu kehormatan besar."}
     ],
     kalimat:{positif:{jp:"ご招待いただき、光栄の至りです。", romaji:"Goshoutai itadaki, kouei no itari desu.", id:"Saya merasa sangat terhormat atas undangannya."},
              negatif:{jp:"若気の至りだったとはいえ、責任が免れるわけではない。", romaji:"Wakage no itari datta to wa ie, sekinin ga manugareru wake de wa nai.", id:"Meski itu dorongan masa muda, bukan berarti tanggung jawabnya hilang."},
              tanya:null}},
    {bentuk:"〜ともなると / 〜ともなれば", arti:"kalau sudah sampai pada tahap ~", penjelasan:"Menyatakan bahwa ketika mencapai suatu tingkat atau situasi tertentu, konsekuensi atau standar yang berlaku pun berubah.",
     rumus:"Kata benda + ともなると / ともなれば",
     contoh:[
       {jp:"部長ともなると、責任も大きくなる。", romaji:"Buchou tomo naru to, sekinin mo ookiku naru.", id:"Kalau sudah menjadi kepala departemen, tanggung jawabnya pun semakin besar."},
       {jp:"受験シーズンともなれば、図書館は満席になる。", romaji:"Juken shiizun tomo nareba, toshokan wa manseki ni naru.", id:"Kalau sudah musim ujian masuk, perpustakaan jadi penuh."}
     ],
     kalimat:{positif:{jp:"経営者ともなると、判断の一つ一つが社運を左右する。", romaji:"Keieisha tomo naru to, handan no hitotsu hitotsu ga shaun o sayuu suru.", id:"Kalau sudah menjadi pengelola perusahaan, setiap keputusan menentukan nasib perusahaan."},
              negatif:{jp:"プロともなれば、言い訳は通用しない。", romaji:"Puro tomo nareba, iiwake wa tsuuyou shinai.", id:"Kalau sudah profesional, alasan tidak akan diterima."},
              tanya:null}},
    {bentuk:"〜ともあろう", arti:"yang semestinya ~ (kritik atas kegagalan sesuai status)", penjelasan:"Menyatakan kekecewaan karena seseorang dengan status/reputasi tertentu melakukan hal yang tidak pantas dengan statusnya.",
     rumus:"Kata benda（jabatan/status）+ ともあろう + 人 / 者 / 人物が",
     contoh:[
       {jp:"医者ともあろう者が、そんな初歩的なミスをするとは。", romaji:"Isha tomo arou mono ga, sonna shoho-teki na misu o suru to wa.", id:"Tidak disangka seorang yang sudah menjadi dokter melakukan kesalahan sedasar itu."},
       {jp:"大臣ともあろう人物が、無責任な発言をした。", romaji:"Daijin tomo arou jinbutsu ga, musekinin na hatsugen o shita.", id:"Seorang yang sudah menjadi menteri membuat pernyataan yang tidak bertanggung jawab."}
     ],
     kalimat:{positif:{jp:"校長ともあろう人が、生徒の前で暴言を吐いた。", romaji:"Kouchou tomo arou hito ga, seito no mae de bogen o haita.", id:"Seorang yang sudah menjadi kepala sekolah mengucapkan kata-kata kasar di depan murid."},
              negatif:{jp:"教師ともあろう者が、そんな基本も知らないとは。", romaji:"Kyoushi tomo arou mono ga, sonna kihon mo shiranai to wa.", id:"Tidak disangka, seorang yang sudah menjadi guru bahkan tidak tahu dasar seperti itu."},
              tanya:null}},
    {bentuk:"〜に堪えない", arti:"tidak tahan ~ / tidak pantas untuk ~", penjelasan:"Menyatakan sesuatu terlalu buruk untuk ditoleransi, atau sebaliknya perasaan yang terlalu kuat untuk ditahan.",
     rumus:"Kata kerja bentuk kamus + に堪えない; kata benda + に堪えない（mis. 感謝の念に堪えない）",
     contoh:[
       {jp:"彼の発言は聞くに堪えない内容だった。", romaji:"Kare no hatsugen wa kiku ni taenai naiyou datta.", id:"Pernyataannya adalah isi yang tidak tahan untuk didengarkan."},
       {jp:"感謝の念に堪えません。", romaji:"Kansha no nen ni taemasen.", id:"Saya tidak bisa menahan rasa terima kasih yang mendalam."}
     ],
     kalimat:{positif:{jp:"その光景は見るに堪えないものだった。", romaji:"Sono koukei wa miru ni taenai mono datta.", id:"Pemandangan itu sungguh tidak tahan untuk dilihat."},
              negatif:null,
              tanya:null}}
  ]},

  {bab:8, judul:"Menyatakan Pengandaian & Kemungkinan Tingkat Lanjut", pola:[
    {bentuk:"〜ものなら", arti:"andai bisa ~ (saja)", penjelasan:"Menyatakan pengandaian terhadap sesuatu yang sulit/mustahil dilakukan, sering diikuti keinginan kuat.",
     rumus:"Kata kerja bentuk potensial kamus（〜できる・〜れる）+ ものなら",
     contoh:[
       {jp:"できるものなら、もう一度やり直したい。", romaji:"Dekiru mono nara, mou ichido yarinaoshitai.", id:"Andai bisa, saya ingin mengulang sekali lagi."},
       {jp:"行けるものなら、今すぐ彼女に会いに行きたい。", romaji:"Ikeru mono nara, ima sugu kanojo ni ai ni ikitai.", id:"Andai bisa pergi, saya ingin langsung menemuinya sekarang."}
     ],
     kalimat:{positif:{jp:"戻れるものなら、あの日に戻ってやり直したい。", romaji:"Modoreru mono nara, ano hi ni modotte yarinaoshitai.", id:"Andai bisa kembali, saya ingin kembali ke hari itu dan mengulanginya."},
              negatif:null,
              tanya:null}},
    {bentuk:"〜うものなら", arti:"kalau sampai berani ~ (akibat buruk)", penjelasan:"Menyatakan jika suatu tindakan nekat dilakukan, maka akan ada konsekuensi serius.",
     rumus:"Kata kerja bentuk-（よ）う + ものなら",
     contoh:[
       {jp:"少しでも遅刻しようものなら、厳しく叱られる。", romaji:"Sukoshi demo chikoku shiyou mono nara, kibishiku shikarareru.", id:"Kalau sampai terlambat sedikit saja, pasti akan dimarahi keras."},
       {jp:"嘘をつこうものなら、信用を失うだろう。", romaji:"Uso o tsukou mono nara, shinyou o ushinau darou.", id:"Kalau sampai berbohong, pasti akan kehilangan kepercayaan."}
     ],
     kalimat:{positif:{jp:"期限に遅れようものなら、契約は打ち切られるだろう。", romaji:"Kigen ni okureyou mono nara, keiyaku wa uchikirareru darou.", id:"Kalau sampai terlambat dari tenggat, kontraknya pasti akan diputus."},
              negatif:{jp:"秘密を漏らそうものなら、二度と信頼されない。", romaji:"Himitsu o morasou mono nara, nido to shinrai sarenai.", id:"Kalau sampai membocorkan rahasia, dia tidak akan dipercaya lagi."},
              tanya:null}},
    {bentuk:"〜(よ)うが〜まいが", arti:"baik ~ ataupun tidak", penjelasan:"Menyatakan sesuatu tidak berpengaruh, apapun pilihannya hasilnya sama.",
     rumus:"Kata kerja bentuk-（よ）う + が + kata kerja bentuk kamus + まいが（する → しようがしまいが）",
     contoh:[
       {jp:"雨が降ろうが降るまいが、試合は行われる。", romaji:"Ame ga furou ga furumai ga, shiai wa okonawareru.", id:"Baik hujan turun ataupun tidak, pertandingan tetap dilaksanakan."},
       {jp:"彼が賛成しようがしまいが、計画は進める。", romaji:"Kare ga sansei shiyou ga shimai ga, keikaku wa susumeru.", id:"Baik dia setuju ataupun tidak, rencana akan tetap dilanjutkan."}
     ],
     kalimat:{positif:{jp:"周囲が応援しようがしまいが、彼は挑戦を続ける。", romaji:"Shuui ga ouen shiyou ga shimai ga, kare wa chousen o tsuzukeru.", id:"Baik orang-orang di sekitarnya mendukung ataupun tidak, dia tetap melanjutkan tantangannya."},
              negatif:{jp:"周囲が応援しようがしまいが、彼は決して諦めない。", romaji:"Shuui ga ouen shiyou ga shimai ga, kare wa kesshite akiramenai.", id:"Baik orang-orang di sekitarnya mendukung ataupun tidak, dia tidak akan pernah menyerah."},
              tanya:null}},
    {bentuk:"〜いかんによらず / 〜いかんにかかわらず", arti:"apapun ~nya / tanpa memandang ~", penjelasan:"Menyatakan suatu hal tidak dipengaruhi oleh keadaan atau alasan apapun.",
     rumus:"Kata benda + のいかんによらず / のいかんにかかわらず",
     contoh:[
       {jp:"理由のいかんによらず、遅刻は遅刻だ。", romaji:"Riyuu no ikan ni yorazu, chikoku wa chikoku da.", id:"Apapun alasannya, terlambat tetaplah terlambat."},
       {jp:"結果のいかんにかかわらず、全力を尽くすつもりだ。", romaji:"Kekka no ikan ni kakawarazu, zenryoku o tsukusu tsumori da.", id:"Tanpa memandang hasilnya, saya berniat berusaha sekuat tenaga."}
     ],
     kalimat:{positif:{jp:"成績のいかんにかかわらず、全員が参加できる。", romaji:"Seiseki no ikan ni kakawarazu, zen'in ga sanka dekiru.", id:"Tanpa memandang nilai, semua orang bisa ikut serta."},
              negatif:{jp:"事情のいかんによらず、無断欠席は認められない。", romaji:"Jijou no ikan ni yorazu, mudan kesseki wa mitomerarenai.", id:"Apapun keadaannya, ketidakhadiran tanpa pemberitahuan tidak diterima."},
              tanya:{jp:"天候のいかんにかかわらず、行事は実施されますか。", romaji:"Tenkou no ikan ni kakawarazu, gyouji wa jisshi saremasu ka.", id:"Apakah acaranya tetap dilaksanakan tanpa memandang cuaca?"}}},
    {bentuk:"〜ところを", arti:"di tengah situasi ~ (meski merepotkan)", penjelasan:"Digunakan untuk menyatakan permintaan maaf atau terima kasih atas sesuatu yang dilakukan di tengah situasi yang kurang tepat/merepotkan.",
     rumus:"Kata sifat-い（お忙しい など）/ kata benda + の + ところを",
     contoh:[
       {jp:"お忙しいところを、ご出席いただきありがとうございます。", romaji:"Oisogashii tokoro o, goshusseki itadaki arigatou gozaimasu.", id:"Terima kasih sudah hadir di tengah kesibukan Anda."},
       {jp:"お休みのところを申し訳ございません。", romaji:"Oyasumi no tokoro o moushiwake gozaimasen.", id:"Mohon maaf mengganggu di waktu istirahat Anda."}
     ],
     kalimat:{positif:{jp:"お忙しいところを、資料をご確認いただきありがとうございます。", romaji:"Oisogashii tokoro o, shiryou o gokakunin itadaki arigatou gozaimasu.", id:"Terima kasih sudah memeriksa dokumennya di tengah kesibukan Anda."},
              negatif:null,
              tanya:null}}
  ]},

  {bab:9, judul:"Ungkapan Formal dalam Surat & Pidato", pola:[
    {bentuk:"〜の限りを尽くす", arti:"melakukan sepenuhnya ~ / mengerahkan segala ~", penjelasan:"Menyatakan melakukan sesuatu secara maksimal, mengerahkan semua yang dimiliki.",
     rumus:"Kata benda + の限りを尽くす / の限りを尽くして",
     contoh:[
       {jp:"贅沢の限りを尽くした生活を送っていた。", romaji:"Zeitaku no kagiri o tsukushita seikatsu o okutte ita.", id:"Dia menjalani hidup dengan kemewahan yang luar biasa."},
       {jp:"力の限りを尽くして戦った。", romaji:"Chikara no kagiri o tsukushite tatakatta.", id:"Bertarung dengan mengerahkan seluruh kekuatan."}
     ],
     kalimat:{positif:{jp:"彼は声の限りを尽くして叫んだ。", romaji:"Kare wa koe no kagiri o tsukushite sakenda.", id:"Dia berteriak sekuat-kuatnya."},
              negatif:{jp:"力の限りを尽くしても、目標には届かなかった。", romaji:"Chikara no kagiri o tsukushite mo, mokuhyou ni wa todokanakatta.", id:"Meski sudah mengerahkan seluruh kekuatan, targetnya tetap tidak tercapai."},
              tanya:null}},
    {bentuk:"〜をもって(終わりとする)", arti:"dengan ini (mengakhiri) ~", penjelasan:"Ungkapan formal yang sering digunakan di penutup pidato atau surat resmi.",
     rumus:"Kata benda（以上・これ など）+ をもって / をもちまして（sopan）",
     contoh:[
       {jp:"以上をもちまして、閉会のご挨拶とさせていただきます。", romaji:"Ijou o mochimashite, heikai no goaisatsu to sasete itadakimasu.", id:"Dengan ini saya tutup sebagai sambutan penutupan acara."},
       {jp:"これをもって、本日の発表を終わります。", romaji:"Kore o motte, honjitsu no happyou o owarimasu.", id:"Dengan ini saya akhiri presentasi hari ini."}
     ],
     kalimat:{positif:{jp:"これをもちまして、本日の説明会を終了いたします。", romaji:"Kore o mochimashite, honjitsu no setsumeikai o shuuryou itashimasu.", id:"Dengan ini, sesi penjelasan hari ini kami akhiri."},
              negatif:null,
              tanya:null}},
    {bentuk:"〜ばこそ(で)ございます", arti:"justru karena ~ (sangat formal/keigo)", penjelasan:"Bentuk sangat formal dari ばこそ, sering digunakan dalam pidato atau ucapan terima kasih resmi.",
     rumus:"Kata benda + あればこそでございます; kata kerja bentuk-ば + こそでございます",
     contoh:[
       {jp:"皆様のご支援あればこそでございます。", romaji:"Minasama no goshien areba koso de gozaimasu.", id:"Ini semua berkat dukungan dari Anda sekalian."},
       {jp:"日々の努力あればこそ、今日の成果がございます。", romaji:"Hibi no doryoku areba koso, kyou no seika ga gozaimasu.", id:"Berkat usaha sehari-hari, ada hasil hari ini."}
     ],
     kalimat:{positif:{jp:"お客様のご愛顧あればこそでございます。", romaji:"Okyakusama no goaiko areba koso de gozaimasu.", id:"Ini semua berkat dukungan setia para pelanggan."},
              negatif:null,
              tanya:null}},
    {bentuk:"〜の運びとなる", arti:"sampai pada tahap/keputusan ~", penjelasan:"Ungkapan formal menyatakan sesuatu akhirnya terlaksana atau diputuskan setelah proses tertentu.",
     rumus:"Kata kerja bentuk kamus + 運びとなる / 運びとなりました",
     contoh:[
       {jp:"来月、新店舗をオープンする運びとなりました。", romaji:"Raigetsu, shin tenpo o oopun suru hakobi to narimashita.", id:"Bulan depan, akhirnya diputuskan untuk membuka toko baru."},
       {jp:"両社は業務提携を結ぶ運びとなった。", romaji:"Ryousha wa gyoumu teikei o musubu hakobi to natta.", id:"Kedua perusahaan akhirnya sampai pada kesepakatan kerja sama."}
     ],
     kalimat:{positif:{jp:"協議の結果、新工場を建設する運びとなった。", romaji:"Kyougi no kekka, shin koujou o kensetsu suru hakobi to natta.", id:"Hasil perundingan, akhirnya diputuskan untuk membangun pabrik baru."},
              negatif:{jp:"予定通り開店する運びとはならなかった。", romaji:"Yotei doori kaiten suru hakobi to wa naranakatta.", id:"Akhirnya tidak jadi dibuka sesuai jadwal yang direncanakan."},
              tanya:null}},
    {bentuk:"〜に他ならない", arti:"tidak lain adalah ~ / semata-mata ~", penjelasan:"Menegaskan bahwa sesuatu adalah penyebab atau identitas yang sebenarnya, tanpa kemungkinan lain.",
     rumus:"Kata benda + に他ならない",
     contoh:[
       {jp:"この成功は皆様のご協力に他ならない。", romaji:"Kono seikou wa minasama no gokyouryoku ni hoka naranai.", id:"Kesuksesan ini tidak lain adalah berkat kerja sama Anda semua."},
       {jp:"彼の行動は嫉妬に他ならない。", romaji:"Kare no koudou wa shitto ni hoka naranai.", id:"Tindakannya tidak lain adalah karena rasa iri."}
     ],
     kalimat:{positif:{jp:"この事故は、安全確認の怠慢に他ならない。", romaji:"Kono jiko wa, anzen kakunin no taiman ni hoka naranai.", id:"Kecelakaan ini tidak lain adalah akibat kelalaian dalam pemeriksaan keselamatan."},
              negatif:{jp:"それは偶然ではなく、長年の努力の結果に他ならない。", romaji:"Sore wa guuzen de wa naku, naganen no doryoku no kekka ni hoka naranai.", id:"Itu bukan kebetulan, melainkan hasil usaha bertahun-tahun."},
              tanya:null}}
  ]},

  {bab:10, judul:"Struktur Lanjutan & Penegasan", pola:[
    {bentuk:"〜なくして(は)", arti:"tanpa ~ (tidak mungkin)", penjelasan:"Menyatakan sesuatu mustahil terjadi tanpa adanya hal yang disebutkan.",
     rumus:"Kata benda + なくして（は）",
     contoh:[
       {jp:"努力なくして成功はあり得ない。", romaji:"Doryoku nakushite seikou wa arienai.", id:"Tanpa usaha, kesuksesan tidak mungkin ada."},
       {jp:"周囲の協力なくしては、このプロジェクトは完成しなかった。", romaji:"Shuui no kyouryoku nakushite wa, kono purojekuto wa kansei shinakatta.", id:"Tanpa kerja sama orang sekitar, proyek ini tidak akan selesai."}
     ],
     kalimat:{positif:{jp:"彼の協力なくして、この事業の成功はあり得なかった。", romaji:"Kare no kyouryoku nakushite, kono jigyou no seikou wa arienakatta.", id:"Tanpa kerja samanya, kesuksesan usaha ini tidak mungkin terwujud."},
              negatif:null,
              tanya:null}},
    {bentuk:"〜ないものでもない", arti:"bukan berarti tidak mungkin ~", penjelasan:"Menyatakan kemungkinan kecil namun tidak sepenuhnya menutup kemungkinan tersebut.",
     rumus:"Kata kerja bentuk-ない + ものでもない",
     contoh:[
       {jp:"条件次第では、協力しないものでもない。", romaji:"Jouken shidai de wa, kyouryoku shinai mono de mo nai.", id:"Tergantung kondisinya, bukan tidak mungkin saya akan membantu."},
       {jp:"努力すれば、合格できないものでもない。", romaji:"Doryoku sureba, goukaku dekinai mono de mo nai.", id:"Kalau berusaha, bukan tidak mungkin bisa lulus."}
     ],
     kalimat:{positif:{jp:"値段次第では、購入を検討しないものでもない。", romaji:"Nedan shidai de wa, kounyuu o kentou shinai mono de mo nai.", id:"Tergantung harganya, bukan tidak mungkin saya akan mempertimbangkan untuk membeli."},
              negatif:null,
              tanya:null}},
    {bentuk:"〜ことなしに", arti:"tanpa melakukan ~", penjelasan:"Menyatakan sesuatu dilakukan tanpa disertai tindakan tertentu, atau sesuatu mustahil tanpa tindakan itu.",
     rumus:"Kata kerja bentuk kamus + ことなしに",
     contoh:[
       {jp:"失敗することなしに、成長することはできない。", romaji:"Shippai suru koto nashi ni, seichou suru koto wa dekinai.", id:"Tanpa mengalami kegagalan, pertumbuhan tidak mungkin terjadi."},
       {jp:"彼は何も言うことなしに去っていった。", romaji:"Kare wa nani mo iu koto nashi ni satte itta.", id:"Dia pergi tanpa mengatakan apa-apa."}
     ],
     kalimat:{positif:{jp:"彼は挨拶することなしに、会議室を出ていった。", romaji:"Kare wa aisatsu suru koto nashi ni, kaigishitsu o dete itta.", id:"Dia keluar dari ruang rapat tanpa mengucapkan salam."},
              negatif:{jp:"練習することなしに、上達は望めない。", romaji:"Renshuu suru koto nashi ni, joutatsu wa nozomenai.", id:"Tanpa berlatih, kemajuan tidak bisa diharapkan."},
              tanya:null}},
    {bentuk:"〜んがため(に)", arti:"demi untuk ~ (tujuan kuat, sastra)", penjelasan:"Bentuk sastra menyatakan tujuan yang sangat kuat di balik suatu tindakan.",
     rumus:"Kata kerja bentuk-ない（buang ない）+ んがため（に）（する → せんがため）",
     contoh:[
       {jp:"夢を叶えんがために、彼は全てを捧げた。", romaji:"Yume o kanaen ga tame ni, kare wa subete o sasageta.", id:"Demi mewujudkan mimpinya, dia mengorbankan segalanya."},
       {jp:"家族を守らんがために、必死で働いた。", romaji:"Kazoku o mamoran ga tame ni, hisshi de hataraita.", id:"Demi melindungi keluarganya, dia bekerja mati-matian."}
     ],
     kalimat:{positif:{jp:"真実を明らかにせんがため、彼は調査を続けた。", romaji:"Shinjitsu o akiraka ni sen ga tame, kare wa chousa o tsuzuketa.", id:"Demi mengungkap kebenaran, dia terus melanjutkan penyelidikan."},
              negatif:null,
              tanya:null}},
    {bentuk:"〜すら / 〜ですら", arti:"bahkan ~ pun", penjelasan:"Menekankan kasus ekstrem untuk menunjukkan betapa luasnya suatu kondisi, mirip さえ namun lebih formal.",
     rumus:"Kata benda + すら / ですら",
     contoh:[
       {jp:"専門家ですら、この問題の答えを知らない。", romaji:"Senmonka de sura, kono mondai no kotae o shiranai.", id:"Bahkan seorang ahli pun tidak tahu jawaban masalah ini."},
       {jp:"子供ですら理解できる説明だった。", romaji:"Kodomo de sura rikai dekiru setsumei datta.", id:"Itu adalah penjelasan yang bahkan anak kecil pun bisa pahami."}
     ],
     kalimat:{positif:{jp:"専門家ですら驚くほどの速さで技術が進歩している。", romaji:"Senmonka de sura odoroku hodo no hayasa de gijutsu ga shinpo shite iru.", id:"Teknologi berkembang dengan kecepatan yang bahkan membuat para ahli terkejut."},
              negatif:{jp:"彼は忙しくて、食事をする時間すらない。", romaji:"Kare wa isogashikute, shokuji o suru jikan sura nai.", id:"Dia begitu sibuk sampai bahkan tidak punya waktu untuk makan."},
              tanya:{jp:"専門家ですら分からない問題を、素人が解けますか。", romaji:"Senmonka de sura wakaranai mondai o, shirouto ga tokemasu ka.", id:"Masalah yang bahkan ahli pun tidak tahu jawabannya, bisakah orang awam menyelesaikannya?"}}}
  ]}
];
