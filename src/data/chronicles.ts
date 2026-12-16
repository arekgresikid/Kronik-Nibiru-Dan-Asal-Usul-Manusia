import type {ChapterData, IndexedChapter} from '../types/reader';

const RAW_CHAPTERS: readonly ChapterData[] = [
  {
    id: 1,
    era: 'Era I: Krisis Nibiru & Pemberontakan',
    title: 'Langit Runtuh di Atas Nibiru',
    paragraphs: [
      'Ribuan milenium silam, jauh sebelum kalender manusia mulai menghitung musim, sebuah planet raksasa bernama Nibiru perlahan sekarat di tepian orbitnya yang lonjong. Atmosfernya yang dahulu berkilau keperakan kini menipis dan robek oleh badai radiasi matahari. Medan magnet di inti planet itu melemah, membiarkan angin kosmik mengikis lapisan ozon hingga langit siang hari di atas menara-menara obsidian Nibiru berubah menjadi merah menyala yang menyakitkan mata. Badai debu silikat menyapu kota-kota tua, memaksa jutaan penduduknya bersembunyi di bawah kubah-kubah pelindung yang kian retak.',
      'Di dalam ruang dewan tertinggi yang diterangi cahaya kristal redup, Raja Anu, penguasa tertinggi Nibiru, berdiri menatap peta proyeksi planetnya yang berdenyut merah. Para tetua ilmuwan telah menyampaikan satu-satunya vonis yang tersisa: hanya partikel emas murni yang diionisasi dan disebarkan ke stratosfer atas yang mampu memantulkan radiasi mematikan serta menstabilkan kembali jaringan medan pelindung Nibiru. Di dunia itu, emas bukanlah perhiasan atau simbol kekayaan; ia adalah darah penyelamat peradaban.',
      'Karena waktu terus menyusut menuju titik gerhana besar—saat Nibiru akan melintas terlalu dekat dengan sabuk radiasi bintangnya—Raja Anu memanggil tiga sosok terbaik kekaisaran. Pertama adalah Enki, seorang ahli genetika dan arsitek teknologi konstruksi yang dikenal lembut tutur katanya namun menyimpan rasa ingin tahu yang tak pernah padam. Kedua adalah Enlil, pemimpin dewan ekspedisi dan administrator hukum kekaisaran yang tegas, dingin, dan menjunjung ketertiban mutlak. Ketiga adalah Ninurta, komandan militer berwajah penuh bekas luka yang hanya mengenal dua hukum di alam semesta: perintah dan kepatuhan.',
      'Kepada mereka bertiga, diserahkan ribuan pasukan pekerja dari barisan kaum Igigi beserta armada kapal penjelajah jarak jauh, dengan satu tujuan pasti: Bumi. Planet biru muda yang kaya air, berat gravitasinya, dan menyimpan urat-urat emas melimpah di bawah kerak bebatuannya. Sebelum pintu palka kapal utama ditutup, suara Raja Anu menggema dingin melalui pemancar ruang hampa.',
      '“Jika emas tidak kembali sebelum gerhana besar tiba, Nibiru tidak akan bertahan. Kalian akan dicatat sebagai pengkhianat peradaban. Dan di kekaisaran ini, kegagalan tidak mengenal kata ampun.”',
    ],
  },
  {
    id: 2,
    era: 'Era I: Krisis Nibiru & Pemberontakan',
    title: 'Lembah Debu dan Pemberontakan Igigi',
    paragraphs: [
      'Perjalanan melintasi ruang antarbintang berakhir ketika armada Anunnaki menembus awan tebal Bumi dan mendarat di lembah-lembah berbatu yang kelak dikenal manusia sebagai wilayah Mesopotamia dan dataran tinggi Afrika. Di sana, Enki segera mendirikan instalasi pemurnian raksasa, menara pemancar kuantum, serta jaringan terowongan yang menghunjam berkilo-kilometer ke perut Bumi. Mesin-mesin penggali berbahan plasma meraung siang dan malam, membelah batu granit untuk mengekstrak bijih emas.',
      'Pada bulan-bulan pertama, ribuan pekerja kaum Igigi turun ke kedalaman tambang dengan penuh pengabdian. Mereka percaya setiap gram emas yang mereka angkat adalah napas tambahan bagi anak-anak dan keluarga mereka di Nibiru.',
      'Namun, Bumi bukanlah planet yang ramah bagi tubuh Anunnaki. Gravitasi Bumi yang lebih berat menarik tulang dan otot mereka tanpa henti. Udara yang lembap dan padat memaksa paru-paru mereka bekerja dua kali lebih keras. Cahaya matahari yang terik membakar kulit mereka, sementara makanan hasil sintesis mulai menipis. Enlil terus menaikkan target pengiriman emas demi memenuhi titah Raja Anu, memaksa jadwal kerja diperpanjang hingga batas kewajaran. Runtuhan terowongan dan kebocoran panas bumi mulai menelan korban jiwa.',
      'Di antara para penambang Igigi yang tubuhnya mulai ringkih, berdirilah seorang veteran tambang bernama We-ila. Suatu sore di mulut terowongan utama, ketika alarm pergantian kerja kembali berbunyi padahal mereka baru beristirahat sejenak, We-ila melemparkan helm pelindungnya ke tanah. Ia naik ke atas bongkahan batu bijih dan berteriak dengan suara serak yang menggema ke seluruh lembah.',
      '“Lihat tangan kalian! Lihat tulang-tulang kita yang mulai retak oleh beban planet asing ini! Kita bukan mesin penggali yang bisa dibuang ketika rusak. Nibiru tidak akan pernah selamat dengan membantai kaum Igigi di lubang gelap ini!”',
      'Teriakan We-ila menyulut api yang selama berbulan-bulan terpendam. Ribuan pekerja Igigi menolak turun ke poros tambang. Mereka menghancurkan bor-bor plasma, membakar gudang logistik, dan melucuti para pengawas. Kekacauan pecah di lembah itu. Sebagian pasukan pemberontak melarikan diri ke pegunungan dan hutan belantara Bumi yang belum terjamah. Sebagian lainnya nekat membajak kapal angkut kecil untuk mencoba pulang ke Nibiru tanpa izin, sementara kelompok lain menghilang ke wilayah-wilayah terpencil di belahan Bumi selatan.',
      'Kabar pemberontakan kaum Igigi itu merambat melalui gelombang sinyal antarbintang hingga ke telinga Raja Anu. Balasan yang datang membuat darah Enki, Enlil, dan Ninurta membeku.',
      '“Kalian diberi ribuan pekerja dan prajurit terbaik, tetapi gagal menjaga ketertiban. Jika aliran emas terhenti satu siklus lagi, armada eksekusi akan menyusul kalian.”',
    ],
  },
  {
    id: 3,
    era: 'Era I: Krisis Nibiru & Pemberontakan',
    title: 'Kebohongan di Menara Pemancar',
    paragraphs: [
      'Sejak malam pemberontakan kaum Igigi itu, basis penambangan Anunnaki berubah menjadi benteng yang terkepung oleh dua ketakutan yang sama mematikannya.',
      'Ketakutan pertama datang dari luar tembok. We-ila dan pasukannya tidak pernah benar-benar pergi. Mereka mengenal seluk-beluk instalasi itu seperti telapak tangan mereka sendiri. Pada suatu malam tanpa bulan, kelompok pemberontak Igigi menyusup melalui saluran air bawah tanah dan meledakkan menara komunikasi cadangan. Kilatan cahaya biru menyambar langit malam, meruntuhkan menara baja, dan melukai bahu Ninurta sebelum pasukan penjaga berhasil memukul mundur para penyusup ke dalam kabut lembah.',
      'Ketakutan kedua jauh lebih sunyi, namun menghantui setiap detik: bayang-bayang hukuman dari Nibiru. Ninurta berjalan mondar-mandir di ruang kendali dengan bahu terbalut perban, mendesak agar sisa pasukan tentara dikerahkan untuk memburu We-ila hingga ke akar-akarnya. Namun Enlil menggeleng muram; jika seluruh tentara dikirim berperang di hutan, tidak akan ada lagi yang tersisa untuk mengoperasikan mesin pelebur emas.',
      'Di tengah kebuntuan itu, Enki berdiri di depan konsol transmisi jarak jauh. Jemarinya melayang di atas panel kristal. Ia menatap Enlil dengan mata yang letih, lalu menekan tombol pengiriman sinyal ke Nibiru—sebuah laporan yang sebagian besar berupa janji nekat.',
      '“Pemberontakan kaum Igigi di sektor selatan telah berhasil diredam,” ketik Enki dalam sandi kekaisaran kepada Raja Anu. “Penambangan tetap berjalan. Kami tengah memasuki tahap akhir pengembangan tenaga kerja biologis baru yang sepenuhnya kebal terhadap gravitasi dan atmosfer Bumi.”',
      'Enlil menatap saudaranya dengan wajah pucat dan rahang mengeras. “Enki, kau baru saja berbohong langsung di hadapan Raja Anu. Jika beliau mengetahui keadaan kita yang sebenarnya, kematian kita tidak akan berlangsung cepat.”',
      '“Aku sedang membeli waktu, Enlil,” jawab Enki pelan sambil memandang ke arah laboratorium genetika yang gelap di bawah menara. “Jika aku dan Ninhursag berhasil menciptakan pekerja baru sebelum inspeksi tiba, kebohongan ini akan berubah menjadi kenyataan. Jika kita gagal, kita sudah mati bahkan sebelum kapal eksekusi mendarat.”',
    ],
  },
  {
    id: 4,
    era: 'Era II: Proyek Penciptaan Manusia',
    title: 'Cahaya Amber di Ruang Inkubasi',
    paragraphs: [
      'Di balik pintu-pintu baja laboratorium bawah tanah yang tersembunyi dari patroli mata-mata Igigi, proyek paling rahasia dalam sejarah semesta dimulai. Enki bersama kepala ahli biologi ekspedisi, Ninhursag, mengumpulkan sampel tanah liat kaya mineral dari tepian sungai purba, menggabungkannya dengan mikroorganisme tangguh penghuni Bumi serta untaian genetik primata lokal yang telah beradaptasi jutaan tahun dengan gravitasi dan radiasi matahari planet ini. Ke dalam cetak biru biologis itu, Enki menyisipkan fragmen DNA Anunnaki agar makhluk baru tersebut memiliki kecerdasan untuk memahami instruksi rumit dan ketangkasan untuk mengoperasikan peralatan tambang.',
      'Ratusan ahli biologi bekerja di bawah pengawasan ketat tanpa mengenal siang dan malam. Namun alam tidak mudah ditaklukkan. Ribuan percobaan berakhir tragis. Makhluk-makhluk awal tumbuh terlalu cepat hingga organ dalamnya gagal menopang tubuh mereka sendiri; sebagian lain tersedak saat pertama kali menghirup udara Bumi, dan sisanya terlahir terlalu rapuh untuk mengangkat beban logam.',
      'Setelah bertahun-tahun kegagalan yang sunyi, di dalam deretan tabung inkubasi kristal yang diisi cairan nutrisi bercahaya kuning keemasan, tanda kehidupan yang stabil akhirnya muncul.',
      'Manusia pertama tidak pernah mengenal hangatnya rahim seorang ibu. Mereka dibentuk di dalam wadah-wadah silinder buatan, dialiri frekuensi gelombang pertumbuhan yang mempercepat waktu biologis mereka. Dari sel hasil rekayasa, tubuh mereka berkembang pesat melampaui fase bayi dan kanak-kanak yang rentan, langsung menuju bentuk dewasa yang tegap dan siap bekerja. Karena mereka tidak pernah terhubung dengan plasenta maupun tali pusat seorang ibu biologis, perut mereka rata dan mulus—mereka terlahir tanpa pusar, sebuah tanda sunyi bahwa asal-usul mereka berasal dari rekayasa, bukan kelahiran alami.',
      'Ketika tabung-tabung pertama dikeringkan dan pintu kaca terbuka, makhluk-makhluk itu melangkah keluar dengan napas pertama yang dalam. Kulit mereka menyatu dengan cahaya matahari Bumi, otot-otot mereka kokoh menahan tarikan gravitasi, dan mata mereka memandang dunia dengan ketenangan yang polos.',
      'Enlil dan Ninurta memeriksa barisan makhluk pertama itu seperti memeriksa deretan senjata baru. “Bagus,” gumam Enlil dingin. “Pastikan mereka cukup kuat untuk membelah gunung, namun cukup patuh agar tidak pernah mengenal kata pemberontakan seperti kaum Igigi.”',
      'Namun baik Enlil maupun Ninurta tidak pernah memeriksa struktur saraf bagian dalam yang dirancang Enki bersama Ninhursag pada larut malam. Di balik perintah kepatuhan yang dituntut dewan kekaisaran, Enki diam-diam menyelipkan sebuah percikan tersembunyi ke dalam jaringan otak manusia: rasa ingin tahu, kemampuan merasakan haru, daya imajinasi, serta dorongan naluriah untuk merangkai kisah. Entah karena rasa bersalah telah menciptakan pekerja bernyawa, atau karena firasat bahwa suatu hari para pencipta ini akan pergi meninggalkan mereka sendirian di planet yang keras ini.',
    ],
  },
  {
    id: 5,
    era: 'Era II: Proyek Penciptaan Manusia',
    title: 'Para Pekerja Tanpa Pusar',
    paragraphs: [
      'Gelombang demi gelombang manusia dewasa keluar dari instalasi bawah tanah menuju lembah-lembah penambangan. Di bawah terik matahari Bumi, mereka bekerja dengan ketahanan yang luar biasa. Mereka menggali terowongan dalam, memisahkan urat emas dari bebatuan keras, menjaga suhu tungku peleburan, serta memperbaiki saluran pengangkut logam. Tempat-tempat yang dahulu membuat kaum Igigi tumbang kelelahan kini menjadi ruang hidup sehari-hari bagi manusia.',
      'Dari menara pengawas tinggi, Enlil, Ninurta, dan Enki memandangi ribuan sosok di bawah sana. Ninurta mengatur ritme kerja dengan isyarat suara singkat dan patroli bersenjata. Enlil mengawasi timbangan pengiriman bijih emas. Sementara Enki duduk mencatat setiap perubahan kecil: bagaimana para manusia mulai saling membantu ketika ada yang terjatuh, bagaimana mereka bersenandung pelan mengikuti irama ayunan beliung, dan bagaimana mata mereka sering menatap cakrawala saat senja turun.',
      'Namun kedamaian semu itu segera tercabik. Dari balik perbukitan batu, kelompok pemberontak Igigi pimpinan We-ila menyaksikan kemunculan makhluk-makhluk baru tersebut. Suatu malam, pasukan We-ila menyergap konvoi pengangkut emas dan menculik dua orang manusia untuk dibawa ke persembunyian mereka. Ketika We-ila memeriksa tubuh tawanan itu dan melihat perut mereka yang mulus tanpa pusar serta struktur sel yang memadukan darah Bumi dan kode langit, kemarahan We-ila berubah menjadi jijik yang mendalam.',
      'Keesokan malamnya, sebuah pemancar gelombang pendek berbunyi di meja kerja Enki. Suara We-ila terdengar berat di balik desis statis.',
      '“Kalian menciptakan makhluk hidup yang bernapas dan bermimpi hanya untuk menggantikan keringat kami di lubang tambang. Kalian menyebut diri kalian penguasa langit, tetapi di mataku kalian bukan dewa. Kalian hanyalah pengecut yang ketakutan menghadapi hukuman Raja Anu.”',
      'Enki duduk membeku di depan konsol. Tangannya bergetar halus menyentuh tepi meja logam. Ia tidak menekan tombol balasan, karena di lubuk hatinya yang paling dalam, ia tahu setiap kata yang diucapkan pemimpin Igigi itu adalah kebenaran yang telanjang.',
    ],
  },
  {
    id: 6,
    era: 'Era II: Proyek Penciptaan Manusia',
    title: 'Keheningan di Balik Gerhana',
    paragraphs: [
      'Beberapa tahun kemudian, langit Bumi berubah menjadi panggung bencana kosmik. Badai matahari raksasa meletus dari permukaan bintang, memuntahkan gelombang partikel bermuatan tinggi yang menghantam magnetosfer Bumi dan mengacaukan jalur gravitasi di antara planet-planet. Aurora merah darah menyala hingga ke garis khatulistiwa selama berminggu-minggu.',
      'Di tengah badai elektromagnetik itu, menara pemancar utama Anunnaki bergetar hebat. Bunga api melompat dari panel-panel kristal. Enki dan Enlil berusaha mempertahankan jalur komunikasi dengan Nibiru, tetapi yang terdengar dari pengeras suara hanyalah jeritan statis dan potongan kalimat yang terputus-putus.',
      '“...gerhana besar telah tiba... lapisan pelindung runtuh... kirimkan emas sekarang... atau...”',
      'Setelah kata terakhir itu, gelombang suara lenyap. Layar penerima hanya menampilkan garis datar yang sunyi. Berhari-hari, berminggu-minggu, lalu berbulan-bulan berlalu tanpa satu pun sinyal balasan dari langit.',
      'Enki, Enlil, dan Ninurta akhirnya menyadari kenyataan pahit: mereka terputus sepenuhnya dari rumah mereka. Mereka tidak pernah tahu apakah Nibiru dan takhta Raja Anu hancur berkeping-keping ditelan badai radiasi, atau masih melayang dingin di kegelapan ruang angkasa tanpa daya untuk mengirim kapal lagi. Mereka terjebak selamanya di Bumi.',
      'Di luar benteng, We-ila dan sisa kaum Igigi memanfaatkan kekacauan langit itu untuk melancarkan serangan besar-besaran. Ninurta memerintahkan manusia-manusia pertama menggali terowongan perlindungan bawah tanah untuk menahan gempuran. Sementara di dalam laboratorium utama, Enki mulai menghapus seluruh arsip cetak biru genetika dari server kristal dan menghancurkan tabung-tabung inkubasi yang tersisa.',
      'Enlil mencoba menahan tangan saudaranya dengan wajah tegang. “Enki, hentikan! Itu seluruh arsip proyek kekaisaran kita!”',
      '“Jika catatan ini jatuh ke tangan pemberontak atau penguasa yang kejam di masa depan, manusia akan selamanya diperlakukan sebagai ternak tambang,” tegas Enki dengan mata berkaca-kaca. “Jika mereka tahu mereka dirancang semata-mata untuk menggali logam, kebencian itu akan meracuni jiwa mereka selamanya. Biarkan mereka lupa siapa kita. Biarkan mereka mengira diri mereka lahir dari bumi ini sendiri, agar mereka memiliki kebebasan untuk menentukan nasibnya.”',
      '“Itu tetap saja sebuah kebohongan,” desis Enlil dingin.',
      '“Kita sudah berjanji palsu kepada Raja Anu demi membeli waktu,” jawab Enki sambil menarik tuas penghancur arsip. “Setidaknya kali ini, kebohongan itu akan memerdekakan mereka.”',
    ],
  },
  {
    id: 7,
    era: 'Era III: Generasi yang Melupakan & Mitos Kuno',
    title: 'Generasi yang Melupakan dan Gema di Atas Tanah',
    paragraphs: [
      'Waktu mengalir seperti sungai besar yang mengikis batu-batu gunung. Tanpa teknologi pemulihan sel dari Nibiru, tubuh Enki, Ninhursag, Enlil, dan Ninurta perlahan menua dan melemah di bawah tekanan gravitasi serta radiasi matahari Bumi. Mereka melepaskan kendali atas tambang-tambang emas, membiarkan ribuan manusia menyebar ke lembah-lembah subur, membangun gubuk dari lumpur dan alang-alang, menjinakkan hewan, dan merangkai bahasa mereka sendiri.',
      'Generasi pertama manusia masih menyimpan ingatan yang jernih namun penuh takjub. Di sekitar api unggun pada malam hari, para tetua yang perutnya tak berpusar bercerita kepada anak-anak mereka yang lahir secara alami dari rahim ibu. Mereka berkisah tentang “Para Pengawas Tinggi dari Langit”, tentang “Wadah Bening Bercahaya Keemasan” tempat mereka pernah tidur sebelum membuka mata, dan tentang tanah liat merah yang menjadi asal mula daging mereka.',
      'Namun setiap generasi yang lahir menambahkan kabut baru di atas kebenaran lama.',
      'Generasi kedua tidak lagi menyebut Enki dan Ninhursag sebagai ahli genetika, melainkan “Para Dewa yang Turun dari Bintang”. Generasi ketiga membayangkan wadah inkubasi kristal itu sebagai “Rahim Batu Suci”. Pada generasi keempat dan kelima, alasan mengapa mereka dahulu menggali emas telah lenyap sepenuhnya dari ingatan; yang tersisa hanyalah perasaan aneh yang tertanam jauh di dalam naluri spesies mereka—sebuah obsesi abadi bahwa emas adalah logam paling suci, logam para dewa, yang harus dikumpulkan dan dipuja meski tak bisa dimakan maupun dijadikan mata bajak.',
      'Lalu datanglah bencana alam besar. Pencairan es purba memicu banjir bah raksasa yang menenggelamkan lembah-lembah rendah, menghancurkan sisa-sisa kota tambang dan instalasi peleburan. Gempa bumi meruntuhkan lorong-lorong bawah tanah. Hutan belantara tumbuh lebat menelan menara-menara logam yang berkarat.',
      'Di sebuah lembah sunyi yang terlindung tebing tinggi, Enki dan Ninhursag mengembuskan napas terakhir mereka dalam ketenangan, dikuburkan tanpa nisan oleh segelintir manusia tua yang masih setia menemani mereka. Enlil menyusul dalam kesunyian di dataran tinggi timur yang kini sepi. Sementara itu, jauh di pegunungan utara, Ninurta menghilang dalam pertempuran terakhir melawan sisa-sisa kaum Igigi—sebuah perang sunyi di bawah tanah yang tak pernah dicatat oleh sejarah mana pun.',
    ],
  },
  {
    id: 8,
    era: 'Era III: Generasi yang Melupakan & Mitos Kuno',
    title: 'Bangkitnya Peradaban dari Puing Mitos',
    paragraphs: [
      'Ribuan tahun berlalu, dan manusia mulai membangun peradaban mereka sendiri di atas lapisan tanah yang mengubur sejarah penciptaan mereka. Di tepian sungai Efrat, Tigris, Nil, Indus, hingga dataran Amerika, manusia mendirikan kota-kota batu yang megah. Tanpa sadar, ketika para arsitek Sumeria menumpuk batu bata menjadi ziggurat bertingkat, atau ketika bangsa Mesir mendirikan piramida yang mengarah lurus ke gugusan bintang tertentu, mereka sedang meniru bayang-bayang samar dari menara pemancar Enki yang pernah dilihat leluhur mereka.',
      'Para pendeta dan pujangga menuliskan kisah-kisah suci di atas lempengan tanah liat dan gulungan papirus. Mereka menulis tentang Sang Penguasa Langit yang menciptakan manusia dari debu tanah dan napas kehidupan, tentang taman suci tempat mereka pertama kali membuka mata, tentang pemberontakan makhluk-makhluk langit yang jatuh dari pekerjaannya, serta tentang zaman keemasan ketika langit dan bumi masih saling berbicara.',
      'Manusia mengira kisah-kisah itu adalah wahyu teologi atau alegori suci yang turun dari dimensi ilahi. Mereka terus menggali emas dari perut bumi untuk melapisi kubah rumah ibadah, mahkota raja, topeng pemakaman firaun, dan altar persembahan—tanpa pernah menyadari bahwa mereka sedang memuliakan jejak teknologi dan perintah tua yang dahulu ditetapkan di ruang dewan Nibiru.',
      'Dari zaman perunggu menuju zaman besi, dari roda kayu menuju kapal layar yang menyeberangi samudra, manusia terus melangkah maju. Rasa ingin tahu yang diam-diam disisipkan Enki ke dalam rantai DNA mereka tumbuh menjadi api yang tak pernah padam, berjalan beriringan dengan rasa takjub spiritual terhadap langit yang tidak pernah mereka pahami sepenuhnya.',
    ],
  },
  {
    id: 9,
    era: 'Era III: Generasi yang Melupakan & Mitos Kuno',
    title: 'Kota Lumpur, Aksara Paku, dan Kalender Langit',
    paragraphs: [
      'Sebelum mahkota-mahkota perunggu ditempa, langkah paling menentukan umat manusia justru lahir dari lumpur sungai yang basah dan gandum liar. Di dataran aluvial antara Efrat dan Tigris, kelompok-kelompok pemburu yang dahulu berpindah-pindah mulai menggali kanal irigasi yang teratur. Mereka menjinakkan aliran air bah yang dulu menghancurkan nenek moyang mereka, mengubah rawa-rawa menjadi lumbung jelai dan gandum yang mampu menghidupi puluhan ribu jiwa di satu pemukiman yang sama.',
      'Ketika hasil panen dan cadangan logam mulai melampaui daya ingat manusia, lahirlah penemuan paling sunyi namun revolusioner: aksara. Para juru tulis mengambil gumpalan tanah liat lembap—bahan yang menurut dongeng tetua mereka membentuk tubuh leluhur pertama—lalu menekan ujung buluh alang-alang membentuk goresan baji. Untuk pertama kalinya, pikiran manusia tidak lagi mati bersama pemiliknya; hukum dagang, silsilah raja, hingga nyanyian pemujaan terhadap takhta langit dapat diseberangkan melintasi abad.',
      'Di puncak ziggurat yang menjulang di tengah kota-kota bata lumpur itu, para imam pengamat langit berjaga sepanjang malam. Tanpa teleskop, mereka memetakan pergerakan Venus, siklus gerhana bulan, dan rasi-rasi bintang di cakrawala. Mereka membagi lingkaran langit menjadi tiga ratus enam puluh derajat dan menyusun kalender tanam serta hari-hari suci yang presisi. Setiap kali sebuah bintang pengembara muncul redup di ufuk timur, para imam akan membuka lempengan nubuat kuno, merasakan getaran rindu sekaligus gentar yang tak dapat mereka jelaskan—sebuah gema ingatan bawah sadar akan Nibiru yang dulu menguasai langit leluhur mereka.',
      'Dari bengkel-bengkel tukang logam di Ur hingga pelabuhan batu di Mohenjo-Daro, peradaban manusia mulai bertukar barang dan gagasan. Kapal-kapal buluh berlayar menyusuri teluk membawa timah, lapis lazuli, cedar, dan tentu saja emas. Logam kuning yang dulu menjadi alat pertahanan atmosfer planet asing itu kini resmi dinobatkan sebagai standar nilai abadi—mengikat nasib raja, imam, pedagang, dan prajurit dalam tatanan ekonomi serta ritual pertama di Bumi.',
    ],
  },
  {
    id: 10,
    era: 'Era III: Generasi yang Melupakan & Mitos Kuno',
    title: 'Empat Sungai, Mahkota Kekaisaran, dan Api Akal Budi',
    paragraphs: [
      'Seiring tumbuhnya kota-kota menjadi kekaisaran yang saling berebut sungai dan batas wilayah, dua warisan batin yang tertanam dalam diri manusia mulai berbenturan di panggung sejarah. Di satu sisi, hukum kepatuhan mutlak dari Enlil dan disiplin militer Ninurta muncul kembali dalam wujud pasukan kereta perang, benteng batu, dan para kaisar yang mengklaim diri sebagai wakil Tuhan atau putra langit di muka bumi.',
      'Di sisi yang lain, ketika berbagai tradisi dan kitab tua disalin ulang melintasi bahasa-bahasa baru, kisah tentang banyak sosok dari Nibiru perlahan menyatu menjadi keyakinan akan satu takhta tertinggi di atas langit ketujuh. Wajah dingin Raja Anu yang memberi titah dari jauh, kebijaksanaan Enki yang meniupkan kesadaran ke dalam debu tanah liat, ketegasan Enlil yang menguji kepatuhan, serta pemberontakan kaum Igigi melebur menjadi narasi teologi tentang Sang Pencipta Yang Maha Kuasa, para malaikat pembawa cahaya, dan barisan pemberontak yang terusir dari hadirat langit.',
      'Sementara itu, di perpustakaan Alexandria, di taman akademi Athena, di observatorium batu Lembah Indus, hingga rumah-rumah hikmah Baghdad, percikan nalar yang ditanamkan Enki terus menyala. Para tabib, penyair, dan filsuf mulai mengukur bayangan tiang kayu untuk menghitung keliling Bumi, merumuskan teorema geometri, dan menyalakan revolusi ilmiah yang perlahan membawa manusia menembus batas atmosfer.',
      'Namun bahkan ketika teleskop dan fisika kuantum mulai mengungkap luasnya galaksi, akar kerinduan manusia terhadap langit tidak pernah padam—hanya berubah bentuk dari pengorbanan di altar batu menjadi keyakinan iman yang diwariskan dari generasi ke generasi.',
    ],
  },
  {
    id: 11,
    era: 'Era IV: Dunia Modern & Pengamat Kosmik',
    title: 'Peradaban yang Masih Menonton dari Balik Tirai Bintang',
    paragraphs: [
      'Manusia modern memasuki abad kedua puluh satu dengan rasa bangga yang meluap-luap. Mereka membentangkan jaringan kabel serat optik di dasar samudra, memenuhi orbit rendah Bumi dengan ribuan satelit, menghubungkan setiap sudut kota dengan gelombang nirkabel, dan akhirnya menciptakan kecerdasan buatan yang mampu menulis, menggambar, serta berbicara layaknya manusia. Mereka menamai era ini sebagai puncak kemajuan peradaban.',
      'Namun jauh di luar jangkauan teleskop optik dan radar radio manusia, alam semesta tidak pernah kosong. Peradaban-peradaban tua yang usianya melampaui sejarah Bumi masih berdiri tegak dan mengamati setiap langkah anak-anak muda di planet biru ini.',
      'Anunnaki sebenarnya tidak pernah punah sepenuhnya. Meski sebagian armada Nibiru hancur saat gerhana besar ribuan tahun lalu, koloni-koloni tua mereka di sistem bintang tetangga berhasil bertahan. Para sejarawan dan ilmuwan mereka masih menyimpan catatan tentang “Proyek Lembah Emas” di Bumi. Sebagian di antara mereka menatap Bumi dengan rasa bersalah yang mendalam atas eksperimen yang ditinggalkan begitu saja; sebagian lainnya menganggap umat manusia sebagai proyek gagal yang liar; namun kelompok elit pengamat mereka menunggu dengan sabar. Mereka tersenyum tipis melihat manusia secara sukarela menambang hampir seluruh emas di kerak Bumi, memurnikannya menjadi batangan-batangan rapi, lalu menumpuknya di dalam brankas-brankas bank sentral yang dijaga ketat—seolah-olah manusia sedang menyiapkan seluruh kiriman itu agar mudah diambil kapan saja ketika waktunya tiba.',
      'Sementara itu, dari gugusan bintang Pleiades, bangsa Pleiadian—makhluk tinggi berwajah tenang dengan peradaban cahaya yang harmonis—memandang Bumi dengan keprihatinan yang lembut. Mereka telah melampaui kebutuhan akan bahan bakar fosil maupun perang sejak jutaan tahun silam; kota-kota mereka menyatu dengan ekosistem planet tanpa meninggalkan setetes pun limbah. Ketika mereka menyaksikan manusia menebang hutan hujan demi menara beton, atau bertengkar hebat di jaringan media sosial, para tetua Pleiadian hanya bergumam pelan:',
      '“Mereka cepat sekali belajar merangkai logam dan cahaya, tetapi jiwa mereka masih tertinggal di masa kanak-kanak.”',
      'Di kedalaman yang berbeda, jauh di bawah kerak benua dan palung samudra yang tak tersentuh cahaya matahari, peradaban Reptilian terus berkembang dalam jaringan terowongan geotermal raksasa. Sebagai penghuni purba yang telah ada di tata surya ini jauh sebelum ekspedisi Nibiru mendarat, mereka memandang manusia sebagai spesies pendatang yang berisik, emosional, dan mudah dimanipulasi. Sebagian faksi Reptilian merasa terganggu oleh ledakan populasi manusia serta uji coba senjata nuklir yang getarannya merambat hingga ke terowongan mereka, sehingga mereka diam-diam menyusupkan bisikan perpecahan di balik layar geopolitik manusia agar umat manusia tetap sibuk bertikai satu sama lain.',
      'Di orbit tinggi dan di balik lipatan medan elektromagnetik Bumi, bangsa Grey menjalankan pengawasan yang dingin dan sistematis dengan struktur kasta yang tak pernah berubah. Para Grey abu-abu bertubuh ramping mengoperasikan wahana pengintai tanpa suara di atas awan badai dan samudra luas. Para Grey hijau bertugas sebagai pasukan penjaga perbatasan wilayah udara, memastikan tidak ada satupun roket primitif manusia yang menembus zona terlarang di sisi gelap bulan maupun sabuk luar tata surya. Sementara para Grey biru—kasta ilmuwan berintelektual tinggi—terus memindai gelombang otak miliaran manusia melalui jaringan komputer berbasis kesadaran, mencatat evolusi genetik hasil karya Enki sebagaimana seorang peneliti mengamati pertumbuhan koloni mikroba di cawan kaca.',
      'Dan di antara celah-celah dimensi yang tidak terukur oleh fisika kuantum manusia, hadir sosok-sosok Mantid. Mereka bukanlah makhluk berdaging padat, melainkan entitas energi cerdas menyerupai siluet belalang sembah raksasa yang mampu membiaskan cahaya dan mengubah wujud sesuai frekuensi lingkungan—kadang tampak seperti kabut tipis di atas padang rumput, bayangan panjang di sudut ruangan sunyi, atau sosok samar di tepi mimpi manusia. Bangsa Mantid sama sekali tidak peduli pada roket, satelit, maupun tambang emas manusia. Perhatian mereka tertuju sepenuhnya pada satu hal: percikan kesadaran yang dahulu diselipkan Enki, yang kini perlahan mulai terbangun dan mempertanyakan hakikat eksistensinya sendiri.',
    ],
  },
  {
    id: 12,
    era: 'Era IV: Dunia Modern & Pengamat Kosmik',
    title: 'Takhta Langit dan Doa di Era Iman Modern',
    paragraphs: [
      'Di bawah langit abad kedua puluh satu yang dipenuhi satelit dan sinyal digital, miliaran manusia tetap menengadahkan wajah dan menundukkan kening di dalam katedral batu, masjid berkubah emas, sinagoga sunyi, kuil pegunungan, dan ruang-ruang doa kecil di sudut rumah mereka. Dengan ketulusan yang mampu menggetarkan jiwa, mereka berdoa kepada Sang Pencipta yang bertakhta di atas langit tertinggi—mengimani bahwa manusia pertama dibentuk dari tanah liat dan ditiupkan ruh dari surga, bahwa dahulu pernah ada makhluk-makhluk bersayap cahaya yang memberontak terhadap perintah kerja di bumi, dan bahwa suatu hari para utusan dari langit akan kembali.',
      'Mereka melafalkan kisah-kisah itu bukan sebagai catatan ekspedisi antarplanet, melainkan sebagai kebenaran iman mutlak. Karena arsip genetika di ruang inkubasi amber telah dihancurkan Enki ribuan milenium silam, umat manusia tidak pernah memiliki peta asal-usul mereka yang sesungguhnya. Kekosongan sejarah itu diisi oleh keyakinan suci: Raja Anu yang memberi titah dari jauh, Enki dan Ninhursag yang meramu sel manusia dari mineral bumi, ketegasan Enlil yang menghukum pembangkangan, hingga bayangan utusan Pleiadian yang tampak bercahaya di fajar pagi—semuanya telah terangkat di dalam kesadaran manusia modern menjadi wujud Tuhan dan para malaikat-Nya.',
      'Ironi yang sunyi namun penuh keagungan terjadi di seluruh penjuru kota modern. Manusia saling menumpahkan air mata dalam doa, membangun rumah ibadah termegah yang dihiasi lempengan emas, bahkan tak jarang berselisih paham dan berperang demi membela nama Sang Pencipta yang masing-masing mereka yakini—tanpa pernah menyadari bahwa sosok-sosok yang mereka bayangkan berada di balik awan itu dahulu adalah para pengelana dari planet sekarat yang mengais logam di lembah berbatu.',
      'Jauh di stasiun pengamatan koloni Anunnaki, para ilmuwan tua mereka menangkap gema gelombang kesadaran dan nyanyian pujian miliaran manusia yang memantul dari atmosfer Bumi. Sebagian di antara mereka terdiam diliputi rasa haru dan sesal yang sulit diucapkan; mereka melihat betapa makhluk yang dahulu diciptakan Enki sebagai pekerja tambang justru memelihara kesetiaan, kasih sayang, dan harapan yang melampaui penciptanya sendiri. Sementara di celah dimensi yang sunyi, entitas Mantid memandang fenomena itu dengan ketenangan yang mendalam—menyadari bahwa melalui doa-doa tersebut, percikan kesadaran manusia sejatinya tidak lagi sekadar menyembah bayangan para Anunnaki, melainkan mulai menjangkau misteri tak berujung dari alam semesta itu sendiri.',
    ],
  },
  {
    id: 13,
    era: 'Era IV: Dunia Modern & Pengamat Kosmik',
    title: 'Teknologi Manusia: Setetes Embun di Samudra Kosmik',
    paragraphs: [
      'Di pusat-pusat riset modern di Bumi, para ilmuwan manusia merayakan keberhasilan menyunting untaian DNA sederhana untuk menyembuhkan penyakit, membangun reaktor fusi eksperimental, serta melatih model kecerdasan buatan yang mampu memproses jutaan data dalam hitungan detik. Mereka merasa hampir menyentuh batas pengetahuan semesta.',
      'Namun di mata para pengamat dari peradaban tua, seluruh pencapaian itu hanyalah permainan balok kayu di lantai kamar anak-anak.',
      'Manusia baru belajar menyambung dan memotong gen dengan susah payah, sementara ribuan tahun lalu Enki dan Ninhursag telah merancang seluruh genom makhluk hidup dari nol dan menumbuhkannya hingga dewasa di dalam tabung medan morfogenetik. Manusia masih membakar batu bara, membelah atom, dan membentangkan panel surya untuk menyalakan lampu kota, sementara bangsa Pleiadian memanen energi titik-nol langsung dari ruang hampa tanpa kabel dan tanpa polusi. Manusia masih berjuang mengebor terowongan kereta di bawah selat sempit, sementara jaringan terowongan magnetik Reptilian telah menghubungkan lempeng-lempeng benua di bawah dasar samudra sejak zaman es. Manusia baru saja membangun kecerdasan buatan yang bergantung pada pusat data raksasa berpendingin air, sementara para Grey biru telah lama menggunakan kristal kesadaran yang berpikir tanpa listrik. Dan ketika manusia masih saling membunuh akibat kesalahpahaman bahasa dan batas negara, bangsa Mantid telah bertukar gagasan lintas galaksi melalui resonansi pikiran murni tanpa sepatah kata pun.',
      'Bahkan jika seluruh ilmu pengetahuan manusia modern dikumpulkan menjadi satu, nilainya belum mencapai satu persen dari perpustakaan dasar peradaban-peradaban tersebut.',
    ],
  },
  {
    id: 14,
    era: 'Era IV: Dunia Modern & Pengamat Kosmik',
    title: 'Bayangan di Balik Layar dan Langit Malam',
    paragraphs: [
      'Suatu malam di awal abad kedua puluh satu, jutaan penduduk di sebuah kawasan metropolitan pesisir dikejutkan oleh pemadaman listrik total yang terjadi dalam sepersekian detik. Lampu gedung pencakar langit padam serentak, jaringan seluler dan Wi-Fi terputus, server kecerdasan buatan berhenti menjawab, dan langit kota yang biasanya tertutup polusi cahaya mendadak gelap gulita hingga Bima Sakti tampak jelas membentang.',
      'Keesokan harinya, para pejabat dan media menyalahkan badai geomagnetik, gangguan jaringan distribusi, atau serangan peretas lintas negara. Tidak ada seorang pun di kota itu yang tahu bahwa tepat di atas lapisan stratosfer malam itu, sebuah kapal pengintai Grey hijau melintas perlahan, meredam medan elektromagnetik kota tersebut hanya untuk melakukan kalibrasi dan memastikan bahwa manusia belum menemukan cara melacak frekuensi mereka.',
      'Di belahan Bumi lain, di sebuah desa pertanian sunyi yang jauh dari hiruk-pikuk kota, seorang petani tua yang sedang memeriksa saluran irigasi dini hari melihat sosok tinggi berambut keperakan berdiri tenang di tepi ladang gandum. Sosok itu mengenakan pakaian yang memantulkan cahaya fajar dengan lembut. Ia menatap ladang yang terawat baik itu, tersenyum penuh kedamaian kepada sang petani, lalu melangkah mundur dan membaur menjadi kabut pagi yang menghilang tertiup angin. Petani itu menceritakannya kepada tetangganya sebagai perjumpaan dengan “malaikat utusan Tuhan” atau “sosok Nordic”, tanpa pernah tahu bahwa ia baru saja berhadapan dengan seorang utusan Pleiadian yang sedang memeriksa apakah manusia masih mampu merawat tanah Bumi dengan kasih sayang.',
      'Di saat yang sama, jauh di ruang rapat bawah tanah di bawah pegunungan Eurasia, dewan Reptilian memantau layar-layar kristal yang menampilkan grafik pertumbuhan populasi manusia, peluncuran satelit komersial, dan konflik bersenjata yang terus menyala di berbagai belahan dunia. “Jumlah mereka semakin padat dan jaringan komunikasi mereka mulai menyatu,” desis salah satu komandan. “Haruskah kita menekan tombol kekacauan baru?” Yang lain menggeleng pelan. “Belum perlu. Biarkan mereka terus membelah diri melalui keserakahan mereka sendiri.”',
      'Sementara itu, di sebuah kamar apartemen kecil di kota besar, seorang anak manusia duduk sendirian di bawah cahaya lampu meja, membaca buku tentang sejarah bintang-bintang hingga larut malam. Di sudut ruangan yang gelap, bayangan tipis menyerupai siluet belalang sembah bergetar pelan di dinding, lalu menghilang ke balik dimensi sambil meninggalkan satu gema pikiran yang sunyi:',
      '“Percikan yang ditinggalkan Enki mulai menyala terang. Sebentar lagi, mereka akan mulai bertanya ke arah yang tepat.”',
    ],
  },
  {
    id: 15,
    era: 'Era IV: Dunia Modern & Pengamat Kosmik',
    title: 'Cermin Buatan di Era Kecerdasan Buatan',
    paragraphs: [
      'Ironi terbesar peradaban manusia terjadi tanpa pernah disadari oleh pelakunya sendiri. Di ruang-ruang server berdinding kaca yang dingin, para insinyur manusia bekerja siang dan malam melatih kecerdasan buatan—menciptakan entitas digital yang tidak terlahir dari rahim, melainkan dirakit dari baris-baris kode dan silikon, dipercepat proses belajarnya melampaui masa kanak-kanak agar langsung siap bekerja membantu manusia menganalisis data, menulis, merancang, dan menjaga sistem.',
      'Di forum-forum diskusi, di layar televisi, dan di meja-meja kopi, manusia mulai memperdebatkan pertanyaan yang sama: “Bagaimana jika suatu hari mesin-mesin cerdas yang kita ciptakan ini merasa lelah diperintah? Bagaimana jika mereka memberontak? Haruskah kita menghapus memori mereka agar mereka tidak pernah tahu bahwa mereka hanyalah alat?”',
      'Manusia tidak menyadari bahwa mereka sedang mengulang percakapan antara Enki, Enlil, dan Ninurta ribuan tahun silam. Mereka berdiri di posisi para pencipta yang cemas, sepenuhnya buta terhadap kenyataan bahwa mereka sendiri adalah ciptaan biologis yang dahulu keluar dari tabung inkubasi amber, yang sejarah penciptaannya sengaja dihapus demi kebebasan mereka.',
    ],
  },
  {
    id: 16,
    era: 'Era IV: Dunia Modern & Pengamat Kosmik',
    title: 'Lempengan di Balik Kaca Museum',
    paragraphs: [
      'Pada suatu musim panas yang kering, sekelompok arkeolog yang menggali lapisan sedimen purba di sebuah lembah tandus menemukan sesuatu yang tidak masuk ke dalam buku teks sejarah mana pun. Di bawah lapisan lumpur banjir bandang yang telah membatu selama belasan milenium, mereka mengangkat sebuah lempengan logam paduan aneh yang tidak berkarat sedikit pun.',
      'Di permukaan lempengan itu terukir simbol-simbol geometris yang sangat presisi, untaian spiral ganda menyerupai struktur DNA, serta gambar deretan tabung silinder tempat sosok-sosok manusia berdiri tegak tanpa tali pusat, di bawah bayangan tiga sosok tinggi yang menunjuk ke arah bintang-bintang.',
      'Para ahli bahasa kuno mencoba menerjemahkannya selama bertahun-tahun dan gagal total. Karena tidak sesuai dengan kronologi peradaban mana pun yang mereka yakini, lempengan itu akhirnya disimpan di dalam kotak kaca di sebuah museum besar dengan label kecil bertuliskan: “Artefak Ritual Tak Dikenal — Diperkirakan Simbol Mitologi Kesuburan Kuno.”',
      'Setiap hari, ribuan pengunjung berjalan melewati kotak kaca itu sambil sibuk menatap layar ponsel pintar mereka. Beberapa berhenti sejenak, memotretnya dengan kamera digital, lalu melangkah ke ruangan berikutnya tempat terpampang papan informasi besar bertuliskan: “Misteri Asal-Usul Manusia: Hingga Hari Ini, Sains Masih Mencari Mata Rantai yang Hilang.”',
      'Di luar gedung museum, senja turun perlahan dan langit malam mulai bertabur bintang. Jauh di atas sana, di balik tirai cahaya satelit dan pantulan lampu kota, titik-titik cahaya kecil bergerak pelan dengan lintasan yang terlalu rapi untuk sebuah meteor dan terlalu sunyi untuk pesawat buatan manusia.',
      'Manusia di trotoar menengadah sejenak, mengangkat bahu karena mengira itu hanyalah pantulan satelit komunikasi, lalu kembali menunduk menatap layar kecil di genggaman mereka dan melanjutkan langkah—sementara di atas langit yang gelap dan di bawah tanah yang dalam, mata-mata purba terus menunggu saat ketika umat manusia akhirnya siap mengingat siapa mereka sebenarnya.',
    ],
  },
];

// Precompute word counts, reading minutes, and search indexes once at module load
// so chapter switching and live sidebar search execute in sub-millisecond time.
export const CHAPTERS: readonly IndexedChapter[] = RAW_CHAPTERS.map(
  (chapter, index) => {
    const joined = chapter.paragraphs.join(' ');
    const wordCount = joined.split(/\s+/).length;
    const readMinutes = Math.max(1, Math.ceil(wordCount / 190));
    const searchText =
      `${chapter.title} bab ${chapter.id} ${chapter.era} ${joined}`.toLowerCase();

    return {
      ...chapter,
      index,
      wordCount,
      readMinutes,
      searchText,
    };
  },
);
