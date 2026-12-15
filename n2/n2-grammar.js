// ===================================================================
// Qategori Nihongo - Materi Bunpou (文法) JLPT N2
// window.N2_GRAMMAR: array bab, tiap bab punya beberapa pola.
// ===================================================================
window.N2_GRAMMAR = [

  {bab:1, judul:"Alasan & Akibat Lanjutan", pola:[
    {bentuk:"〜ばかりに", arti:"gara-gara ~ (akibat buruk tak terduga)", penjelasan:"Menyatakan bahwa suatu hal kecil/sepele menyebabkan akibat buruk yang tidak diinginkan. Nuansa penyesalan lebih kuat daripada せいで.",
     rumus:"Kata kerja bentuk-た・kata sifat-い bentuk lampau・kata sifat-な + な + ばかりに\nDiikuti akibat buruk yang tidak diinginkan",
     contoh:[
       {jp:"一言余計なことを言ったばかりに、喧嘩になった。", romaji:"Hitokoto yokei na koto o itta bakari ni, kenka ni natta.", id:"Gara-gara mengucapkan satu kata yang tidak perlu, jadi bertengkar."},
       {jp:"電車を一本逃したばかりに、遅刻してしまった。", romaji:"Densha o ippon nogashita bakari ni, chikoku shite shimatta.", id:"Gara-gara ketinggalan satu kereta, jadi terlambat."}
     ],
     kalimat:{positif:{jp:"傘を持たずに出かけたばかりに、びしょぬれになってしまった。", romaji:"Kasa o motazu ni dekaketa bakari ni, bishonure ni natte shimatta.", id:"Gara-gara pergi tanpa membawa payung, akhirnya basah kuyup."},
              negatif:null,
              tanya:null}},
    {bentuk:"〜せいか", arti:"mungkin karena ~ (dugaan penyebab)", penjelasan:"Menyatakan dugaan penyebab suatu hasil, tanpa yakin sepenuhnya (berbeda dengan せいで yang lebih pasti menyalahkan).",
     rumus:"Kata benda + の + せいか ／ kata kerja・kata sifat bentuk biasa + せいか",
     contoh:[
       {jp:"年のせいか、最近疲れやすい。", romaji:"Toshi no sei ka, saikin tsukareyasui.", id:"Mungkin karena usia, akhir-akhir ini mudah lelah."},
       {jp:"寝不足のせいか、頭がぼんやりする。", romaji:"Nebusoku no sei ka, atama ga bonyari suru.", id:"Mungkin karena kurang tidur, kepala terasa tidak fokus."}
     ],
     kalimat:{positif:{jp:"季節の変わり目のせいか、体調を崩す人が多い。", romaji:"Kisetsu no kawarime no sei ka, taichou o kuzusu hito ga ooi.", id:"Mungkin karena pergantian musim, banyak orang yang kondisi badannya menurun."},
              negatif:{jp:"暑さのせいか、あまり食欲がない。", romaji:"Atsusa no sei ka, amari shokuyoku ga nai.", id:"Mungkin karena panas, nafsu makan saya tidak begitu ada."},
              tanya:null}},
    {bentuk:"〜ことだし", arti:"karena toh ~ (alasan santai)", penjelasan:"Memberikan salah satu alasan (dari beberapa alasan) dengan nada santai/informal untuk mendukung suatu keputusan.",
     rumus:"Kata kerja・kata sifat bentuk biasa + ことだし（kata benda・kata sifat-な + なことだし）",
     contoh:[
       {jp:"天気もいいことだし、散歩に行こう。", romaji:"Tenki mo ii koto dashi, sanpo ni ikou.", id:"Toh cuacanya juga bagus, ayo jalan-jalan."},
       {jp:"もう遅いことだし、そろそろ帰りましょう。", romaji:"Mou osoi koto dashi, sorosoro kaerimashou.", id:"Toh sudah larut, ayo mulai pulang."}
     ],
     kalimat:{positif:{jp:"せっかく近くまで来たことだし、旧友の店に寄っていこう。", romaji:"Sekkaku chikaku made kita koto dashi, kyuuyuu no mise ni yotte ikou.", id:"Toh sudah jauh-jauh sampai dekat sini, ayo sekalian mampir ke toko teman lama."},
              negatif:null,
              tanya:null}},
    {bentuk:"〜もの／もん", arti:"karena begini ~ (alasan personal/informal)", penjelasan:"Memberikan alasan dengan nada agak kekanak-kanakan atau membela diri, umum dalam percakapan santai.",
     rumus:"Kalimat bentuk biasa + んだもの／んだもん（di akhir kalimat, percakapan santai）",
     contoh:[
       {jp:"だって、時間がなかったんだもん。", romaji:"Datte, jikan ga nakatta n da mon.", id:"Habisnya, kan waktunya tidak ada."},
       {jp:"仕方ないよ、初めてだったんだもの。", romaji:"Shikata nai yo, hajimete datta n da mono.", id:"Ya mau bagaimana lagi, kan baru pertama kali."}
     ],
     kalimat:{positif:{jp:"だって、向こうが先に約束を破ったんだもん。", romaji:"Datte, mukou ga saki ni yakusoku o yabutta n da mon.", id:"Habisnya, kan pihak sana yang lebih dulu melanggar janji."},
              negatif:{jp:"だって、その知らせを聞いていなかったんだもん。", romaji:"Datte, sono shirase o kiite inakatta n da mon.", id:"Habisnya, kan saya belum mendengar kabar itu."},
              tanya:null}},
    {bentuk:"〜ゆえに", arti:"oleh karena itu ~ (formal tertulis)", penjelasan:"Bentuk formal dan sastrawi untuk menyatakan sebab-akibat, sering muncul dalam tulisan resmi atau pidato.",
     rumus:"Kata benda + ゆえに ／ kata kerja・kata sifat bentuk biasa + ゆえに\nKata benda + ゆえの + kata benda",
     contoh:[
       {jp:"経験不足ゆえに、失敗してしまった。", romaji:"Keiken busoku yue ni, shippai shite shimatta.", id:"Karena kurangnya pengalaman, akhirnya gagal."},
       {jp:"若さゆえの過ちだった。", romaji:"Wakasa yue no ayamachi datta.", id:"Itu adalah kesalahan yang terjadi karena kemudaan."}
     ],
     kalimat:{positif:{jp:"彼の誠実さゆえに、多くの人に信頼されている。", romaji:"Kare no seijitsu-sa yue ni, ooku no hito ni shinrai sarete iru.", id:"Karena kejujurannya, ia dipercaya oleh banyak orang."},
              negatif:{jp:"資金不足ゆえに、事業を続けられなかった。", romaji:"Shikin busoku yue ni, jigyou o tsuzukerarenakatta.", id:"Karena kekurangan dana, usaha itu tidak dapat dilanjutkan."},
              tanya:null}}
  ]},

  {bab:2, judul:"Syarat & Batas Kondisi", pola:[
    {bentuk:"〜ないかぎり", arti:"selama tidak ~ (maka tidak akan)", penjelasan:"Menyatakan bahwa selama syarat negatif ini tidak berubah, hasil tertentu tidak akan terjadi.",
     rumus:"Kata kerja bentuk-ない + かぎり",
     contoh:[
       {jp:"努力しないかぎり、成功はできない。", romaji:"Doryoku shinai kagiri, seikou wa dekinai.", id:"Selama tidak berusaha, tidak akan bisa sukses."},
       {jp:"謝らないかぎり、許すつもりはない。", romaji:"Ayamaranai kagiri, yurusu tsumori wa nai.", id:"Selama tidak minta maaf, saya tidak berniat memaafkan."}
     ],
     kalimat:{positif:{jp:"自分で調べないかぎり、本当のことは分からない。", romaji:"Jibun de shirabenai kagiri, hontou no koto wa wakaranai.", id:"Selama tidak menyelidikinya sendiri, kebenarannya tidak akan diketahui."},
              negatif:null,
              tanya:{jp:"練習しないかぎり、上達しないんですか。", romaji:"Renshuu shinai kagiri, joutatsu shinai n desu ka.", id:"Apakah selama tidak berlatih, tidak akan bisa berkembang?"}}},
    {bentuk:"〜ないとも限らない", arti:"tidak menutup kemungkinan ~", penjelasan:"Menyatakan bahwa suatu kemungkinan (meski kecil) tidak bisa disingkirkan sepenuhnya.",
     rumus:"Kata kerja bentuk-ない + とも限らない",
     contoh:[
       {jp:"明日、雨が降らないとも限らない。", romaji:"Ashita, ame ga furanai to mo kagiranai.", id:"Besok, tidak menutup kemungkinan akan hujan."},
       {jp:"失敗しないとも限らないから、準備しておこう。", romaji:"Shippai shinai to mo kagiranai kara, junbi shite okou.", id:"Karena tidak menutup kemungkinan gagal, mari bersiap-siap."}
     ],
     kalimat:{positif:{jp:"天気が急に変わらないとも限らないので、傘を持っていこう。", romaji:"Tenki ga kyuu ni kawaranai to mo kagiranai node, kasa o motte ikou.", id:"Karena tidak menutup kemungkinan cuaca berubah mendadak, mari bawa payung."},
              negatif:null,
              tanya:null}},
    {bentuk:"〜ものなら", arti:"kalau sampai ~ (mengandaikan hal berisiko)", penjelasan:"Mengandaikan kemungkinan terjadinya sesuatu yang sulit/berisiko, sering diikuti akibat serius.",
     rumus:"Kata kerja bentuk kamus／bentuk-よう + ものなら",
     contoh:[
       {jp:"できるものなら、今すぐ会いたい。", romaji:"Dekiru mono nara, ima sugu aitai.", id:"Kalau bisa, saya ingin bertemu sekarang juga."},
       {jp:"遅刻しようものなら、大変なことになる。", romaji:"Chikoku shiyou mono nara, taihen na koto ni naru.", id:"Kalau sampai terlambat, bisa jadi masalah besar."}
     ],
     kalimat:{positif:{jp:"戻れるものなら、あの日に戻ってやり直したい。", romaji:"Modoreru mono nara, ano hi ni modotte yarinaoshitai.", id:"Kalau bisa kembali, saya ingin kembali ke hari itu dan mengulanginya."},
              negatif:null,
              tanya:null}},
    {bentuk:"〜くらいなら", arti:"daripada ~ (lebih baik)", penjelasan:"Menyatakan bahwa pilihan yang disebutkan sangat tidak diinginkan, sampai-sampai pilihan lain (biasanya juga tidak enak) lebih dipilih.",
     rumus:"Kata kerja bentuk kamus + くらいなら",
     contoh:[
       {jp:"謝るくらいなら、最初からやらない。", romaji:"Ayamaru kurai nara, saisho kara yaranai.", id:"Daripada harus minta maaf, lebih baik tidak melakukannya dari awal."},
       {jp:"あの人に頼むくらいなら、自分でやる。", romaji:"Ano hito ni tanomu kurai nara, jibun de yaru.", id:"Daripada minta tolong orang itu, lebih baik saya lakukan sendiri."}
     ],
     kalimat:{positif:{jp:"満員電車に乗るくらいなら、歩いて行くほうがましだ。", romaji:"Man'in densha ni noru kurai nara, aruite iku hou ga mashi da.", id:"Daripada naik kereta yang penuh sesak, lebih baik jalan kaki saja."},
              negatif:null,
              tanya:{jp:"頭を下げるくらいなら、仕事を辞めるんですか。", romaji:"Atama o sageru kurai nara, shigoto o yameru n desu ka.", id:"Daripada menundukkan kepala (minta maaf), Anda mau berhenti kerja?"}}},
    {bentuk:"〜さもないと", arti:"kalau tidak begitu ~ (maka)", penjelasan:"Memberikan peringatan: jika syarat sebelumnya tidak dipenuhi, akibat buruk akan terjadi.",
     rumus:"Kalimat perintah／ajakan + さもないと + akibat buruk\nKata sambung di awal kalimat kedua",
     contoh:[
       {jp:"早く出発しよう。さもないと、遅れてしまう。", romaji:"Hayaku shuppatsu shiyou. Samonaito, okurete shimau.", id:"Ayo berangkat lebih cepat. Kalau tidak, kita akan terlambat."},
       {jp:"薬を飲みなさい。さもないと、悪化しますよ。", romaji:"Kusuri o nominasai. Samonaito, akka shimasu yo.", id:"Minumlah obat. Kalau tidak, akan memburuk lho."}
     ],
     kalimat:{positif:{jp:"今すぐ連絡しなさい。さもないと、誤解が広がってしまいます。", romaji:"Ima sugu renraku shinasai. Samonaito, gokai ga hirogatte shimaimasu.", id:"Segera hubungi dia. Kalau tidak, kesalahpahaman akan menyebar."},
              negatif:null,
              tanya:null}}
  ]},

  {bab:3, judul:"Proses & Tahapan Waktu", pola:[
    {bentuk:"〜あげく(に)", arti:"pada akhirnya ~ (setelah proses, biasanya negatif)", penjelasan:"Menyatakan hasil akhir (biasanya tidak menyenangkan) setelah melalui proses panjang penuh usaha/kebingungan.",
     rumus:"Kata kerja bentuk-た + あげく(に) ／ kata benda + のあげく(に)",
     contoh:[
       {jp:"長時間迷ったあげく、結局買わなかった。", romaji:"Choujikan mayotta ageku, kekkyoku kawanakatta.", id:"Setelah bimbang lama, akhirnya tidak jadi membeli."},
       {jp:"さんざん悩んだあげく、会社を辞めることにした。", romaji:"Sanzan nayanda ageku, kaisha o yameru koto ni shita.", id:"Setelah galau habis-habisan, akhirnya memutuskan berhenti kerja."}
     ],
     kalimat:{positif:{jp:"何度も書き直したあげく、結局最初の案に戻った。", romaji:"Nando mo kakinaoshita ageku, kekkyoku saisho no an ni modotta.", id:"Setelah menulis ulang berkali-kali, akhirnya kembali ke rancangan awal."},
              negatif:{jp:"長く話し合ったあげく、結論が出なかった。", romaji:"Nagaku hanashiatta ageku, ketsuron ga denakatta.", id:"Setelah berdiskusi lama, akhirnya kesimpulan tidak kunjung keluar."},
              tanya:null}},
    {bentuk:"〜末に", arti:"setelah melalui ~ (proses panjang, hasil akhir)", penjelasan:"Mirip あげく tapi lebih netral (bisa hasil positif maupun negatif), menekankan proses panjang sebelum hasil akhir.",
     rumus:"Kata kerja bentuk-た + 末に ／ kata benda + の末に",
     contoh:[
       {jp:"長い議論の末に、結論が出た。", romaji:"Nagai giron no sue ni, ketsuron ga deta.", id:"Setelah diskusi panjang, akhirnya keluar kesimpulan."},
       {jp:"苦労の末に、夢を実現させた。", romaji:"Kurou no sue ni, yume o jitsugen saseta.", id:"Setelah melalui kesulitan, akhirnya mewujudkan mimpi."}
     ],
     kalimat:{positif:{jp:"数年にわたる研究の末に、新しい治療法が確立された。", romaji:"Suunen ni wataru kenkyuu no sue ni, atarashii chiryouhou ga kakuritsu sareta.", id:"Setelah penelitian bertahun-tahun, metode pengobatan baru akhirnya berhasil ditetapkan."},
              negatif:{jp:"度重なる交渉の末に、合意には至らなかった。", romaji:"Tabikasanaru koushou no sue ni, goui ni wa itaranakatta.", id:"Setelah negosiasi berulang kali, akhirnya kesepakatan tidak tercapai."},
              tanya:null}},
    {bentuk:"〜次第（すぐに）", arti:"begitu ~ langsung ~", penjelasan:"Menyatakan suatu tindakan dilakukan segera setelah hal pertama selesai/terjadi.",
     rumus:"Kata kerja bentuk-ます（buang ます）+ 次第",
     contoh:[
       {jp:"到着し次第、ご連絡いたします。", romaji:"Touchaku shidai, gorenraku itashimasu.", id:"Begitu tiba, saya akan segera menghubungi."},
       {jp:"準備ができ次第、出発しましょう。", romaji:"Junbi ga deki shidai, shuppatsu shimashou.", id:"Begitu persiapan selesai, mari kita berangkat."}
     ],
     kalimat:{positif:{jp:"会議が終わり次第、結果をご報告します。", romaji:"Kaigi ga owari shidai, kekka o gohoukoku shimasu.", id:"Begitu rapat selesai, saya akan segera melaporkan hasilnya."},
              negatif:null,
              tanya:{jp:"資料が届き次第、確認していただけますか。", romaji:"Shiryou ga todoki shidai, kakunin shite itadakemasu ka.", id:"Begitu dokumennya tiba, bisakah Anda segera memeriksanya?"}}},
    {bentuk:"〜次第だ", arti:"begitulah ceritanya / tergantung ~", penjelasan:"(1) Menjelaskan latar belakang/alasan suatu keadaan (begitulah ceritanya). (2) Setelah kata benda: menyatakan sesuatu tergantung pada hal tersebut.",
     rumus:"Kata benda + 次第だ ／ kalimat bentuk biasa + 次第です（penjelasan keadaan）\n〜次第だ / 〜次第ではない / 〜次第ですか",
     contoh:[
       {jp:"事情があって、遅れた次第です。", romaji:"Jijou ga atte, okureta shidai desu.", id:"Ada suatu keadaan, begitulah ceritanya saya jadi terlambat."},
       {jp:"合格できるかどうかは、本人の努力次第だ。", romaji:"Goukaku dekiru ka dou ka wa, honnin no doryoku shidai da.", id:"Bisa lulus atau tidak, tergantung usaha orangnya sendiri."}
     ],
     kalimat:{positif:{jp:"旅行の楽しさは、誰と行くか次第だ。", romaji:"Ryokou no tanoshisa wa, dare to iku ka shidai da.", id:"Menyenangkan tidaknya perjalanan tergantung dengan siapa kita pergi."},
              negatif:{jp:"成功は才能次第ではない。", romaji:"Seikou wa sainou shidai dewa nai.", id:"Kesuksesan bukan semata-mata tergantung bakat."},
              tanya:{jp:"結果は当日の天気次第ですか。", romaji:"Kekka wa toujitsu no tenki shidai desu ka.", id:"Apakah hasilnya tergantung cuaca pada hari itu?"}}},
    {bentuk:"〜折に", arti:"pada kesempatan ~", penjelasan:"Menyatakan suatu peristiwa terjadi bertepatan dengan kesempatan/momen tertentu (bahasa formal/sopan).",
     rumus:"Kata kerja bentuk-た + 折に ／ kata benda + の折に",
     contoh:[
       {jp:"日本に行った折に、先生を訪ねた。", romaji:"Nihon ni itta ori ni, sensei o tazuneta.", id:"Pada kesempatan pergi ke Jepang, saya mengunjungi guru."},
       {jp:"またお会いできる折には、ぜひご連絡ください。", romaji:"Mata oai dekiru ori ni wa, zehi gorenraku kudasai.", id:"Pada kesempatan kita bisa bertemu lagi, mohon hubungi saya."}
     ],
     kalimat:{positif:{jp:"京都へ出張した折に、学生時代の友人と再会した。", romaji:"Kyouto e shucchou shita ori ni, gakusei jidai no yuujin to saikai shita.", id:"Pada kesempatan dinas ke Kyoto, saya bertemu lagi dengan teman masa sekolah."},
              negatif:{jp:"大阪を訪れた折に、行きたかった店には寄れなかった。", romaji:"Oosaka o otozureta ori ni, ikitakatta mise ni wa yorenakatta.", id:"Pada kesempatan berkunjung ke Osaka, saya tidak sempat mampir ke toko yang ingin saya datangi."},
              tanya:{jp:"上京した折に、先生にお会いしましたか。", romaji:"Joukyou shita ori ni, sensei ni oai shimashita ka.", id:"Pada kesempatan pergi ke Tokyo, apakah Anda bertemu dengan guru?"}}}
  ]},

  {bab:4, judul:"Batasan & Pengecualian", pola:[
    {bentuk:"〜どころではない", arti:"bukan saatnya/keadaan untuk ~", penjelasan:"Menyatakan situasi tidak memungkinkan untuk melakukan sesuatu karena ada hal lain yang lebih mendesak.",
     rumus:"Kata benda／kata kerja bentuk kamus + どころではない\n〜どころではない / 〜どころではなかった（sudah bentuk negatif）",
     contoh:[
       {jp:"忙しくて、旅行どころではない。", romaji:"Isogashikute, ryokou dokoro dewa nai.", id:"Terlalu sibuk, bukan saatnya untuk liburan."},
       {jp:"台風で、外出どころではなかった。", romaji:"Taifuu de, gaishutsu dokoro dewa nakatta.", id:"Karena topan, bukan keadaan untuk keluar rumah."}
     ],
     kalimat:{positif:{jp:"試験前で、遊びどころではない。", romaji:"Shiken mae de, asobi dokoro dewa nai.", id:"Menjelang ujian, ini bukan saatnya bermain."},
              negatif:null,
              tanya:{jp:"仕事が忙しくて、休暇どころではないんですか。", romaji:"Shigoto ga isogashikute, kyuuka dokoro dewa nai n desu ka.", id:"Apakah pekerjaan sedang sibuk sampai bukan saatnya mengambil cuti?"}}},
    {bentuk:"〜抜きで／抜きにして", arti:"tanpa ~", penjelasan:"Menyatakan sesuatu dilakukan tanpa unsur tertentu yang biasanya ada.",
     rumus:"Kata benda + 抜きで／抜きにして",
     contoh:[
       {jp:"冗談抜きで、真剣に話しましょう。", romaji:"Joudan nuki de, shinken ni hanashimashou.", id:"Tanpa bercanda, mari bicara serius."},
       {jp:"前置き抜きにして、本題に入りましょう。", romaji:"Maeoki nuki ni shite, hondai ni hairimashou.", id:"Tanpa basa-basi, mari langsung ke pokok pembicaraan."}
     ],
     kalimat:{positif:{jp:"朝食抜きで家を出たので、昼前にはお腹がすいた。", romaji:"Choushoku nuki de ie o deta node, hirumae ni wa onaka ga suita.", id:"Karena berangkat tanpa sarapan, menjelang siang perut saya sudah lapar."},
              negatif:{jp:"冗談抜きで、笑えない状況だ。", romaji:"Joudan nuki de, waraenai joukyou da.", id:"Tanpa bercanda, ini situasi yang tidak bisa ditertawakan."},
              tanya:{jp:"冗談抜きで、本当に転職するんですか。", romaji:"Joudan nuki de, hontou ni tenshoku suru n desu ka.", id:"Tanpa bercanda, Anda benar-benar akan pindah kerja?"}}},
    {bentuk:"〜を問わず", arti:"tanpa memandang ~", penjelasan:"Menyatakan sesuatu berlaku tanpa mempedulikan perbedaan yang disebutkan (usia, jenis kelamin, dsb).",
     rumus:"Kata benda + を問わず",
     contoh:[
       {jp:"年齢を問わず、誰でも参加できる。", romaji:"Nenrei o towazu, dare demo sanka dekiru.", id:"Tanpa memandang usia, siapa saja bisa ikut serta."},
       {jp:"昼夜を問わず、働いている。", romaji:"Chuuya o towazu, hataraite iru.", id:"Bekerja tanpa memandang siang atau malam."}
     ],
     kalimat:{positif:{jp:"経験の有無を問わず、意欲のある人を募集しています。", romaji:"Keiken no umu o towazu, iyoku no aru hito o boshuu shite imasu.", id:"Tanpa memandang ada tidaknya pengalaman, kami mencari orang yang bersemangat."},
              negatif:null,
              tanya:{jp:"国籍を問わず、誰でも応募できますか。", romaji:"Kokuseki o towazu, dare demo oubo dekimasu ka.", id:"Tanpa memandang kewarganegaraan, apakah siapa saja bisa melamar?"}}},
    {bentuk:"〜はもとより", arti:"apalagi / tidak usah dikatakan lagi ~", penjelasan:"Menyatakan hal pertama sudah pasti, dan hal berikutnya juga berlaku (bahkan lebih).",
     rumus:"Kata benda + はもとより",
     contoh:[
       {jp:"英語はもとより、フランス語も話せる。", romaji:"Eigo wa motoyori, furansugo mo hanaseru.", id:"Bahasa Inggris sudah pasti, bahasa Prancis pun bisa."},
       {jp:"平日はもとより、休日も働いている。", romaji:"Heijitsu wa motoyori, kyuujitsu mo hataraite iru.", id:"Hari kerja sudah pasti, hari libur pun bekerja."}
     ],
     kalimat:{positif:{jp:"国内はもとより、海外でも高い評価を受けている。", romaji:"Kokunai wa motoyori, kaigai demo takai hyouka o ukete iru.", id:"Di dalam negeri sudah pasti, di luar negeri pun mendapat penilaian tinggi."},
              negatif:{jp:"彼女はピアノはもとより、バイオリンも弾けない。", romaji:"Kanojo wa piano wa motoyori, baiorin mo hikenai.", id:"Piano sudah pasti tidak bisa, biola pun ia tidak bisa memainkannya."},
              tanya:{jp:"この店は味はもとより、サービスも評判なんですか。", romaji:"Kono mise wa aji wa motoyori, saabisu mo hyouban nan desu ka.", id:"Apakah toko ini rasanya sudah pasti enak, pelayanannya pun terkenal bagus?"}}},
    {bentuk:"〜もかまわず", arti:"tidak peduli/mengabaikan ~", penjelasan:"Menyatakan melakukan sesuatu tanpa mempedulikan hal yang biasanya jadi pertimbangan.",
     rumus:"Kata benda + もかまわず ／ kata kerja bentuk kamus + のもかまわず",
     contoh:[
       {jp:"周りの目もかまわず、大声で泣いた。", romaji:"Mawari no me mo kamawazu, oogoe de naita.", id:"Tanpa peduli pandangan sekitar, dia menangis keras-keras."},
       {jp:"雨に濡れるのもかまわず、走り続けた。", romaji:"Ame ni nureru no mo kamawazu, hashiritsuzuketa.", id:"Tanpa peduli basah kehujanan, dia terus berlari."}
     ],
     kalimat:{positif:{jp:"彼は周囲の反対もかまわず、自分の道を進んだ。", romaji:"Kare wa shuui no hantai mo kamawazu, jibun no michi o susunda.", id:"Tanpa mempedulikan penentangan di sekitarnya, ia menempuh jalannya sendiri."},
              negatif:null,
              tanya:null}}
  ]},

  {bab:5, judul:"Perbandingan & Sudut Pandang", pola:[
    {bentuk:"〜からいうと／からいえば／からして", arti:"dari sudut pandang ~", penjelasan:"Menyatakan suatu penilaian didasarkan pada sudut pandang atau kriteria tertentu.",
     rumus:"Kata benda + からいうと／からいえば／からして",
     contoh:[
       {jp:"経験から言うと、この方法が一番いい。", romaji:"Keiken kara iu to, kono houhou ga ichiban ii.", id:"Dari sudut pandang pengalaman, cara ini yang paling baik."},
       {jp:"あの態度からして、彼は反省していない。", romaji:"Ano taido kara shite, kare wa hansei shite inai.", id:"Dari sikapnya saja, dia terlihat tidak menyesal."}
     ],
     kalimat:{positif:{jp:"価格からいうと、この製品が最も手頃だ。", romaji:"Kakaku kara iu to, kono seihin ga mottomo tegoro da.", id:"Dari segi harga, produk inilah yang paling terjangkau."},
              negatif:{jp:"味からいえば、前の店ほどおいしくない。", romaji:"Aji kara ieba, mae no mise hodo oishiku nai.", id:"Dari segi rasa, tidak seenak toko yang sebelumnya."},
              tanya:{jp:"経験からいうと、どちらの方法が確実ですか。", romaji:"Keiken kara iu to, dochira no houhou ga kakujitsu desu ka.", id:"Dari sudut pandang pengalaman, cara mana yang lebih pasti berhasil?"}}},
    {bentuk:"〜にしたら／にすれば", arti:"kalau dari sudut pandang ~ (orang lain)", penjelasan:"Menyatakan sesuatu dilihat dari perspektif orang/pihak lain yang disebutkan.",
     rumus:"Kata benda（orang／pihak）+ にしたら／にすれば",
     contoh:[
       {jp:"親にしたら、子供はいつまでも子供だ。", romaji:"Oya ni shitara, kodomo wa itsu made mo kodomo da.", id:"Kalau dari sudut pandang orang tua, anak selamanya tetap anak."},
       {jp:"初心者にすれば、これは難しい問題だ。", romaji:"Shoshinsha ni sureba, kore wa muzukashii mondai da.", id:"Kalau dari sudut pandang pemula, ini soal yang sulit."}
     ],
     kalimat:{positif:{jp:"患者にすれば、説明はもっと分かりやすいほうがいい。", romaji:"Kanja ni sureba, setsumei wa motto wakariyasui hou ga ii.", id:"Kalau dari sudut pandang pasien, penjelasannya lebih baik dibuat lebih mudah dipahami."},
              negatif:{jp:"初心者にしたら、この説明は分かりやすくない。", romaji:"Shoshinsha ni shitara, kono setsumei wa wakariyasuku nai.", id:"Kalau dari sudut pandang pemula, penjelasan ini tidak mudah dipahami."},
              tanya:{jp:"先生にすれば、どう見えるのでしょうか。", romaji:"Sensei ni sureba, dou mieru no deshou ka.", id:"Kalau dari sudut pandang guru, kira-kira bagaimana terlihatnya?"}}},
    {bentuk:"〜にしては", arti:"untuk ukuran ~ (tidak sesuai ekspektasi)", penjelasan:"Menyatakan sesuatu tidak sesuai dengan yang diharapkan berdasarkan kategori/kondisi yang disebutkan.",
     rumus:"Kata benda／kata kerja・kata sifat bentuk biasa + にしては",
     contoh:[
       {jp:"初心者にしては、上手に弾けている。", romaji:"Shoshinsha ni shite wa, jouzu ni hikete iru.", id:"Untuk ukuran pemula, dia bermain (musik) dengan bagus."},
       {jp:"3月にしては、今日は寒い。", romaji:"Sangatsu ni shite wa, kyou wa samui.", id:"Untuk ukuran bulan Maret, hari ini dingin."}
     ],
     kalimat:{positif:{jp:"この値段にしては、品質がかなり良い。", romaji:"Kono nedan ni shite wa, hinshitsu ga kanari yoi.", id:"Untuk ukuran harga segini, kualitasnya cukup bagus."},
              negatif:{jp:"初めての作品にしては、悪くない出来だ。", romaji:"Hajimete no sakuhin ni shite wa, waruku nai deki da.", id:"Untuk ukuran karya pertama, hasilnya tidak buruk."},
              tanya:{jp:"12月にしては、今日は暖かくないですか。", romaji:"Juunigatsu ni shite wa, kyou wa atatakaku nai desu ka.", id:"Untuk ukuran bulan Desember, bukankah hari ini terasa hangat?"}}},
    {bentuk:"〜にしても", arti:"sekalipun / bahkan kalau ~", penjelasan:"Mengakui suatu kondisi, tetapi menyatakan hal itu tidak mengubah kesimpulan/penilaian.",
     rumus:"Kata kerja・kata sifat bentuk biasa + にしても ／ kata benda + にしても",
     contoh:[
       {jp:"忙しいにしても、返事ぐらいできるはずだ。", romaji:"Isogashii ni shite mo, henji gurai dekiru hazu da.", id:"Sekalipun sibuk, seharusnya bisa membalas pesan sedikit saja."},
       {jp:"冗談にしても、笑えない話だ。", romaji:"Joudan ni shite mo, waraenai hanashi da.", id:"Bahkan kalau itu candaan, ceritanya tidak lucu."}
     ],
     kalimat:{positif:{jp:"高い物にしても、長く使えるなら価値がある。", romaji:"Takai mono ni shite mo, nagaku tsukaeru nara kachi ga aru.", id:"Sekalipun barangnya mahal, kalau bisa dipakai lama tetap ada nilainya."},
              negatif:{jp:"安いにしても、品質が悪ければ買わない。", romaji:"Yasui ni shite mo, hinshitsu ga warukereba kawanai.", id:"Sekalipun murah, kalau kualitasnya buruk saya tidak akan membelinya."},
              tanya:{jp:"忙しいにしても、少しは休めませんか。", romaji:"Isogashii ni shite mo, sukoshi wa yasumemasen ka.", id:"Sekalipun sibuk, tidak bisakah istirahat sebentar saja?"}}},
    {bentuk:"〜というより", arti:"lebih tepat dikatakan ~", penjelasan:"Menyatakan bahwa ungkapan kedua lebih tepat menggambarkan sesuatu dibanding ungkapan pertama.",
     rumus:"Kata benda／kata kerja・kata sifat bentuk biasa + というより",
     contoh:[
       {jp:"彼は天才というより、努力家だ。", romaji:"Kare wa tensai to iu yori, doryokuka da.", id:"Dia lebih tepat dikatakan pekerja keras daripada jenius."},
       {jp:"これは料理というより、芸術だ。", romaji:"Kore wa ryouri to iu yori, geijutsu da.", id:"Ini lebih tepat dikatakan seni daripada masakan."}
     ],
     kalimat:{positif:{jp:"彼は学者というより、実践家だ。", romaji:"Kare wa gakusha to iu yori, jissenka da.", id:"Ia lebih tepat dikatakan praktisi daripada akademisi."},
              negatif:null,
              tanya:null}}
  ]},

  {bab:6, judul:"Proses Berkelanjutan", pola:[
    {bentuk:"〜につれて", arti:"seiring dengan ~", penjelasan:"Menyatakan dua perubahan terjadi bersamaan secara alami/gradual.",
     rumus:"Kata kerja bentuk kamus + につれて",
     contoh:[
       {jp:"年を取るにつれて、体力が落ちる。", romaji:"Toshi o toru ni tsurete, tairyoku ga ochiru.", id:"Seiring bertambahnya usia, stamina menurun."},
       {jp:"時代が変わるにつれて、価値観も変わる。", romaji:"Jidai ga kawaru ni tsurete, kachikan mo kawaru.", id:"Seiring berubahnya zaman, pandangan nilai juga berubah."}
     ],
     kalimat:{positif:{jp:"物価が上がるにつれて、家計の負担も増していく。", romaji:"Bukka ga agaru ni tsurete, kakei no futan mo mashite iku.", id:"Seiring naiknya harga-harga, beban keuangan rumah tangga pun makin bertambah."},
              negatif:{jp:"年齢を重ねるにつれて、無理がきかなくなってきた。", romaji:"Nenrei o kasaneru ni tsurete, muri ga kikanaku natte kita.", id:"Seiring bertambahnya usia, badan makin tidak bisa dipaksakan."},
              tanya:null}},
    {bentuk:"〜に伴って", arti:"seiring/bersamaan dengan ~", penjelasan:"Mirip につれて, tapi bisa dipakai untuk perubahan yang lebih formal/besar, termasuk peristiwa satu kali.",
     rumus:"Kata benda + に伴って／に伴い ／ kata kerja bentuk kamus + に伴って",
     contoh:[
       {jp:"人口の増加に伴って、住宅問題が深刻化した。", romaji:"Jinkou no zouka ni tomonatte, juutaku mondai ga shinkokuka shita.", id:"Seiring pertambahan populasi, masalah perumahan makin serius."},
       {jp:"技術の進歩に伴い、生活が便利になった。", romaji:"Gijutsu no shinpo ni tomonai, seikatsu ga benri ni natta.", id:"Seiring kemajuan teknologi, kehidupan menjadi lebih praktis."}
     ],
     kalimat:{positif:{jp:"都市化に伴って、交通渋滞が深刻になっている。", romaji:"Toshika ni tomonatte, koutsuu juutai ga shinkoku ni natte iru.", id:"Seiring urbanisasi, kemacetan lalu lintas makin parah."},
              negatif:{jp:"人口の減少に伴って、学校を維持できなくなった。", romaji:"Jinkou no genshou ni tomonatte, gakkou o iji dekinaku natta.", id:"Seiring menurunnya jumlah penduduk, sekolah tidak lagi dapat dipertahankan."},
              tanya:null}},
    {bentuk:"〜とともに", arti:"bersamaan dengan ~", penjelasan:"Menyatakan dua hal terjadi bersamaan, atau satu hal terjadi seiring hal lain (waktu/perubahan).",
     rumus:"Kata benda + とともに ／ kata kerja bentuk kamus + とともに",
     contoh:[
       {jp:"卒業とともに、故郷を離れた。", romaji:"Sotsugyou to tomo ni, kokyou o hanareta.", id:"Bersamaan dengan kelulusan, saya meninggalkan kampung halaman."},
       {jp:"経済発展とともに、環境問題も深刻になった。", romaji:"Keizai hatten to tomo ni, kankyou mondai mo shinkoku ni natta.", id:"Bersamaan dengan perkembangan ekonomi, masalah lingkungan juga makin serius."}
     ],
     kalimat:{positif:{jp:"新制度の導入とともに、申請手続きが簡素化された。", romaji:"Shin seido no dounyuu to tomo ni, shinsei tetsuzuki ga kansoka sareta.", id:"Bersamaan dengan diterapkannya sistem baru, prosedur pengajuan disederhanakan."},
              negatif:{jp:"卒業とともに帰国するつもりはない。", romaji:"Sotsugyou to tomo ni kikoku suru tsumori wa nai.", id:"Saya tidak berniat pulang ke tanah air bersamaan dengan kelulusan."},
              tanya:{jp:"入社とともに、研修が始まるんですか。", romaji:"Nyuusha to tomo ni, kenshuu ga hajimaru n desu ka.", id:"Apakah pelatihan dimulai bersamaan dengan masuk perusahaan?"}}},
    {bentuk:"〜に加えて", arti:"selain itu, ditambah ~", penjelasan:"Menyatakan penambahan satu hal lagi pada hal yang sudah disebutkan.",
     rumus:"Kata benda + に加えて",
     contoh:[
       {jp:"雨に加えて、風も強くなってきた。", romaji:"Ame ni kuwaete, kaze mo tsuyoku natte kita.", id:"Selain hujan, anginnya pun mulai kencang."},
       {jp:"経験に加えて、資格も持っている。", romaji:"Keiken ni kuwaete, shikaku mo motte iru.", id:"Selain pengalaman, dia juga memiliki sertifikasi."}
     ],
     kalimat:{positif:{jp:"強風に加えて、大雨の恐れもある。", romaji:"Kyoufuu ni kuwaete, ooame no osore mo aru.", id:"Selain angin kencang, ada juga kekhawatiran hujan lebat."},
              negatif:{jp:"仕事の忙しさに加えて、体調も優れない。", romaji:"Shigoto no isogashisa ni kuwaete, taichou mo sugurenai.", id:"Selain kesibukan pekerjaan, kondisi badan pun sedang tidak baik."},
              tanya:{jp:"経験に加えて、資格も必要なのですか。", romaji:"Keiken ni kuwaete, shikaku mo hitsuyou na no desu ka.", id:"Selain pengalaman, apakah sertifikasi juga diperlukan?"}}},
    {bentuk:"〜にわたって", arti:"meliputi/sepanjang ~ (rentang)", penjelasan:"Menyatakan sesuatu berlangsung atau meliputi rentang waktu/wilayah yang luas.",
     rumus:"Kata benda（rentang waktu／wilayah）+ にわたって／にわたる + kata benda",
     contoh:[
       {jp:"3日間にわたって会議が行われた。", romaji:"Mikkakan ni watatte kaigi ga okonawareta.", id:"Rapat diadakan selama rentang 3 hari."},
       {jp:"全国にわたって調査を行った。", romaji:"Zenkoku ni watatte chousa o okonatta.", id:"Melakukan survei yang meliputi seluruh negeri."}
     ],
     kalimat:{positif:{jp:"この祭りは一週間にわたって開催される。", romaji:"Kono matsuri wa isshuukan ni watatte kaisai sareru.", id:"Festival ini diselenggarakan selama rentang satu minggu."},
              negatif:null,
              tanya:{jp:"調査は全国にわたって行われるのですか。", romaji:"Chousa wa zenkoku ni watatte okonawareru no desu ka.", id:"Apakah surveinya dilakukan meliputi seluruh negeri?"}}}
  ]},

  {bab:7, judul:"Dasar & Acuan", pola:[
    {bentuk:"〜に基づいて", arti:"berdasarkan ~", penjelasan:"Menyatakan sesuatu dilakukan dengan mengacu pada dasar/aturan tertentu.",
     rumus:"Kata benda + に基づいて／に基づく + kata benda\n〜に基づいています / 〜に基づいていません / 〜に基づいていますか",
     contoh:[
       {jp:"事実に基づいて報告する。", romaji:"Jijitsu ni motozuite houkoku suru.", id:"Melaporkan berdasarkan fakta."},
       {jp:"法律に基づいて処理された。", romaji:"Houritsu ni motozuite shori sareta.", id:"Diproses berdasarkan hukum."}
     ],
     kalimat:{positif:{jp:"調査結果に基づいて、対策を検討します。", romaji:"Chousa kekka ni motozuite, taisaku o kentou shimasu.", id:"Berdasarkan hasil survei, kami akan mempertimbangkan langkah penanggulangannya."},
              negatif:{jp:"その主張は事実に基づいていない。", romaji:"Sono shuchou wa jijitsu ni motozuite inai.", id:"Klaim itu tidak berdasarkan fakta."},
              tanya:{jp:"この判断は何に基づいて行われたのですか。", romaji:"Kono handan wa nani ni motozuite okonawareta no desu ka.", id:"Keputusan ini diambil berdasarkan apa?"}}},
    {bentuk:"〜に沿って", arti:"sesuai dengan ~ (garis/arah)", penjelasan:"Menyatakan sesuatu dilakukan mengikuti garis, arah, atau rencana yang sudah ditentukan.",
     rumus:"Kata benda + に沿って／に沿った + kata benda",
     contoh:[
       {jp:"計画に沿って進める。", romaji:"Keikaku ni sotte susumeru.", id:"Melanjutkan sesuai dengan rencana."},
       {jp:"マニュアルに沿って作業する。", romaji:"Manyuaru ni sotte sagyou suru.", id:"Bekerja sesuai dengan manual."}
     ],
     kalimat:{positif:{jp:"川に沿って桜並木が続いている。", romaji:"Kawa ni sotte sakura namiki ga tsuzuite iru.", id:"Di sepanjang sungai membentang deretan pohon sakura."},
              negatif:{jp:"作業は手順に沿って進んでいない。", romaji:"Sagyou wa tejun ni sotte susunde inai.", id:"Pekerjaannya tidak berjalan sesuai prosedur."},
              tanya:{jp:"計画に沿って進めていますか。", romaji:"Keikaku ni sotte susumete imasu ka.", id:"Apakah Anda menjalankannya sesuai rencana?"}}},
    {bentuk:"〜をもとに", arti:"berdasarkan (sebagai dasar) ~", penjelasan:"Menyatakan sesuatu dibuat/disusun dengan menjadikan hal tertentu sebagai dasar/bahan.",
     rumus:"Kata benda + をもとに（して）",
     contoh:[
       {jp:"実話をもとに作られた映画だ。", romaji:"Jitsuwa o moto ni tsukurareta eiga da.", id:"Film yang dibuat berdasarkan kisah nyata."},
       {jp:"アンケート結果をもとに改善する。", romaji:"Ankeeto kekka o moto ni kaizen suru.", id:"Melakukan perbaikan berdasarkan hasil survei."}
     ],
     kalimat:{positif:{jp:"歴史上の事件をもとに、小説が書かれた。", romaji:"Rekishi-jou no jiken o moto ni, shousetsu ga kakareta.", id:"Novel itu ditulis berdasarkan peristiwa sejarah."},
              negatif:{jp:"この物語は実話をもとにしていない。", romaji:"Kono monogatari wa jitsuwa o moto ni shite inai.", id:"Cerita ini tidak berdasarkan kisah nyata."},
              tanya:{jp:"その歌は民謡をもとに作られたのですか。", romaji:"Sono uta wa minyou o moto ni tsukurareta no desu ka.", id:"Apakah lagu itu dibuat berdasarkan lagu rakyat?"}}},
    {bentuk:"〜に応じて", arti:"sesuai dengan ~ (menyesuaikan)", penjelasan:"Menyatakan sesuatu disesuaikan mengikuti perubahan kondisi/kebutuhan tertentu.",
     rumus:"Kata benda + に応じて／に応じた + kata benda",
     contoh:[
       {jp:"収入に応じて税金が変わる。", romaji:"Shuunyuu ni oujite zeikin ga kawaru.", id:"Pajak berubah sesuai dengan pendapatan."},
       {jp:"状況に応じて対応する。", romaji:"Joukyou ni oujite taiou suru.", id:"Menanggapi sesuai dengan situasi."}
     ],
     kalimat:{positif:{jp:"お客様の希望に応じて、内容を変更できます。", romaji:"Okyakusama no kibou ni oujite, naiyou o henkou dekimasu.", id:"Sesuai keinginan pelanggan, isinya dapat diubah."},
              negatif:{jp:"状況に応じて、予定どおりには対応できない場合がある。", romaji:"Joukyou ni oujite, yotei doori ni wa taiou dekinai baai ga aru.", id:"Tergantung situasinya, ada kalanya kami tidak bisa menanggapi sesuai jadwal."},
              tanya:{jp:"年齢に応じて、料金が変わるのですか。", romaji:"Nenrei ni oujite, ryoukin ga kawaru no desu ka.", id:"Apakah tarifnya berubah sesuai usia?"}}},
    {bentuk:"〜にこたえて", arti:"menjawab/merespon ~ (permintaan/harapan)", penjelasan:"Menyatakan suatu tindakan dilakukan sebagai respon terhadap permintaan, harapan, atau dukungan.",
     rumus:"Kata benda（permintaan／harapan）+ にこたえて",
     contoh:[
       {jp:"ファンの声援にこたえて、アンコールをした。", romaji:"Fan no seien ni kotaete, ankooru o shita.", id:"Merespon dukungan penggemar, mereka melakukan encore."},
       {jp:"顧客の要望にこたえて、新機能を追加した。", romaji:"Kokyaku no youbou ni kotaete, shin kinou o tsuika shita.", id:"Menjawab permintaan pelanggan, menambahkan fitur baru."}
     ],
     kalimat:{positif:{jp:"住民の要望にこたえて、公園が整備された。", romaji:"Juumin no youbou ni kotaete, kouen ga seibi sareta.", id:"Menjawab permintaan warga, taman itu dibangun dan ditata."},
              negatif:null,
              tanya:{jp:"顧客の声にこたえて、新商品が発売されたのですか。", romaji:"Kokyaku no koe ni kotaete, shin shouhin ga hatsubai sareta no desu ka.", id:"Apakah produk baru itu diluncurkan untuk menjawab suara pelanggan?"}}}
  ]},

  {bab:8, judul:"Titik Awal & Pemicu", pola:[
    {bentuk:"〜をきっかけに", arti:"dengan diawali oleh ~", penjelasan:"Menyatakan suatu peristiwa menjadi awal mula/pemicu terjadinya perubahan atau tindakan baru.",
     rumus:"Kata benda + をきっかけに（して）",
     contoh:[
       {jp:"友人の紹介をきっかけに、この仕事を始めた。", romaji:"Yuujin no shoukai o kikkake ni, kono shigoto o hajimeta.", id:"Diawali oleh perkenalan dari teman, saya memulai pekerjaan ini."},
       {jp:"病気をきっかけに、健康について考えるようになった。", romaji:"Byouki o kikkake ni, kenkou ni tsuite kangaeru you ni natta.", id:"Diawali oleh sakit, saya jadi mulai memikirkan kesehatan."}
     ],
     kalimat:{positif:{jp:"留学をきっかけに、国際問題に関心を持つようになった。", romaji:"Ryuugaku o kikkake ni, kokusai mondai ni kanshin o motsu you ni natta.", id:"Diawali oleh pengalaman belajar di luar negeri, saya jadi tertarik pada isu-isu internasional."},
              negatif:null,
              tanya:{jp:"何をきっかけに、この仕事を始めたのですか。", romaji:"Nani o kikkake ni, kono shigoto o hajimeta no desu ka.", id:"Diawali oleh apa Anda memulai pekerjaan ini?"}}},
    {bentuk:"〜を契機に", arti:"dengan menjadikan momentum ~", penjelasan:"Mirip をきっかけに tetapi lebih formal, menyatakan sesuatu dijadikan momentum untuk perubahan besar.",
     rumus:"Kata benda + を契機に（して）（formal）",
     contoh:[
       {jp:"オリンピックを契機に、インフラが整備された。", romaji:"Orinpikku o keiki ni, infura ga seibi sareta.", id:"Dengan momentum Olimpiade, infrastruktur dibangun."},
       {jp:"この事件を契機に、法律が改正された。", romaji:"Kono jiken o keiki ni, houritsu ga kaisei sareta.", id:"Dengan momentum kasus ini, undang-undang direvisi."}
     ],
     kalimat:{positif:{jp:"会社の合併を契機に、組織が大きく再編された。", romaji:"Kaisha no gappei o keiki ni, soshiki ga ookiku saihen sareta.", id:"Dengan momentum penggabungan perusahaan, organisasinya dirombak besar-besaran."},
              negatif:null,
              tanya:{jp:"この事件を契機に、制度が見直されたのですか。", romaji:"Kono jiken o keiki ni, seido ga minaosareta no desu ka.", id:"Apakah dengan momentum kasus ini sistemnya ditinjau ulang?"}}},
    {bentuk:"〜を機に", arti:"dengan kesempatan itu ~", penjelasan:"Menyatakan suatu peristiwa dijadikan kesempatan untuk memulai sesuatu yang baru.",
     rumus:"Kata benda + を機に",
     contoh:[
       {jp:"結婚を機に、新しい生活を始めた。", romaji:"Kekkon o ki ni, atarashii seikatsu o hajimeta.", id:"Dengan kesempatan pernikahan, memulai kehidupan baru."},
       {jp:"退職を機に、田舎に引っ越した。", romaji:"Taishoku o ki ni, inaka ni hikkoshita.", id:"Dengan kesempatan pensiun, pindah ke desa."}
     ],
     kalimat:{positif:{jp:"転勤を機に、家族で新しい土地へ移った。", romaji:"Tenkin o ki ni, kazoku de atarashii tochi e utsutta.", id:"Dengan kesempatan mutasi kerja, kami sekeluarga pindah ke tempat baru."},
              negatif:null,
              tanya:{jp:"結婚を機に、仕事を辞めたのですか。", romaji:"Kekkon o ki ni, shigoto o yameta no desu ka.", id:"Apakah Anda berhenti kerja dengan kesempatan pernikahan itu?"}}},
    {bentuk:"〜反面", arti:"di sisi lain ~ (kontras dua sifat)", penjelasan:"Menyatakan dua sisi yang berlawanan dari satu hal/orang yang sama.",
     rumus:"Kata kerja・kata sifat-い bentuk biasa + 反面 ／ kata sifat-な・kata benda + な反面／である反面",
     contoh:[
       {jp:"この仕事は給料がいい反面、責任も重い。", romaji:"Kono shigoto wa kyuuryou ga ii hanmen, sekinin mo omoi.", id:"Pekerjaan ini gajinya bagus, di sisi lain tanggung jawabnya juga berat."},
       {jp:"便利な反面、危険性もある。", romaji:"Benri na hanmen, kikensei mo aru.", id:"Praktis di satu sisi, tapi di sisi lain juga ada risikonya."}
     ],
     kalimat:{positif:{jp:"この薬は効果が高い反面、副作用にも注意が必要だ。", romaji:"Kono kusuri wa kouka ga takai hanmen, fukusayou ni mo chuui ga hitsuyou da.", id:"Obat ini khasiatnya tinggi, di sisi lain efek sampingnya juga perlu diwaspadai."},
              negatif:{jp:"都会は便利な反面、自然は多くない。", romaji:"Tokai wa benri na hanmen, shizen wa ooku nai.", id:"Kota memang praktis, di sisi lain alamnya tidak banyak."},
              tanya:{jp:"便利な反面、危険な面もあるのですか。", romaji:"Benri na hanmen, kiken na men mo aru no desu ka.", id:"Praktis di satu sisi, apakah di sisi lain ada juga sisi berbahayanya?"}}},
    {bentuk:"〜というのは", arti:"yang dimaksud dengan ~ adalah", penjelasan:"Digunakan untuk memberikan definisi atau penjelasan lebih lanjut tentang suatu istilah/konsep.",
     rumus:"Kata benda + というのは",
     contoh:[
       {jp:"幸せというのは、人それぞれ違うものだ。", romaji:"Shiawase to iu no wa, hito sorezore chigau mono da.", id:"Yang namanya kebahagiaan, berbeda-beda untuk setiap orang."},
       {jp:"リーダーというのは、責任を持つ人のことだ。", romaji:"Riidaa to iu no wa, sekinin o motsu hito no koto da.", id:"Yang dimaksud pemimpin adalah orang yang memikul tanggung jawab."}
     ],
     kalimat:{positif:{jp:"成功というのは、努力の積み重ねの結果である。", romaji:"Seikou to iu no wa, doryoku no tsumikasane no kekka de aru.", id:"Yang namanya kesuksesan adalah hasil dari usaha yang terus ditumpuk."},
              negatif:{jp:"幸せというのは、お金だけで決まるものではない。", romaji:"Shiawase to iu no wa, okane dake de kimaru mono dewa nai.", id:"Yang namanya kebahagiaan bukanlah sesuatu yang ditentukan oleh uang saja."},
              tanya:{jp:"「持続可能性」というのは、どういう意味ですか。", romaji:"'Jizoku kanousei' to iu no wa, dou iu imi desu ka.", id:"Yang dimaksud dengan 'keberlanjutan' itu artinya apa?"}}}
  ]},

  {bab:9, judul:"Penekanan Emosi & Ketidakmampuan", pola:[
    {bentuk:"〜ないではいられない", arti:"tidak bisa tidak melakukan ~", penjelasan:"Menyatakan dorongan emosi yang begitu kuat sehingga tidak mungkin menahan diri dari melakukan sesuatu.",
     rumus:"Kata kerja bentuk-ない + ではいられない\n〜ないではいられません（sudah bermakna 'tidak bisa tidak'）",
     contoh:[
       {jp:"感動して、泣かないではいられなかった。", romaji:"Kandou shite, nakanai de wa irarenakatta.", id:"Terharu sampai tidak bisa menahan tangis."},
       {jp:"あの映画を見ると、笑わないではいられない。", romaji:"Ano eiga o miru to, warawanai de wa irarenai.", id:"Kalau menonton film itu, tidak bisa tidak tertawa."}
     ],
     kalimat:{positif:{jp:"彼女の演奏を聞くと、感動しないではいられない。", romaji:"Kanojo no ensou o kiku to, kandou shinai de wa irarenai.", id:"Kalau mendengar permainannya, tidak bisa tidak terharu."},
              negatif:null,
              tanya:null}},
    {bentuk:"〜てしかたがない／てしょうがない", arti:"sangat (tak tertahankan)", penjelasan:"Menyatakan perasaan atau kondisi fisik yang sangat kuat, sampai tidak tertahankan.",
     rumus:"Kata kerja bentuk-て／kata sifat-くて・で + しかたがない／しょうがない",
     contoh:[
       {jp:"彼のことが気になってしかたがない。", romaji:"Kare no koto ga ki ni natte shikata ga nai.", id:"Sangat memikirkan dia, tidak tertahankan."},
       {jp:"のどが渇いてしょうがない。", romaji:"Nodo ga kawaite shou ga nai.", id:"Tenggorokan sangat haus, tak tertahankan."}
     ],
     kalimat:{positif:{jp:"眠くてしかたがない。", romaji:"Nemukute shikata ga nai.", id:"Ngantuk sekali, tidak tertahankan."},
              negatif:null,
              tanya:{jp:"そんなに気になってしかたがないのですか。", romaji:"Sonna ni ki ni natte shikata ga nai no desu ka.", id:"Apakah Anda sampai sebegitu kepikirannya, tidak tertahankan?"}}},
    {bentuk:"〜てたまらない", arti:"tak tertahankan ~", penjelasan:"Mirip てしかたがない, menyatakan perasaan/keinginan yang sangat kuat hingga sulit ditahan.",
     rumus:"Kata kerja bentuk-て／kata sifat-くて・で + たまらない",
     contoh:[
       {jp:"うれしくてたまらない。", romaji:"Ureshikute tamaranai.", id:"Senangnya tak tertahankan."},
       {jp:"故郷が恋しくてたまらない。", romaji:"Kokyou ga koishikute tamaranai.", id:"Sangat rindu kampung halaman, tak tertahankan."}
     ],
     kalimat:{positif:{jp:"久しぶりに故郷の料理が食べたくてたまらない。", romaji:"Hisashiburi ni kokyou no ryouri ga tabetakute tamaranai.", id:"Setelah sekian lama, ingin sekali makan masakan kampung halaman, tak tertahankan."},
              negatif:null,
              tanya:{jp:"そんなに会いたくてたまらないのですか。", romaji:"Sonna ni aitakute tamaranai no desu ka.", id:"Apakah Anda sampai sebegitu ingin bertemu, tak tertahankan?"}}},
    {bentuk:"〜かねる", arti:"sulit untuk ~ (menolak halus)", penjelasan:"Bentuk sopan untuk menyatakan kesulitan/ketidakmampuan melakukan sesuatu, sering dipakai untuk menolak secara halus.",
     rumus:"Kata kerja bentuk-ます（buang ます）+ かねる\n〜かねます（penolakan halus, sudah bermakna sulit／tidak bisa）",
     contoh:[
       {jp:"その質問にはお答えしかねます。", romaji:"Sono shitsumon ni wa okotae shikanemasu.", id:"Untuk pertanyaan itu, saya sulit menjawabnya (menolak halus)."},
       {jp:"急な変更には対応しかねる。", romaji:"Kyuu na henkou ni wa taiou shikaneru.", id:"Sulit untuk menanggapi perubahan mendadak."}
     ],
     kalimat:{positif:{jp:"個人情報に関わるため、その点はお答えしかねます。", romaji:"Kojin jouhou ni kakawaru tame, sono ten wa okotae shikanemasu.", id:"Karena menyangkut informasi pribadi, untuk hal itu saya sulit menjawabnya."},
              negatif:null,
              tanya:null}},
    {bentuk:"〜かねない", arti:"bisa jadi/mungkin saja ~ (hal buruk)", penjelasan:"Menyatakan kemungkinan terjadinya hal negatif/buruk, berdasarkan sifat atau kondisi yang ada.",
     rumus:"Kata kerja bentuk-ます（buang ます）+ かねない",
     contoh:[
       {jp:"そんな運転は事故を起こしかねない。", romaji:"Sonna unten wa jiko o okoshikanenai.", id:"Mengemudi seperti itu bisa saja menyebabkan kecelakaan."},
       {jp:"無理をすると、体を壊しかねない。", romaji:"Muri o suru to, karada o kowashikanenai.", id:"Kalau memaksakan diri, bisa saja merusak kesehatan."}
     ],
     kalimat:{positif:{jp:"放置すれば、問題がさらに拡大しかねない。", romaji:"Houchi sureba, mondai ga sara ni kakudai shikanenai.", id:"Kalau dibiarkan, masalahnya bisa saja makin meluas."},
              negatif:null,
              tanya:null}}
  ]},

  {bab:10, judul:"Kepastian & Ketidakmungkinan", pola:[
    {bentuk:"〜にほかならない", arti:"tidak lain adalah ~", penjelasan:"Menegaskan bahwa suatu hal adalah persis seperti yang disebutkan, tidak ada penjelasan lain.",
     rumus:"Kata benda + にほかならない",
     contoh:[
       {jp:"この成功は努力の結果にほかならない。", romaji:"Kono seikou wa doryoku no kekka ni hoka naranai.", id:"Kesuksesan ini tidak lain adalah hasil dari usaha."},
       {jp:"彼の行動は愛情表現にほかならない。", romaji:"Kare no koudou wa aijou hyougen ni hoka naranai.", id:"Tindakannya tidak lain adalah bentuk ungkapan kasih sayang."}
     ],
     kalimat:{positif:{jp:"この事故は、安全確認の怠りにほかならない。", romaji:"Kono jiko wa, anzen kakunin no okotari ni hoka naranai.", id:"Kecelakaan ini tidak lain adalah akibat kelalaian dalam pemeriksaan keselamatan."},
              negatif:null,
              tanya:null}},
    {bentuk:"〜にすぎない", arti:"tidak lebih dari ~", penjelasan:"Menyatakan bahwa sesuatu hanya sebatas itu saja, tidak lebih besar/penting dari yang disebutkan.",
     rumus:"Kata benda／kata kerja bentuk biasa + にすぎない",
     contoh:[
       {jp:"これはほんの一例にすぎない。", romaji:"Kore wa hon no ichirei ni suginai.", id:"Ini tidak lebih dari sekadar satu contoh."},
       {jp:"彼はまだ学生にすぎない。", romaji:"Kare wa mada gakusei ni suginai.", id:"Dia tidak lebih dari seorang murid biasa."}
     ],
     kalimat:{positif:{jp:"これは全体のほんの一部にすぎない。", romaji:"Kore wa zentai no hon no ichibu ni suginai.", id:"Ini tidak lebih dari sebagian kecil dari keseluruhan."},
              negatif:null,
              tanya:{jp:"それは一時的な現象にすぎないのですか。", romaji:"Sore wa ichijiteki na genshou ni suginai no desu ka.", id:"Apakah itu tidak lebih dari fenomena sementara saja?"}}},
    {bentuk:"〜っこない", arti:"mustahil/tidak mungkin ~", penjelasan:"Bentuk percakapan santai untuk menyatakan keyakinan kuat bahwa sesuatu tidak mungkin terjadi.",
     rumus:"Kata kerja bentuk-ます（buang ます）+ っこない（percakapan santai, sudah bentuk negatif kuat）",
     contoh:[
       {jp:"こんな難しい問題、できっこない。", romaji:"Konna muzukashii mondai, dekikkonai.", id:"Soal sesulit ini, mustahil bisa dikerjakan."},
       {jp:"彼が遅刻するなんて、あり得っこない。", romaji:"Kare ga chikoku suru nante, arieokkonai.", id:"Dia sampai terlambat, itu mustahil terjadi."}
     ],
     kalimat:{positif:{jp:"一週間でこの本を全部覚えるなんて、できっこない。", romaji:"Isshuukan de kono hon o zenbu oboeru nante, dekikkonai.", id:"Menghafal seluruh buku ini dalam seminggu, mustahil bisa."},
              negatif:null,
              tanya:null}},
    {bentuk:"〜まい", arti:"tidak akan ~ (negasi niat/dugaan formal)", penjelasan:"Bentuk formal untuk menyatakan niat kuat tidak melakukan sesuatu, atau dugaan bahwa sesuatu tidak akan terjadi.",
     rumus:"Kata kerja bentuk kamus + まい（する→するまい／しまい; 来る→来るまい／来まい）",
     contoh:[
       {jp:"二度と同じ失敗はするまい。", romaji:"Nido to onaji shippai wa surumai.", id:"Saya tidak akan mengulangi kesalahan yang sama."},
       {jp:"彼は約束を忘れまい。", romaji:"Kare wa yakusoku o wasuremai.", id:"Dia sepertinya tidak akan melupakan janjinya."}
     ],
     kalimat:{positif:{jp:"同じ過ちを繰り返すまいと、心に誓った。", romaji:"Onaji ayamachi o kurikaesu mai to, kokoro ni chikatta.", id:"Ia bersumpah dalam hati tidak akan mengulangi kesalahan yang sama."},
              negatif:null,
              tanya:null}},
    {bentuk:"〜ようがない", arti:"tidak ada cara untuk ~", penjelasan:"Menyatakan bahwa tidak ada cara/metode yang bisa dilakukan untuk sesuatu, karena kondisi tertentu.",
     rumus:"Kata kerja bentuk-よう（bentuk kehendak）+ がない",
     contoh:[
       {jp:"連絡先がわからないので、確認しようがない。", romaji:"Renrakusaki ga wakaranai node, kakunin shiyou ga nai.", id:"Karena tidak tahu kontaknya, tidak ada cara untuk memastikan."},
       {jp:"壊れすぎて、直しようがない。", romaji:"Kowaresugite, naoshiyou ga nai.", id:"Terlalu rusak, tidak ada cara untuk memperbaikinya."}
     ],
     kalimat:{positif:{jp:"資料が失われてしまい、経緯を確認しようがない。", romaji:"Shiryou ga ushinawarete shimai, keii o kakunin shiyou ga nai.", id:"Dokumennya sudah hilang, tidak ada cara untuk memastikan kronologinya."},
              negatif:null,
              tanya:{jp:"もう直しようがないのですか。", romaji:"Mou naoshiyou ga nai no desu ka.", id:"Apakah sudah tidak ada cara untuk memperbaikinya?"}}}
  ]}
];
