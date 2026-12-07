// =========================================================================
// KONFIGURASI SUPABASE
// =========================================================================
const SUPABASE_URL = 'https://kqeawmcmgbmfhtiocuur.supabase.co';
const SUPABASE_ANON_KEY = 'sb_publishable_OzRa798vhDjyMU9fDl4TTg_ULHUFNO6';

let supabaseClient = null;
if (SUPABASE_URL.startsWith('https://') && !SUPABASE_ANON_KEY.includes('GANTI_DENGAN')) {
  supabaseClient = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
}

// =========================================================================
// DATA DEFAULT WEBSITE
// =========================================================================
const DEFAULT_SITE_CONTENT = {
  profil: {
    sejarah: `Desa Watudambo terletak di Kecamatan Kauditan, Kabupaten Minahasa Utara, Provinsi Sulawesi Utara. Nama "Watudambo" diambil dari salah satu benda alam yang terdapat di sebelah utara bagian barat desa (kurang lebih 350 meter dari Jalan Raya Manado–Bitung), yakni sebuah batu alam berukuran panjang 9 meter, lebar 6 meter, dan tinggi 4 meter yang dalam bahasa daerah disebut Watudambo yang artinya “Batu Panjang”. Setelah terjadi pemekaran desa, batu tersebut kini berada di wilayah desa hasil pemekaran.\n\nPada tahun 1865, para petani dan pekebun dari Desa Tareuman (sekarang Desa Treman) datang membuka ladang perkebunan di wilayah ini dan menamakannya "Untepan". Lama-kelamaan wilayah Untepan banyak diminati rakyat Tareuman dan sekitarnya hingga mereka bersama-sama menggarap lahan tersebut.\n\nPada tahun 1888, sesudah 23 tahun pembukaan hutan untuk perkebunan, terbentuklah satu kesatuan masyarakat petani/pekebun yang dipimpin oleh leluhur pertama (Tumani) sekaligus Teterusan atau Hukum Tua saat itu, Estevanus Rumiap Ticoalu. Ia mengangkat leluhur Hermanus Koloay sebagai Kepala Jaga I, Bastian Tangkudung sebagai Kepala Jaga II, Bastian Kasegeran sebagai Pandai Besi, Yusop Paruntu sebagai Tonaas (Tukang Berobat), serta Nenek Mondor (Ny. Maramis-Angkouw) sebagai Biang Kampung.`,
    gambaran: `Secara administratif, Desa Watudambo berada di Kecamatan Kauditan, Kabupaten Minahasa Utara, dan terbagi menjadi 11 wilayah Jaga (Jaga 1 sampai Jaga 11). Dalam sejarahnya, wilayah Watudambo mengalami pemekaran Pemerintahan Wilayah Sagerat pada tahun 1926 serta pemekaran menjadi Desa Watudambo dan Desa Watudambo Dua pada tahun 2008.`,
    riwayatHukumTua: [
      { nama: 'Estevanus Rumiap Ticoalu', periode: '1888 – 1909', keterangan: 'Tumani / Teterusan Pertama' },
      { nama: 'Wellem Ticoalu', periode: '1909 – 1921', keterangan: 'Hukum Tua' },
      { nama: 'Jacob Ngangi', periode: '1921 – 1928', keterangan: 'Masa pemekaran Wilayah Sagerat (1926)' },
      { nama: 'Arnoldus Mekel', periode: '1928 – 1942', keterangan: 'Hukum Tua Terpilih' },
      { nama: 'Barthes Oleysorot', periode: '1942 – 1950', keterangan: 'Hukum Tua Terpilih' },
      { nama: 'Intama Ngangi', periode: '1950 – 1957', keterangan: 'Hukum Tua Terpilih' },
      { nama: 'Robert Yules Ticoalu', periode: '1957 – 1961', keterangan: 'Pejabat Hukum Tua Wilayah Timur (Masa Pergolakan)' },
      { nama: 'Wolter Paruntu', periode: '1957 – 1962', keterangan: 'Pejabat Hukum Tua Wilayah Barat (Masa Pergolakan)' },
      { nama: 'Gerson Mengko', periode: '1962 – 1973', keterangan: 'Hukum Tua Terpilih' },
      { nama: 'Jhonny Mekel', periode: '1973 – 1975', keterangan: 'Hukum Tua Terpilih' },
      { nama: 'Alex Tuwaidan', periode: 'Januari – Maret 1975', keterangan: 'Pejabat Hukum Tua' },
      { nama: 'Robert Mekel', periode: '1975 – 1977', keterangan: 'Pejabat Hukum Tua' },
      { nama: 'Welly Mengko', periode: '1977 – 1978', keterangan: 'Hukum Tua Terpilih' },
      { nama: 'Jos C. Paruntu', periode: '1978 – 1979', keterangan: 'Pejabat Hukum Tua' },
      { nama: 'Joost Sumampouw', periode: '1979 – 1981', keterangan: 'Pejabat Hukum Tua' },
      { nama: 'Jos C. Paruntu', periode: '1981 – 1986', keterangan: 'Hukum Tua Terpilih' },
      { nama: 'Joutje Mengko', periode: '1986 – 1994', keterangan: 'Hukum Tua Terpilih' },
      { nama: 'Corlien Mekel', periode: '1994 – 2003', keterangan: 'Hukum Tua Terpilih' },
      { nama: 'Joutje Mengko', periode: '2003 – 2008', keterangan: 'Masa pemekaran Desa Watudambo & Watudambo Dua (2008)' },
      { nama: 'Frans Longdong', periode: '2008 – 2009', keterangan: 'Pejabat Hukum Tua' },
      { nama: 'Maxmillian Lemempouw', periode: 'Januari – Maret 2010', keterangan: 'Pejabat Hukum Tua' },
      { nama: 'Maxi Herman Mawuntu', periode: '2010 – 2016', keterangan: 'Hukum Tua Terpilih' },
      { nama: 'Herman Mengko', periode: 'Maret 2016 – 2026', keterangan: 'Pejabat Hukum Tua' },
      { nama: 'Asia Dano, SE', periode: 'Sekarang', keterangan: 'Hukum Tua Desa Watudambo' }
    ],
    visi: `“Terwujudnya Desa Watudambo yang Mandiri, Maju, Sejahtera, Berbudaya, dan Berlandaskan Pelayanan Pemerintahan yang Transparan serta Gotong Royong.”`,
    misi: [
      'Meningkatkan kualitas tata kelola pemerintahan desa yang bersih, transparan, akuntabel, dan responsif dalam pelayanan administrasi publik.',
      'Mempercepat pemerataan pembangunan infrastruktur dasar di seluruh wilayah Jaga 1 hingga Jaga 11 guna menunjang mobilitas ekonomi warga.',
      'Memberdayakan potensi ekonomi lokal di bidang pertanian, perkebunan, peternakan BUMDes, perikanan tangkap, dan UMKM masyarakat.',
      'Memperkuat ketahanan sosial, kesehatan masyarakat, pendidikan generasi muda, serta menjaga kerukunan dan keamanan lingkungan desa.'
    ],
    potensiPengantar: `Sebagian besar penduduk Desa Watudambo bermata pencaharian di sektor pertanian, perkebunan, dan kelautan. Kondisi geografis Desa Watudambo yang merupakan satu-satunya desa pesisir di Kecamatan Kauditan dengan bentang alam dari dataran pantai hingga perbukitan (ketinggian 0–300 mdpl) memberikan keunggulan komparatif pada hasil bumi dan sumber daya laut.`,
    potensi: [
      {
        id: 'pertanian',
        kategori: 'Potensi Fisik • Pertanian & Perkebunan',
        judul: 'Komoditas Kelapa, Pala & Ketahanan Pangan Jagung',
        keterangan: 'Iklim tropis mendukung perkebunan kelapa dan pala sebagai hasil unggulan warga. Melalui Dana Desa 2025, disalurkan bibit jagung senilai Rp45.000.000,- kepada kelompok tani aktif serta pembersihan saluran irigasi desa.',
        foto: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=800&q=80'
      },
      {
        id: 'peternakan',
        kategori: 'Potensi Fisik • Peternakan BUMDes',
        judul: 'Usaha Ayam Petelur BUMDes Watudambo',
        keterangan: 'Sektor peternakan dikembangkan melalui alokasi program ketahanan pangan desa berupa usaha ternak ayam petelur sebesar Rp109.108.050,- yang dikelola langsung oleh BUMDes.',
        foto: 'https://images.unsplash.com/photo-1548550023-2bdb3c5beed7?auto=format&fit=crop&w=800&q=80'
      },
      {
        id: 'kelautan',
        kategori: 'Potensi Fisik • Kelautan & Perikanan',
        judul: 'Perikanan Tangkap Kawasan Pesisir Laut Maluku',
        keterangan: 'Memiliki wilayah pantai di bagian selatan desa yang berbatasan langsung dengan Laut Maluku. Hasil tangkapan nelayan dipasarkan untuk kebutuhan lokal maupun pasar Kota Bitung.',
        foto: 'https://images.unsplash.com/photo-1534951009808-766178b47a4f?auto=format&fit=crop&w=800&q=80'
      },
      {
        id: 'ekonomi',
        kategori: 'Potensi Ekonomi',
        judul: 'UMKM Lokal & Pengolahan Hasil Bumi',
        keterangan: 'Pertumbuhan usaha mikro masyarakat meliputi pengolahan hasil kebun, kuliner tradisional, perdagangan lokal, serta jasa penunjang ekonomi antar-Jaga.',
        foto: 'https://images.unsplash.com/photo-1556740758-90de374c12ad?auto=format&fit=crop&w=800&q=80'
      },
      {
        id: 'sosial',
        kategori: 'Potensi Sosial',
        judul: 'Budaya Mapalus & Keberagaman Masyarakat',
        keterangan: 'Kehidupan sosial warga yang harmonis lintas generasi dengan 4 denominasi gereja dan 2 masjid, aktifnya Posyandu, kepemudaan, serta tradisi gotong royong Mapalus di seluruh 11 Jaga.',
        foto: 'https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=800&q=80'
      }
    ]
  },
  kependudukan: {
    deskripsi: 'Desa Watudambo memiliki komposisi dan karakteristik penduduk yang beragam. Berdasarkan data desa yang tercatat sampai bulan November 2026, Desa Watudambo memiliki penduduk 2.309 jiwa dengan mata pencaharian masyarakat terdiri dari Petani, Buruh Tani, Nelayan, PNS, Pegawai Swasta, dan Peternak.',
    periode: 'Bulan November 2026',
    lastUpdated: 'November 2026 (Data Resmi Desa)',
    mutasiPenduduk: [
      { awal: '1. Jumlah KK : 694', peristiwa: 'Lahir', laki: '-', perempuan: '-', akhir: 'Jumlah KK : 694' },
      { awal: '2. Jumlah KK Laki-laki : 581', peristiwa: 'Datang', laki: '-', perempuan: '-', akhir: 'Jumlah KK Laki-laki : 581' },
      { awal: '3. Jumlah KK Perempuan : 114', peristiwa: 'Pindah', laki: '-', perempuan: '-', akhir: 'Jumlah KK Perempuan : 114' },
      { awal: '4. Jumlah Jiwa : 2.310', peristiwa: 'Meninggal', laki: '1', perempuan: '-', akhir: 'Jumlah Jiwa : 2.309' },
      { awal: '5. Jumlah Laki-laki : 1.142', peristiwa: '-', laki: '-', perempuan: '-', akhir: 'Jumlah Laki-laki : 1.141' },
      { awal: '6. Jumlah Perempuan : 1.168', peristiwa: '-', laki: '-', perempuan: '-', akhir: 'Jumlah Perempuan : 1.168' }
    ],
    dataAgama: [
      { agama: 'Islam', laki: 330, perempuan: 325 },
      { agama: 'Kristen', laki: 752, perempuan: 785 },
      { agama: 'Katolik', laki: 55, perempuan: 64 },
      { agama: 'Hindu', laki: 0, perempuan: 0 },
      { agama: 'Buddha', laki: 0, perempuan: 0 },
      { agama: 'Konghucu', laki: 0, perempuan: 0 }
    ],
    narasiAgama: `Di Desa Watudambo terdapat empat denominasi gereja, yaitu Gereja Masehi Injili di Minahasa (GMIM), Gereja Pantekosta di Indonesia (GPdI), Gereja Katolik, dan Gereja Kegerakan Pantekosta, serta dua masjid sebagai tempat peribadatan umat Islam.\n\nSelain berfungsi sebagai tempat pelaksanaan kegiatan peribadatan, gereja dan masjid juga menjadi wadah bagi masyarakat dalam melaksanakan berbagai kegiatan keagamaan dan kemasyarakatan yang memperkuat interaksi sosial dan kerukunan antarwarga.`,
    tempatIbadah: [
      { nama: 'Gereja GMIM Baitani Watudambo', jenis: 'Gereja GMIM', foto: '' },
      { nama: 'Gereja Katolik Stasi Hati Kudus Yesus Watudambo', jenis: 'Gereja Katolik', foto: '' },
      { nama: 'Gereja GPdI Gideon Watudambo', jenis: 'Gereja GPdI', foto: '' },
      { nama: 'Gereja Kegerakan Pantekosta Watudambo', jenis: 'Gereja Pantekosta', foto: '' },
      { nama: 'Gereja Katolik Watudambo', jenis: 'Gereja Katolik', foto: '' },
      { nama: 'GMIM Bethlehem Pimpin', jenis: 'Gereja GMIM', foto: '' },
      { nama: 'Gereja Pantekosta Kanaan Pimpin', jenis: 'Gereja Pantekosta', foto: '' },
      { nama: 'Masjid Nurul Hikmah Watudambo', jenis: 'Masjid', foto: '' },
      { nama: 'Masjid Al-Hikmah Pimpin', jenis: 'Masjid', foto: '' }
    ],
    tabelSarpras: [
      { kategori: 'Sarana Kesehatan • Posyandu', jumlah: '1 Unit', keterangan: 'Posyandu Watudambo' },
      { kategori: 'Sarana Pendidikan • PAUD', jumlah: '1 Unit', keterangan: 'PAUD Permata Hati Watudambo' },
      { kategori: 'Sarana Pendidikan • Taman Kanak-Kanak (TKK)', jumlah: '2 Unit', keterangan: 'TK GMIM Watudambo & TK GMIM Betlehem Pimpin' },
      { kategori: 'Sarana Pendidikan • Sekolah Dasar (SD)', jumlah: '2 Unit', keterangan: 'SD GMIM 30 Watudambo & SD Katolik St. Paskalis Watudambo' },
      { kategori: 'Sarana Pendidikan • Sekolah Menengah Pertama (SMP)', jumlah: '1 Unit', keterangan: 'SMPN 3 Kauditan Watudambo' }
    ],
    sekolahDanFasilitas: [
      { nama: 'Posyandu Watudambo', jenis: 'Sarana Kesehatan', foto: '' },
      { nama: 'PAUD Permata Hati Watudambo', jenis: 'Pendidikan Anak Usia Dini', foto: '' },
      { nama: 'TK GMIM Watudambo', jenis: 'Taman Kanak-Kanak', foto: '' },
      { nama: 'TK GMIM Betlehem Pimpin', jenis: 'Taman Kanak-Kanak', foto: '' },
      { nama: 'SD GMIM 30 Watudambo', jenis: 'Sekolah Dasar', foto: '' },
      { nama: 'SD Katolik St. Paskalis Watudambo', jenis: 'Sekolah Dasar', foto: '' },
      { nama: 'SMPN 3 Kauditan Watudambo', jenis: 'Sekolah Menengah Pertama', foto: '' }
    ]
  },
  pemerintahan: {
    pimpinanInti: [
      { nama: 'ASIA DANO, SE', jabatan: 'Hukum Tua', badge: 'Pimpinan Desa', foto: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=800&q=80' },
      { nama: 'MICHAEL SAHWATT', jabatan: 'Sekretaris Desa', badge: 'Sekretariat', foto: '' }
    ],
    perangkatLain: [
      { nama: 'OLVIN KALALO', jabatan: 'Kepala Urusan Umum', foto: '' },
      { nama: 'DEVITA JOHANIS', jabatan: 'Kepala Urusan Keuangan', foto: '' },
      { nama: 'MERKY TICOALU', jabatan: 'Kepala Urusan Perencanaan', foto: '' },
      { nama: 'JOHNY ANDRIES', jabatan: 'Staff Kantor', foto: '' },
      { nama: 'STEVY TUMATAR', jabatan: 'Operator Desa', foto: '' }
    ],
    kepalaJaga: [
      { jaga: 'Kepala Jaga 1', nama: 'Deysi Marsy Item', kosong: false, foto: '' },
      { jaga: 'Kepala Jaga 2', nama: 'Jerry Mengko', kosong: false, foto: '' },
      { jaga: 'Kepala Jaga 3', nama: 'Agnes Pandaipot', kosong: false, foto: '' },
      { jaga: 'Kepala Jaga 4', nama: 'Wisye Paruntu', kosong: false, foto: '' },
      { jaga: 'Kepala Jaga 5', nama: 'Murniati Adju', kosong: false, foto: '' },
      { jaga: 'Kepala Jaga 6', nama: 'Meity Wensen', kosong: false, foto: '' },
      { jaga: 'Kepala Jaga 7', nama: 'Nori Rotty', kosong: false, foto: '' },
      { jaga: 'Kepala Jaga 8', nama: 'Mersy Pangkerego', kosong: false, foto: '' },
      { jaga: 'Kepala Jaga 9', nama: 'Dalam Proses Pengisian', kosong: true, foto: '' },
      { jaga: 'Kepala Jaga 10', nama: 'Suharto Bidure', kosong: false, foto: '' },
      { jaga: 'Kepala Jaga 11', nama: 'Darna Tumei', kosong: false, foto: '' }
    ]
  },
  berita: [
    {
      id: 0,
      featured: true,
      kategori: 'pengumuman',
      label: 'Pengumuman Resmi',
      tanggal: 'Pelaksanaan: 7 Desember • Kantor Desa Watudambo',
      judul: 'Pengumuman Pemilihan Calon Hukum Tua Desa Watudambo',
      ringkasan: 'Diberitahukan kepada seluruh masyarakat Desa Watudambo (Jaga 1 – Jaga 11) bahwa Pemilihan Calon Hukum Tua dilaksanakan pada 7 Desember di Kantor Desa Watudambo dengan 3 calon resmi: 1. David Royke Ticoalu, 2. Ferdi Malonda, 3. Jerry Royke Mengko.',
      konten: `Pemerintah Desa Watudambo bersama Panitia Pemilihan Hukum Tua mengumumkan pelaksanaan pemungutan suara Pemilihan Calon Hukum Tua Desa Watudambo.\n\n• Tanggal Pelaksanaan: 7 Desember\n• Lokasi Tempat Pemungutan Suara: Kantor Desa Watudambo\n\nDaftar Calon Hukum Tua Desa Watudambo:\n1. David Royke Ticoalu\n2. Ferdi Malonda\n3. Jerry Royke Mengko\n\nDihimbau kepada seluruh masyarakat Desa Watudambo yang terdaftar sebagai pemilih agar hadir tepat waktu dan menjaga ketertiban bersama.`
    },
    {
      id: 1,
      featured: false,
      kategori: 'berita',
      label: 'Berita Desa',
      tanggal: '24 November 2026 • Pemerintahan & Pembangunan',
      judul: 'Kerja Bakti Massal Pembersihan Drainase & Jalan Lingkungan Jaga 1–11',
      ringkasan: 'Pemerintah Desa bersama seluruh Kepala Jaga dan warga melaksanakan kerja bakti serentak menjaga kebersihan lingkungan menghadapi musim penghujan.',
      konten: `Dalam rangka menjaga kebersihan lingkungan serta mengantisipasi genangan air saat musim penghujan, Pemerintah Desa Watudambo menggerakkan kegiatan kerja bakti massal di seluruh wilayah Jaga 1 sampai Jaga 11.`
    },
    {
      id: 2,
      featured: false,
      kategori: 'berita',
      label: 'Berita Desa',
      tanggal: '18 November 2026 • Pelayanan Kesehatan',
      judul: 'Pelayanan Posyandu Balita dan Pemeriksaan Kesehatan Lansia Rutin',
      ringkasan: 'Kader Posyandu Desa Watudambo menggelar pemeriksaan kesehatan rutin, pemberian vitamin, dan edukasi gizi keluarga di Balai Desa.',
      konten: `Kader Posyandu Desa Watudambo bekerja sama dengan tenaga kesehatan puskesmas melaksanakan layanan kesehatan terpadu bagi ibu hamil, balita, dan warga lanjut usia (lansia).`
    }
  ],
  kkt: [
    {
      key: 'inti',
      title: 'Pengurus Inti Posko',
      subtitle: 'Pimpinan dan koordinator utama pelaksanaan KKT UNSRAT 150 di Desa Watudambo',
      members: [
        { nama: 'Maykel Dewantara Kalengkongan', peran: 'Koordinator Posko', fakultas: 'Universitas Sam Ratulangi', foto: '' },
        { nama: 'Ernest Emmanuel', peran: 'Sekretaris Posko', fakultas: 'Universitas Sam Ratulangi', foto: '' },
        { nama: 'Tesa Marsela Br Sinulingga', peran: 'Bendahara Posko', fakultas: 'Universitas Sam Ratulangi', foto: '' }
      ]
    },
    {
      key: 'humas',
      title: 'Divisi Humas',
      subtitle: 'Hubungan masyarakat, komunikasi kelembagaan desa, dan koordinasi eksternal',
      members: [
        { nama: 'Yufita Pricilia Wuisan', peran: 'Anggota Divisi Humas', fakultas: 'Fakultas Pertanian', foto: '' },
        { nama: 'Athalia Larenggam', peran: 'Anggota Divisi Humas', fakultas: 'Fakultas Matematika dan Ilmu Pengetahuan Alam', foto: '' },
        { nama: 'Ravael Junior Tanda', peran: 'Anggota Divisi Humas', fakultas: 'Fakultas Ekonomi dan Bisnis', foto: '' }
      ]
    },
    {
      key: 'pdd',
      title: 'Divisi PDD (Publikasi, Dekorasi, dan Dokumentasi)',
      subtitle: 'Dokumentasi kegiatan, publikasi media informasi, dan desain visual',
      members: [
        { nama: 'Virjinia Fristi Oping', peran: 'Anggota Divisi PDD', fakultas: 'Fakultas Pertanian', foto: '' },
        { nama: 'Irsya Afini Paputungan', peran: 'Anggota Divisi PDD', fakultas: 'Fakultas Matematika dan Ilmu Pengetahuan Alam', foto: '' },
        { nama: 'Selly Sintiya A. Susanto', peran: 'Anggota Divisi PDD', fakultas: 'Fakultas Kesehatan Masyarakat', foto: '' },
        { nama: 'Kevin Yizreel Itaar', peran: 'Anggota Divisi PDD', fakultas: 'Fakultas Ekonomi dan Bisnis', foto: '' }
      ]
    },
    {
      key: 'pelaporan',
      title: 'Divisi Pelaporan',
      subtitle: 'Penyusunan administrasi, evaluasi capaian, dan laporan akhir pengabdian',
      members: [
        { nama: 'Anisa Rahmah Aulia Isini', peran: 'Anggota Divisi Pelaporan', fakultas: 'Fakultas Ekonomi dan Bisnis', foto: '' },
        { nama: 'Irma Erviantika', peran: 'Anggota Divisi Pelaporan', fakultas: 'Fakultas Ekonomi dan Bisnis', foto: '' },
        { nama: 'Esthefine Shalomita Kaloke', peran: 'Anggota Divisi Pelaporan', fakultas: 'Fakultas Matematika dan Ilmu Pengetahuan Alam', foto: '' },
        { nama: 'Alfa Healthman Ramoy Mumu', peran: 'Anggota Divisi Pelaporan', fakultas: 'Fakultas Ilmu Sosial dan Politik', foto: '' }
      ]
    },
    {
      key: 'program',
      title: 'Divisi Program',
      subtitle: 'Perencanaan dan implementasi program kerja pemberdayaan masyarakat desa',
      members: [
        { nama: 'Jeanette Theresia Greity Korengkeng', peran: 'Anggota Divisi Program', fakultas: 'Fakultas Ekonomi dan Bisnis', foto: '' },
        { nama: 'Stevani Putri Karisma', peran: 'Anggota Divisi Program', fakultas: 'Fakultas Matematika dan Ilmu Pengetahuan Alam', foto: '' },
        { nama: 'Putra Imanuel Cornelis Mailangkay', peran: 'Anggota Divisi Program', fakultas: 'Fakultas Hukum', foto: '' },
        { nama: 'Theresia Syutriska Pinasang', peran: 'Anggota Divisi Program', fakultas: 'Fakultas Ekonomi dan Bisnis', foto: '' }
      ]
    }
  ],
  kktDokumentasi: [
    {
      judul: 'Penerimaan & Koordinasi Awal Bersama Pemerintah Desa Watudambo',
      tanggal: 'Posko Desa Watudambo',
      keterangan: 'Pertemuan koordinasi program kerja KKT UNSRAT Angkatan 150 bersama Hukum Tua dan Perangkat Desa Watudambo.',
      foto: 'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=800&q=80'
    },
    {
      judul: 'Kerja Bakti & Pembersihan Lingkungan Bersama Warga Jaga 1–11',
      tanggal: 'Desa Watudambo',
      keterangan: 'Kegiatan gotong royong Mapalus bersama masyarakat dan Kepala Jaga dalam menjaga kebersihan fasilitas umum desa.',
      foto: 'https://images.unsplash.com/photo-1559027615-cd4628902d4a?auto=format&fit=crop&w=800&q=80'
    },
    {
      judul: 'Pengembangan Portal Digital & Sistem Pengaduan Desa Watudambo',
      tanggal: 'Kantor Desa Watudambo',
      keterangan: 'Perancangan dan pelatihan pengelolaan website resmi desa serta sistem pengaduan masyarakat berbasis online.',
      foto: 'https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=800&q=80'
    }
  ]
};

let siteContent = JSON.parse(JSON.stringify(DEFAULT_SITE_CONTENT));
let currentNewsCategory = 'all';
let currentKKTFilter = 'all';
let allComplaintsData = [];

// =========================================================================
// SINKRONISASI KONTEN DARI SUPABASE
// =========================================================================
async function loadSiteContentFromSupabase() {
  if (!supabaseClient) return;
  try {
    const { data, error } = await supabaseClient
      .from('konten_website')
      .select('id, data');

    if (error || !data) return;

    data.forEach((row) => {
      if (row.id === 'profil') siteContent.profil = { ...DEFAULT_SITE_CONTENT.profil, ...row.data };
      if (row.id === 'kependudukan') siteContent.kependudukan = { ...DEFAULT_SITE_CONTENT.kependudukan, ...row.data };
      if (row.id === 'pemerintahan') siteContent.pemerintahan = { ...DEFAULT_SITE_CONTENT.pemerintahan, ...row.data };
      if (row.id === 'berita') siteContent.berita = row.data;
      if (row.id === 'kkt') siteContent.kkt = row.data;
      if (row.id === 'kktDokumentasi') siteContent.kktDokumentasi = row.data;
    });
  } catch (err) {
    console.error('Gagal mengambil konten:', err);
  }
}

async function saveSectionToSupabase(sectionId, payloadData) {
  if (!supabaseClient) {
    alert('Supabase belum dikonfigurasi pada script.js');
    return false;
  }
  const { error } = await supabaseClient
    .from('konten_website')
    .upsert({
      id: sectionId,
      data: payloadData,
      updated_at: new Date().toISOString()
    });

  if (error) {
    alert('Gagal menyimpan ke database: ' + error.message);
    return false;
  }
  return true;
}

async function uploadImageToSupabase(file, prefix = 'cms') {
  if (!supabaseClient || !file) return null;
  const ext = file.name.split('.').pop();
  const fileName = `${prefix}-${Date.now()}-${Math.floor(100 + Math.random() * 900)}.${ext}`;

  const { error } = await supabaseClient.storage
    .from('bukti-pengaduan')
    .upload(fileName, file);

  if (error) {
    alert('Gagal mengunggah gambar: ' + error.message);
    return null;
  }

  const { data } = supabaseClient.storage
    .from('bukti-pengaduan')
    .getPublicUrl(fileName);

  return data.publicUrl;
}

// =========================================================================
// RENDER HALAMAN PUBLIK
// =========================================================================
function getProfilePhoto(fotoPath, name, bgHex = '064E3B', colorHex = 'FFFFFF') {
  if (fotoPath && fotoPath.trim() !== '') return fotoPath;
  return `https://ui-avatars.com/api/?name=${encodeURIComponent(name)}&background=${bgHex}&color=${colorHex}&size=200&bold=true`;
}

function getPlacePhoto(fotoPath, title) {
  if (fotoPath && fotoPath.trim() !== '') return fotoPath;
  return `https://placehold.co/600x400/064E3B/FFFFFF?text=${encodeURIComponent(title)}`;
}

function renderAllPublicViews() {
  renderProfilDanPotensi();
  renderKependudukan();
  renderPemerintahan();
  filterNews(currentNewsCategory);
  renderKKT(currentKKTFilter);
  renderKKTDokumentasi();
  if (window.lucide) lucide.createIcons();
}

function renderProfilDanPotensi() {
  const { sejarah, gambaran, riwayatHukumTua, visi, misi, potensiPengantar, potensi } = siteContent.profil;

  const sejarahEl = document.getElementById('render-sejarah-desa');
  const gambaranEl = document.getElementById('render-gambaran-desa');
  const visiEl = document.getElementById('render-visi-desa');
  const pengantarEl = document.getElementById('render-potensi-pengantar');

  if (sejarahEl) sejarahEl.textContent = sejarah || '';
  if (gambaranEl) gambaranEl.textContent = gambaran || '';
  if (visiEl) visiEl.textContent = visi || '';
  if (pengantarEl) pengantarEl.textContent = potensiPengantar || '';

  const htContainer = document.getElementById('render-riwayat-hukum-tua');
  if (htContainer) {
    htContainer.innerHTML = (riwayatHukumTua || [])
      .map((item, idx) => `
        <div class="flex items-start justify-between gap-3 p-3 rounded-xl bg-slate-50 border border-slate-200/80 hover:border-amber-300 transition-colors">
          <div class="flex items-start gap-2.5">
            <span class="w-6 h-6 rounded-md bg-desa-primary text-amber-300 font-heading font-bold text-[11px] flex items-center justify-center shrink-0 mt-0.5">
              ${idx + 1}
            </span>
            <div>
              <p class="font-heading font-bold text-xs sm:text-sm text-slate-900">${item.nama}</p>
              <p class="text-[11px] text-slate-500">${item.keterangan || 'Hukum Tua'}</p>
            </div>
          </div>
          <span class="px-2.5 py-0.5 rounded-md bg-amber-50 text-amber-900 border border-amber-200 text-[11px] font-bold shrink-0">
            ${item.periode}
          </span>
        </div>
      `).join('');
  }

  const misiContainer = document.getElementById('render-misi-desa');
  if (misiContainer) {
    misiContainer.innerHTML = (misi || [])
      .map((item, idx) => `
        <div class="flex items-start gap-3.5 p-4 rounded-xl bg-slate-50 border border-slate-200/70">
          <span class="w-7 h-7 rounded-lg bg-desa-primary text-white font-heading font-bold text-xs flex items-center justify-center shrink-0 mt-0.5">${idx + 1}</span>
          <p class="text-sm text-slate-700 leading-relaxed">${item}</p>
        </div>
      `).join('');
  }

  const potensiGrid = document.getElementById('render-potensi-grid');
  if (potensiGrid) {
    potensiGrid.innerHTML = (potensi || [])
      .map((p) => `
        <div class="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm hover:-translate-y-0.5 transition-all flex flex-col">
          <div class="relative h-52 bg-slate-100 overflow-hidden">
            <img
              src="${getPlacePhoto(p.foto, p.kategori)}"
              onerror="this.src='${getPlacePhoto('', p.kategori)}'"
              alt="${p.judul}"
              class="w-full h-full object-cover"
            />
            <span class="absolute top-3 left-3 px-3 py-1 rounded-lg bg-desa-primary/95 text-amber-300 text-[11px] font-bold uppercase tracking-wider shadow-sm">
              ${p.kategori}
            </span>
          </div>
          <div class="p-6 flex-grow flex flex-col">
            <h4 class="font-heading font-bold text-base sm:text-lg text-slate-900 mb-2">${p.judul}</h4>
            <p class="text-xs sm:text-sm text-slate-600 leading-relaxed">${p.keterangan}</p>
          </div>
        </div>
      `).join('');
  }
}

function renderKependudukan() {
  const kpd = siteContent.kependudukan;
  const deskripsiEl = document.getElementById('render-kependudukan-deskripsi');
  const updatedEl = document.getElementById('render-kependudukan-updated');
  const periodeEl = document.getElementById('render-tabel-penduduk-periode');
  const narasiAgamaEl = document.getElementById('render-narasi-agama');

  if (deskripsiEl) deskripsiEl.textContent = kpd.deskripsi || '';
  if (updatedEl) updatedEl.textContent = kpd.lastUpdated || 'November 2026';
  if (periodeEl) periodeEl.textContent = `Periode: ${kpd.periode || ''}`;
  if (narasiAgamaEl) narasiAgamaEl.textContent = kpd.narasiAgama || '';

  if (kpd.mutasiPenduduk && kpd.mutasiPenduduk[3]) {
    const jiwaMatch = kpd.mutasiPenduduk[3].akhir.match(/[\d.,]+/);
    const heroJiwa = document.getElementById('hero-stat-jiwa');
    if (jiwaMatch && heroJiwa) heroJiwa.textContent = `${jiwaMatch[0]} Jiwa`;
  }
  if (kpd.mutasiPenduduk && kpd.mutasiPenduduk[0]) {
    const kkMatch = kpd.mutasiPenduduk[0].akhir.match(/[\d.,]+/);
    const heroKk = document.getElementById('hero-stat-kk');
    if (kkMatch && heroKk) heroKk.textContent = `${kkMatch[0]} KK`;
  }

  const pendudukBody = document.getElementById('render-tabel-penduduk-body');
  if (pendudukBody) {
    pendudukBody.innerHTML = (kpd.mutasiPenduduk || [])
      .map((row) => `
        <tr class="hover:bg-slate-50">
          <td class="py-3 px-4 font-medium text-slate-800 border-r border-slate-200">${row.awal}</td>
          <td class="py-3 px-4 text-slate-600 border-r border-slate-200">${row.peristiwa}</td>
          <td class="py-3 px-4 text-center text-slate-700 border-r border-slate-200">${row.laki}</td>
          <td class="py-3 px-4 text-center text-slate-700 border-r border-slate-200">${row.perempuan}</td>
          <td class="py-3 px-4 font-bold text-desa-primary">${row.akhir}</td>
        </tr>
      `).join('');
  }

  let totalL = 0;
  let totalP = 0;
  const agamaRows = (kpd.dataAgama || []).map((row, idx) => {
    const l = Number(row.laki) || 0;
    const p = Number(row.perempuan) || 0;
    totalL += l;
    totalP += p;
    const jml = l + p;
    return `
      <tr class="hover:bg-slate-50">
        <td class="py-2.5 px-4 text-slate-500">${idx + 1}</td>
        <td class="py-2.5 px-4 font-semibold text-slate-800">${row.agama}</td>
        <td class="py-2.5 px-4 text-center text-slate-700">${l === 0 ? '-' : l}</td>
        <td class="py-2.5 px-4 text-center text-slate-700">${p === 0 ? '-' : p}</td>
        <td class="py-2.5 px-4 text-center font-bold text-slate-900">${jml === 0 ? '-' : jml}</td>
      </tr>
    `;
  }).join('');

  const agamaBody = document.getElementById('render-tabel-agama-body');
  if (agamaBody) {
    agamaBody.innerHTML = agamaRows + `
      <tr class="bg-emerald-50 font-bold text-desa-primary border-t-2 border-emerald-200">
        <td colspan="2" class="py-3 px-4 uppercase">Jumlah Total</td>
        <td class="py-3 px-4 text-center">${totalL}</td>
        <td class="py-3 px-4 text-center">${totalP}</td>
        <td class="py-3 px-4 text-center">${totalL + totalP}</td>
      </tr>
    `;
  }

  const ibadahGrid = document.getElementById('render-galeri-ibadah');
  if (ibadahGrid) {
    ibadahGrid.innerHTML = (kpd.tempatIbadah || [])
      .map((item) => `
        <div class="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-xs hover:border-desa-primary/60 transition-all">
          <div class="h-36 bg-slate-100 overflow-hidden">
            <img src="${getPlacePhoto(item.foto, item.nama)}" onerror="this.src='${getPlacePhoto('', item.nama)}'" alt="${item.nama}" class="w-full h-full object-cover" />
          </div>
          <div class="p-3.5">
            <span class="inline-block px-2 py-0.5 rounded bg-emerald-50 text-desa-primary text-[10px] font-bold uppercase mb-1">${item.jenis}</span>
            <h4 class="font-heading font-bold text-xs sm:text-sm text-slate-900 leading-snug">${item.nama}</h4>
          </div>
        </div>
      `).join('');
  }

  const sarprasBody = document.getElementById('render-tabel-sarpras-body');
  if (sarprasBody) {
    sarprasBody.innerHTML = (kpd.tabelSarpras || [])
      .map((row, idx) => `
        <tr class="hover:bg-slate-50">
          <td class="py-3 px-4 text-slate-500">${idx + 1}</td>
          <td class="py-3 px-4 font-semibold text-slate-800">${row.kategori}</td>
          <td class="py-3 px-4 text-center font-bold text-desa-primary">${row.jumlah}</td>
          <td class="py-3 px-4 text-slate-600">${row.keterangan}</td>
        </tr>
      `).join('');
  }

  const sekolahGrid = document.getElementById('render-galeri-sekolah');
  if (sekolahGrid) {
    sekolahGrid.innerHTML = (kpd.sekolahDanFasilitas || [])
      .map((item) => `
        <div class="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-xs hover:border-amber-400 transition-all">
          <div class="h-40 bg-slate-100 overflow-hidden">
            <img src="${getPlacePhoto(item.foto, item.nama)}" onerror="this.src='${getPlacePhoto('', item.nama)}'" alt="${item.nama}" class="w-full h-full object-cover" />
          </div>
          <div class="p-4">
            <span class="inline-block px-2 py-0.5 rounded bg-amber-50 text-amber-800 border border-amber-200 text-[10px] font-bold uppercase mb-1">${item.jenis}</span>
            <h4 class="font-heading font-bold text-xs sm:text-sm text-slate-900 leading-snug">${item.nama}</h4>
          </div>
        </div>
      `).join('');
  }
}

function renderPemerintahan() {
  const { pimpinanInti, perangkatLain, kepalaJaga } = siteContent.pemerintahan;

  const hukumTua = pimpinanInti[0];
  if (hukumTua) {
    const namaAtas = document.getElementById('sambutan-hukum-tua-nama');
    const namaBawah = document.getElementById('sambutan-hukum-tua-nama-bawah');
    const fotoEl = document.getElementById('sambutan-hukum-tua-foto');
    if (namaAtas) namaAtas.textContent = hukumTua.nama;
    if (namaBawah) namaBawah.textContent = hukumTua.nama;
    if (fotoEl && hukumTua.foto) fotoEl.src = hukumTua.foto;
  }

  const gridInti = document.getElementById('grid-pimpinan-inti');
  if (gridInti) {
    gridInti.innerHTML = pimpinanInti
      .map((item) => `
        <div class="flex items-center gap-4 p-5 rounded-2xl bg-emerald-50/60 border border-emerald-200/90 shadow-xs hover:-translate-y-0.5 transition-all">
          <img src="${getProfilePhoto(item.foto, item.nama, '064E3B', 'FBBF24')}" onerror="this.src='${getProfilePhoto('', item.nama, '064E3B', 'FBBF24')}'" alt="${item.nama}" class="w-16 h-16 rounded-2xl object-cover object-top shrink-0 border-2 border-white shadow-sm" />
          <div>
            <span class="inline-block px-2.5 py-0.5 rounded-md bg-desa-primary text-amber-300 text-[11px] font-bold uppercase tracking-wider mb-1">${item.jabatan}</span>
            <h4 class="font-heading font-bold text-base sm:text-lg text-slate-900">${item.nama}</h4>
            <p class="text-xs text-slate-500 mt-0.5">${item.badge || 'Perangkat Desa'} • Desa Watudambo</p>
          </div>
        </div>
      `).join('');
  }

  const gridLain = document.getElementById('grid-perangkat-lain');
  if (gridLain) {
    gridLain.innerHTML = perangkatLain
      .map((item) => `
        <div class="p-4 rounded-2xl bg-white border border-slate-200 hover:border-desa-primary/50 hover:-translate-y-0.5 transition-all text-center shadow-xs">
          <img src="${getProfilePhoto(item.foto, item.nama, '0F172A', 'FFFFFF')}" onerror="this.src='${getProfilePhoto('', item.nama, '0F172A', 'FFFFFF')}'" alt="${item.nama}" class="w-16 h-16 rounded-full object-cover object-top mx-auto mb-3 border border-slate-200" />
          <span class="block text-[11px] font-semibold text-desa-primary uppercase tracking-wide">${item.jabatan}</span>
          <h4 class="font-heading font-bold text-sm text-slate-900 mt-1">${item.nama}</h4>
        </div>
      `).join('');
  }

  const gridJaga = document.getElementById('grid-kepala-jaga');
  if (gridJaga) {
    gridJaga.innerHTML = kepalaJaga
      .map((item) => {
        if (item.kosong) {
          return `
            <div class="p-4 rounded-2xl bg-slate-50/70 border-2 border-dashed border-slate-300 flex items-center gap-3.5">
              <div class="w-12 h-12 rounded-xl bg-slate-200/80 text-slate-400 flex items-center justify-center shrink-0">
                <i data-lucide="user-plus" class="w-5 h-5"></i>
              </div>
              <div>
                <span class="inline-block px-2 py-0.5 rounded bg-slate-200 text-slate-600 text-[10px] font-bold uppercase">${item.jaga}</span>
                <h4 class="font-heading font-semibold text-sm text-slate-400 italic mt-1">${item.nama}</h4>
              </div>
            </div>
          `;
        }
        return `
          <div class="p-4 rounded-2xl bg-white border border-slate-200 hover:border-amber-400 hover:-translate-y-0.5 transition-all flex items-center gap-3.5 shadow-xs">
            <img src="${getProfilePhoto(item.foto, item.nama, 'F8FAFC', '064E3B')}" onerror="this.src='${getProfilePhoto('', item.nama, 'F8FAFC', '064E3B')}'" alt="${item.nama}" class="w-12 h-12 rounded-xl object-cover object-top border border-slate-200 shrink-0" />
            <div class="min-w-0">
              <span class="inline-block px-2 py-0.5 rounded bg-amber-50 text-amber-800 border border-amber-200/70 text-[10px] font-bold uppercase">${item.jaga}</span>
              <h4 class="font-heading font-bold text-sm text-slate-900 mt-1 truncate" title="${item.nama}">${item.nama}</h4>
            </div>
          </div>
        `;
      }).join('');
  }
}

function filterGovTab(tab) {
  document.querySelectorAll('.gov-tab').forEach((btn) => {
    btn.classList.remove('bg-desa-primary', 'text-white', 'font-semibold', 'shadow-sm');
    btn.classList.add('text-slate-600', 'font-medium');
  });
  const activeBtn = document.getElementById(`gov-tab-${tab}`);
  if (activeBtn) {
    activeBtn.classList.add('bg-desa-primary', 'text-white', 'font-semibold', 'shadow-sm');
    activeBtn.classList.remove('text-slate-600', 'font-medium');
  }

  document.getElementById('section-perangkat')?.classList.toggle('hidden', tab === 'jaga');
  document.getElementById('section-jaga')?.classList.toggle('hidden', tab === 'perangkat');
}

function filterNews(category) {
  currentNewsCategory = category;
  document.querySelectorAll('.news-tab').forEach((btn) => {
    btn.classList.remove('bg-desa-primary', 'text-white', 'font-semibold');
    btn.classList.add('text-slate-600', 'font-medium');
  });
  const activeBtn = document.getElementById(`news-tab-${category}`);
  if (activeBtn) {
    activeBtn.classList.add('bg-desa-primary', 'text-white', 'font-semibold');
    activeBtn.classList.remove('text-slate-600', 'font-medium');
  }

  const featuredItem = siteContent.berita.find((b) => b.featured);
  const featuredWrapper = document.getElementById('featured-announcement-wrapper');

  if (featuredWrapper) {
    if (featuredItem && (category === 'all' || category === featuredItem.kategori)) {
      featuredWrapper.innerHTML = `
        <div class="bg-white rounded-2xl border-2 border-amber-400/80 shadow-sm overflow-hidden">
          <div class="bg-gradient-to-r from-desa-primary to-emerald-800 px-6 py-4 flex flex-wrap items-center justify-between gap-3 text-white">
            <div class="flex items-center gap-2.5">
              <span class="px-2.5 py-1 rounded-md bg-amber-500 text-slate-950 text-xs font-extrabold uppercase tracking-wider">
                ${featuredItem.label}
              </span>
              <span class="text-xs sm:text-sm text-emerald-100 font-medium">${featuredItem.tanggal}</span>
            </div>
          </div>
          <div class="p-6 sm:p-8">
            <h3 class="font-heading text-xl sm:text-2xl font-bold text-slate-900">${featuredItem.judul}</h3>
            <p class="mt-2.5 text-sm sm:text-base text-slate-600 leading-relaxed">${featuredItem.ringkasan}</p>
            <div class="mt-6 pt-5 border-t border-slate-100 flex justify-end">
              <button onclick="openNewsModal(${featuredItem.id})" class="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-desa-primary hover:text-emerald-700 cursor-pointer">
                <span>Lihat Detail Pengumuman</span>
                <i data-lucide="arrow-up-right" class="w-4 h-4"></i>
              </button>
            </div>
          </div>
        </div>
      `;
    } else {
      featuredWrapper.innerHTML = '';
    }
  }

  const regularNews = siteContent.berita.filter((item) => !item.featured && (category === 'all' || item.kategori === category));
  const gridBerita = document.getElementById('grid-berita');
  if (gridBerita) {
    gridBerita.innerHTML = regularNews
      .map((item) => `
        <article class="bg-desa-surface rounded-2xl border border-slate-200 p-6 flex flex-col justify-between hover:border-desa-primary/50 hover:-translate-y-0.5 transition-all shadow-xs">
          <div>
            <div class="flex items-center justify-between gap-2 mb-3">
              <span class="px-2.5 py-0.5 rounded-md text-[11px] font-bold uppercase ${item.kategori === 'pengumuman' ? 'bg-amber-50 text-amber-800 border border-amber-200' : 'bg-emerald-50 text-desa-primary border border-emerald-200'}">
                ${item.label}
              </span>
            </div>
            <p class="text-xs text-slate-400 mb-2">${item.tanggal}</p>
            <h3 class="font-heading font-bold text-base sm:text-lg text-slate-900 leading-snug mb-2.5">${item.judul}</h3>
            <p class="text-xs sm:text-sm text-slate-600 leading-relaxed">${item.ringkasan}</p>
          </div>
          <div class="mt-5 pt-4 border-t border-slate-200/70">
            <button onclick="openNewsModal(${item.id})" class="inline-flex items-center gap-1.5 text-xs font-semibold text-desa-primary hover:text-emerald-700 cursor-pointer">
              <span>Baca Selengkapnya</span>
              <i data-lucide="arrow-right" class="w-3.5 h-3.5"></i>
            </button>
          </div>
        </article>
      `).join('');
  }
  if (window.lucide) lucide.createIcons();
}

function openNewsModal(id) {
  const item = siteContent.berita.find((b) => b.id === id);
  if (!item) return;
  document.getElementById('modal-news-category').textContent = item.label;
  document.getElementById('modal-news-date').textContent = item.tanggal;
  document.getElementById('modal-news-title').textContent = item.judul;
  document.getElementById('modal-news-body').textContent = item.konten;
  document.getElementById('news-modal').classList.remove('hidden');
  if (window.lucide) lucide.createIcons();
}

function closeNewsModal() {
  document.getElementById('news-modal').classList.add('hidden');
}

function renderKKT(filterKey) {
  currentKKTFilter = filterKey;
  document.querySelectorAll('.kkt-tab').forEach((btn) => {
    btn.classList.remove('bg-desa-primary', 'text-white', 'font-semibold', 'shadow-sm');
    btn.classList.add('bg-white', 'text-slate-700', 'font-medium', 'border', 'border-slate-200');
  });
  const activeTab = document.getElementById(`kkt-tab-${filterKey}`);
  if (activeTab) {
    activeTab.classList.add('bg-desa-primary', 'text-white', 'font-semibold', 'shadow-sm');
    activeTab.classList.remove('bg-white', 'text-slate-700', 'font-medium', 'border', 'border-slate-200');
  }

  const totalMembers = siteContent.kkt.reduce((acc, g) => acc + g.members.length, 0);
  const subEl = document.getElementById('kkt-total-subtitle');
  if (subEl) subEl.textContent = `Total ${totalMembers} Mahasiswa lintas fakultas Universitas Sam Ratulangi`;

  const groupsToRender = filterKey === 'all' ? siteContent.kkt : siteContent.kkt.filter((g) => g.key === filterKey);
  const container = document.getElementById('kkt-content-container');
  if (container) {
    container.innerHTML = groupsToRender
      .map((group) => `
        <div>
          <div class="mb-5">
            <h3 class="font-heading text-lg sm:text-xl font-bold text-slate-900 flex items-center gap-2.5">
              <span class="w-2.5 h-2.5 rounded-full bg-amber-500"></span>
              <span>${group.title}</span>
            </h3>
            <p class="text-xs sm:text-sm text-slate-500 mt-1">${group.subtitle}</p>
          </div>
          <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            ${group.members.map((m) => `
              <div class="bg-white rounded-2xl p-5 border border-slate-200 hover:border-desa-primary/60 hover:-translate-y-0.5 transition-all shadow-xs flex flex-col justify-between">
                <div>
                  <div class="flex items-center gap-3.5 mb-3.5">
                    <img src="${getProfilePhoto(m.foto, m.nama, group.key === 'inti' ? '064E3B' : '0F172A', group.key === 'inti' ? 'FBBF24' : 'FFFFFF')}" onerror="this.src='${getProfilePhoto('', m.nama, group.key === 'inti' ? '064E3B' : '0F172A', group.key === 'inti' ? 'FBBF24' : 'FFFFFF')}'" alt="${m.nama}" class="w-14 h-14 rounded-xl object-cover object-top shrink-0 border border-slate-200" />
                    <span class="px-2.5 py-1 rounded-lg text-[10px] font-bold uppercase tracking-wider ${group.key === 'inti' ? 'bg-amber-100 text-amber-900' : 'bg-emerald-50 text-desa-primary'}">
                      ${m.peran}
                    </span>
                  </div>
                  <h4 class="font-heading font-bold text-sm sm:text-base text-slate-900 leading-snug">${m.nama}</h4>
                </div>
                <div class="mt-4 pt-3 border-t border-slate-100 flex items-start gap-2 text-xs text-slate-500">
                  <i data-lucide="building-2" class="w-3.5 h-3.5 text-amber-600 shrink-0 mt-0.5"></i>
                  <span>${m.fakultas}</span>
                </div>
              </div>
            `).join('')}
          </div>
        </div>
      `).join('');
  }
  if (window.lucide) lucide.createIcons();
}

function renderKKTDokumentasi() {
  const dokGrid = document.getElementById('kkt-dokumentasi-grid');
  if (dokGrid) {
    dokGrid.innerHTML = (siteContent.kktDokumentasi || [])
      .map((dok) => `
        <div class="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-xs hover:-translate-y-0.5 transition-all flex flex-col">
          <div class="h-52 bg-slate-100 overflow-hidden">
            <img src="${getPlacePhoto(dok.foto, dok.judul)}" onerror="this.src='${getPlacePhoto('', dok.judul)}'" alt="${dok.judul}" class="w-full h-full object-cover" />
          </div>
          <div class="p-5 flex-grow flex flex-col">
            <span class="text-[11px] font-bold text-amber-700 uppercase tracking-wider mb-1">${dok.tanggal || 'KKT UNSRAT 150'}</span>
            <h4 class="font-heading font-bold text-base text-slate-900 mb-2">${dok.judul}</h4>
            <p class="text-xs sm:text-sm text-slate-600 leading-relaxed">${dok.keterangan}</p>
          </div>
        </div>
      `).join('');
  }
}

// =========================================================================
// NAVIGATION & VIEW SWITCHING
// =========================================================================
function switchMainView(view, sectionId = null) {
  const viewDesa = document.getElementById('view-desa');
  const viewKKT = document.getElementById('view-kkt');
  const viewAdmin = document.getElementById('view-admin');
  const btnKKTDesktop = document.getElementById('btn-kkt-desktop');

  viewDesa?.classList.add('hidden');
  viewKKT?.classList.add('hidden');
  viewAdmin?.classList.add('hidden');
  btnKKTDesktop?.classList.remove('ring-2', 'ring-amber-400');

  if (view === 'kkt') {
    viewKKT?.classList.remove('hidden');
    btnKKTDesktop?.classList.add('ring-2', 'ring-amber-400');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  } else if (view === 'admin') {
    viewAdmin?.classList.remove('hidden');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  } else {
    viewDesa?.classList.remove('hidden');
    if (sectionId) {
      setTimeout(() => {
        const target = document.getElementById(sectionId);
        if (target) target.scrollIntoView({ behavior: 'smooth' });
      }, 50);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }
  if (window.lucide) lucide.createIcons();
}

function toggleMobileMenu() {
  document.getElementById('mobile-menu')?.classList.toggle('hidden');
  document.getElementById('menu-icon-open')?.classList.toggle('hidden');
  document.getElementById('menu-icon-close')?.classList.toggle('hidden');
}

function closeMobileMenu() {
  document.getElementById('mobile-menu')?.classList.add('hidden');
  document.getElementById('menu-icon-open')?.classList.remove('hidden');
  document.getElementById('menu-icon-close')?.classList.add('hidden');
}

function updateFileNamePreview(input) {
  const previewEl = document.getElementById('file-name-preview');
  if (!previewEl) return;
  if (input.files && input.files.length > 0) {
    previewEl.textContent = input.files[0].name;
    previewEl.classList.remove('text-slate-500');
    previewEl.classList.add('text-desa-primary', 'font-medium');
  } else {
    previewEl.textContent = 'Pilih file foto bukti (JPG, PNG, maks. 5MB)...';
    previewEl.classList.add('text-slate-500');
    previewEl.classList.remove('text-desa-primary', 'font-medium');
  }
}

// =========================================================================
// PENGADUAN WARGA -> SUPABASE
// =========================================================================
async function handleComplaintSubmit(event) {
  event.preventDefault();
  if (!supabaseClient) {
    alert('Konfigurasi Supabase belum diisi pada file script.js.');
    return;
  }

  const btnSubmit = document.getElementById('btn-submit-pengaduan');
  const btnText = document.getElementById('btn-submit-text');
  btnSubmit.disabled = true;
  btnText.textContent = 'Mengirim Laporan...';

  try {
    const nama = document.getElementById('pelapor-nama').value.trim();
    const wa = document.getElementById('pelapor-wa').value.trim();
    const jaga = document.getElementById('pelapor-jaga').value;
    const kategori = document.getElementById('pelapor-kategori').value;
    const isi = document.getElementById('pelapor-isi').value.trim();
    const fileInput = document.getElementById('pelapor-foto');

    const randomNum = Math.floor(100 + Math.random() * 900);
    const ticketCode = `#WTD-2026-${randomNum}`;
    let publicFotoUrl = null;

    if (fileInput.files && fileInput.files.length > 0) {
      publicFotoUrl = await uploadImageToSupabase(fileInput.files[0], 'pengaduan');
    }

    const { error: insertError } = await supabaseClient
      .from('pengaduan')
      .insert([{
        nomor_tiket: ticketCode,
        nama_pelapor: nama,
        nomor_wa: wa,
        asal_jaga: jaga,
        kategori: kategori,
        isi_laporan: isi,
        foto_url: publicFotoUrl,
        status: 'Menunggu'
      }]);

    if (insertError) throw insertError;

    document.getElementById('ticket-name').textContent = nama;
    document.getElementById('ticket-number').textContent = ticketCode;
    document.getElementById('complaint-modal').classList.remove('hidden');

    document.getElementById('form-pengaduan').reset();
    updateFileNamePreview(fileInput);
  } catch (err) {
    alert('Gagal mengirim pengaduan: ' + err.message);
  } finally {
    btnSubmit.disabled = false;
    btnText.textContent = 'Kirim Pengaduan';
    if (window.lucide) lucide.createIcons();
  }
}

function closeComplaintModal() {
  document.getElementById('complaint-modal').classList.add('hidden');
}

// =========================================================================
// ADMIN DASHBOARD (SESUAI DENGAN ID & FUNGSI DI INDEX.HTML)
// =========================================================================
async function openAdminPortal() {
  switchMainView('admin');
  if (!supabaseClient) return;

  const { data: { session } } = await supabaseClient.auth.getSession();
  if (session) {
    showAdminDashboard(session.user.email);
  } else {
    document.getElementById('admin-login-box')?.classList.remove('hidden');
    document.getElementById('admin-dashboard-box')?.classList.add('hidden');
  }
}

async function handleAdminLogin(event) {
  event.preventDefault();
  if (!supabaseClient) {
    alert('Konfigurasi Supabase belum diisi di script.js.');
    return;
  }

  const email = document.getElementById('admin-email').value.trim();
  const password = document.getElementById('admin-password').value;
  const errorBox = document.getElementById('admin-login-error');
  const btnLogin = document.getElementById('btn-admin-login');

  errorBox?.classList.add('hidden');
  btnLogin.disabled = true;
  btnLogin.textContent = 'Memverifikasi...';

  const { data, error } = await supabaseClient.auth.signInWithPassword({ email, password });

  btnLogin.disabled = false;
  btnLogin.textContent = 'Masuk ke Dashboard';

  if (error) {
    if (errorBox) {
      errorBox.textContent = 'Login gagal: ' + error.message;
      errorBox.classList.remove('hidden');
    }
    return;
  }

  showAdminDashboard(data.user.email);
}

async function handleAdminLogout() {
  if (supabaseClient) await supabaseClient.auth.signOut();
  document.getElementById('admin-dashboard-box')?.classList.add('hidden');
  document.getElementById('admin-login-box')?.classList.remove('hidden');
  document.getElementById('top-admin-label').textContent = 'Login Perangkat Desa';
}

function showAdminDashboard(email) {
  const loggedEmailEl = document.getElementById('admin-logged-email');
  if (loggedEmailEl) loggedEmailEl.textContent = email;

  const topLabel = document.getElementById('top-admin-label');
  if (topLabel) topLabel.textContent = 'Dashboard Admin';

  document.getElementById('admin-login-box')?.classList.add('hidden');
  document.getElementById('admin-dashboard-box')?.classList.remove('hidden');

  switchAdminTab('pengaduan');
  if (window.lucide) lucide.createIcons();
}

function switchAdminTab(tabName) {
  document.querySelectorAll('.admin-nav-btn').forEach((btn) => {
    btn.classList.remove('bg-desa-primary', 'text-white', 'font-semibold', 'shadow-xs');
    btn.classList.add('text-slate-700', 'font-medium');
  });

  const activeTab = document.getElementById(`admin-nav-${tabName}`);
  if (activeTab) {
    activeTab.classList.add('bg-desa-primary', 'text-white', 'font-semibold', 'shadow-xs');
    activeTab.classList.remove('text-slate-700', 'font-medium');
  }

  document.querySelectorAll('.admin-panel').forEach((panel) => panel.classList.add('hidden'));
  const targetPanel = document.getElementById(`admin-panel-${tabName}`);
  if (targetPanel) targetPanel.classList.remove('hidden');

  if (tabName === 'pengaduan') loadComplaintsFromSupabase();
  if (tabName === 'profil') populateAdminProfilForm();
  if (tabName === 'kependudukan') populateAdminKependudukanForm();
  if (tabName === 'pemerintahan') populateAdminPemerintahanForm();
  if (tabName === 'berita') populateAdminBeritaForm();
  if (tabName === 'kkt') populateAdminKKTForm();
  if (window.lucide) lucide.createIcons();
}

// --- TAB 1: PENGADUAN WARGA ---
async function loadComplaintsFromSupabase() {
  if (!supabaseClient) return;
  const tbody = document.getElementById('admin-complaints-tbody');
  if (tbody) {
    tbody.innerHTML = '<tr><td colspan="6" class="py-8 text-center text-slate-500">Memuat data pengaduan...</td></tr>';
  }

  const { data, error } = await supabaseClient
    .from('pengaduan')
    .select('*')
    .order('created_at', { ascending: false });

  if (error) {
    if (tbody) tbody.innerHTML = `<tr><td colspan="6" class="py-8 text-center text-red-600">Error: ${error.message}</td></tr>`;
    return;
  }

  allComplaintsData = data || [];

  document.getElementById('stat-total').textContent = allComplaintsData.length;
  document.getElementById('stat-menunggu').textContent = allComplaintsData.filter((d) => d.status === 'Menunggu').length;
  document.getElementById('stat-diproses').textContent = allComplaintsData.filter((d) => d.status === 'Diproses').length;
  document.getElementById('stat-selesai').textContent = allComplaintsData.filter((d) => d.status === 'Selesai').length;

  renderAdminTable();
}

function renderAdminTable() {
  const tbody = document.getElementById('admin-complaints-tbody');
  if (!tbody) return;

  const statusFilter = document.getElementById('admin-filter-status')?.value || 'all';
  const filtered = statusFilter === 'all'
    ? allComplaintsData
    : allComplaintsData.filter((d) => d.status === statusFilter);

  if (filtered.length === 0) {
    tbody.innerHTML = '<tr><td colspan="6" class="py-8 text-center text-slate-500">Tidak ada data pengaduan untuk ditampilkan.</td></tr>';
    return;
  }

  tbody.innerHTML = filtered.map((item) => {
    const tanggal = new Date(item.created_at).toLocaleDateString('id-ID', {
      day: '2-digit', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit'
    });
    const waClean = (item.nomor_wa || '').replace(/^0/, '62').replace(/[^0-9]/g, '');

    return `
      <tr class="hover:bg-slate-50/80">
        <td class="py-3.5 px-4 align-top whitespace-nowrap">
          <span class="font-mono font-bold text-xs text-desa-primary bg-emerald-50 px-2 py-1 rounded">${item.nomor_tiket}</span>
          <p class="text-[11px] text-slate-400 mt-1">${tanggal}</p>
        </td>
        <td class="py-3.5 px-4 align-top">
          <p class="font-semibold text-slate-900">${item.nama_pelapor}</p>
          <p class="text-xs text-slate-500">${item.asal_jaga}</p>
          <a href="https://wa.me/${waClean}" target="_blank" class="inline-flex items-center gap-1 text-xs text-emerald-700 font-medium hover:underline mt-1">
            <span>WA: ${item.nomor_wa}</span>
          </a>
        </td>
        <td class="py-3.5 px-4 align-top max-w-sm">
          <span class="inline-block px-2 py-0.5 rounded bg-slate-100 text-slate-700 text-[11px] font-semibold mb-1">${item.kategori}</span>
          <p class="text-xs text-slate-700 leading-relaxed whitespace-pre-line">${item.isi_laporan}</p>
        </td>
        <td class="py-3.5 px-4 align-top whitespace-nowrap">
          ${item.foto_url ? `<a href="${item.foto_url}" target="_blank" class="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-amber-50 text-amber-800 border border-amber-200 text-xs font-semibold hover:bg-amber-100">Lihat Foto</a>` : '<span class="text-xs text-slate-400">-</span>'}
        </td>
        <td class="py-3.5 px-4 align-top whitespace-nowrap">
          <select onchange="updateComplaintStatus('${item.id}', this.value)" class="px-2.5 py-1.5 rounded-lg border border-slate-300 text-xs font-semibold bg-white focus:outline-none focus:border-desa-primary">
            <option value="Menunggu" ${item.status === 'Menunggu' ? 'selected' : ''}>Menunggu</option>
            <option value="Diproses" ${item.status === 'Diproses' ? 'selected' : ''}>Diproses</option>
            <option value="Selesai" ${item.status === 'Selesai' ? 'selected' : ''}>Selesai</option>
          </select>
        </td>
        <td class="py-3.5 px-4 align-top text-right whitespace-nowrap">
          <button onclick="deleteComplaint('${item.id}')" class="p-1.5 rounded-lg text-red-600 hover:bg-red-50 transition-colors cursor-pointer" title="Hapus Laporan">
            <i data-lucide="trash-2" class="w-4 h-4"></i>
          </button>
        </td>
      </tr>
    `;
  }).join('');
  if (window.lucide) lucide.createIcons();
}

async function updateComplaintStatus(id, newStatus) {
  if (!supabaseClient) return;
  const { error } = await supabaseClient.from('pengaduan').update({ status: newStatus }).eq('id', id);
  if (error) alert('Gagal memperbarui status: ' + error.message);
  else loadComplaintsFromSupabase();
}

async function deleteComplaint(id) {
  if (!confirm('Hapus laporan pengaduan ini secara permanen?')) return;
  const { error } = await supabaseClient.from('pengaduan').delete().eq('id', id);
  if (error) alert('Gagal menghapus: ' + error.message);
  else loadComplaintsFromSupabase();
}

function exportComplaintsCSV() {
  if (!allComplaintsData.length) {
    alert('Belum ada data pengaduan untuk diexport.');
    return;
  }
  const headers = ['Nomor Tiket', 'Tanggal', 'Nama Pelapor', 'WhatsApp', 'Asal Jaga', 'Kategori', 'Isi Laporan', 'Status', 'URL Foto'];
  const rows = allComplaintsData.map((d) => [
    d.nomor_tiket,
    new Date(d.created_at).toLocaleString('id-ID'),
    `"${(d.nama_pelapor || '').replace(/"/g, '""')}"`,
    d.nomor_wa,
    d.asal_jaga,
    d.kategori,
    `"${(d.isi_laporan || '').replace(/"/g, '""')}"`,
    d.status,
    d.foto_url || ''
  ]);

  const csvContent = 'data:text/csv;charset=utf-8,' + [headers.join(','), ...rows.map((r) => r.join(','))].join('\n');
  const encodedUri = encodeURI(csvContent);
  const link = document.createElement('a');
  link.setAttribute('href', encodedUri);
  link.setAttribute('download', `pengaduan-watudambo-${Date.now()}.csv`);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}

// --- TAB 2: SEJARAH, RIWAYAT HUKUM TUA, VISI MISI & POTENSI ---
function populateAdminProfilForm() {
  const { sejarah, gambaran, riwayatHukumTua, visi, misi, potensiPengantar, potensi } = siteContent.profil;
  document.getElementById('edit-sejarah').value = sejarah || '';
  document.getElementById('edit-gambaran').value = gambaran || '';
  document.getElementById('edit-visi').value = visi || '';
  document.getElementById('edit-misi').value = (misi || []).join('\n');
  document.getElementById('edit-potensi-pengantar').value = potensiPengantar || '';

  const htContainer = document.getElementById('admin-riwayat-ht-list');
  htContainer.innerHTML = (riwayatHukumTua || []).map((ht, idx) => `
    <div class="p-3 rounded-xl bg-white border border-slate-200 space-y-2">
      <div class="flex items-center justify-between gap-2">
        <input type="text" data-ht-nama="${idx}" value="${ht.nama}" placeholder="Nama Hukum Tua" class="flex-grow px-2.5 py-1.5 rounded border border-slate-300 text-xs font-semibold" />
        <button type="button" onclick="removeRiwayatHukumTuaRow(${idx})" class="p-1 text-red-600 hover:bg-red-50 rounded cursor-pointer">
          <i data-lucide="trash-2" class="w-4 h-4"></i>
        </button>
      </div>
      <div class="grid grid-cols-2 gap-2">
        <input type="text" data-ht-periode="${idx}" value="${ht.periode}" placeholder="Periode" class="px-2.5 py-1.5 rounded border border-slate-300 text-xs" />
        <input type="text" data-ht-ket="${idx}" value="${ht.keterangan || ''}" placeholder="Keterangan" class="px-2.5 py-1.5 rounded border border-slate-300 text-xs" />
      </div>
    </div>
  `).join('');

  const potContainer = document.getElementById('admin-potensi-forms');
  potContainer.innerHTML = (potensi || []).map((p, idx) => `
    <div class="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2.5">
      <span class="block text-xs font-bold text-desa-primary uppercase">Kartu #${idx + 1}</span>
      <input type="text" data-pot-kat="${idx}" value="${p.kategori}" placeholder="Kategori" class="w-full px-3 py-1.5 rounded border border-slate-300 text-xs bg-white" />
      <input type="text" data-pot-judul="${idx}" value="${p.judul}" placeholder="Judul Potensi" class="w-full px-3 py-1.5 rounded border border-slate-300 text-xs font-semibold bg-white" />
      <textarea rows="3" data-pot-ket="${idx}" placeholder="Keterangan..." class="w-full px-3 py-1.5 rounded border border-slate-300 text-xs bg-white">${p.keterangan}</textarea>
      <input type="text" id="pot-foto-url-${idx}" data-pot-foto="${idx}" value="${p.foto || ''}" placeholder="URL Foto" class="w-full px-3 py-1.5 rounded border border-slate-300 text-xs bg-white" />
      <input type="file" accept="image/*" onchange="handleAdminInlineUpload(this, 'pot-foto-url-${idx}', 'potensi')" class="text-xs text-slate-600" />
    </div>
  `).join('');
  if (window.lucide) lucide.createIcons();
}

function addRiwayatHukumTuaRow() {
  syncProfilInputsToMemory();
  siteContent.profil.riwayatHukumTua.push({ nama: '', periode: '', keterangan: 'Hukum Tua' });
  populateAdminProfilForm();
}

function removeRiwayatHukumTuaRow(idx) {
  syncProfilInputsToMemory();
  siteContent.profil.riwayatHukumTua.splice(idx, 1);
  populateAdminProfilForm();
}

function syncProfilInputsToMemory() {
  siteContent.profil.sejarah = document.getElementById('edit-sejarah').value;
  siteContent.profil.gambaran = document.getElementById('edit-gambaran').value;
  siteContent.profil.visi = document.getElementById('edit-visi').value;
  siteContent.profil.misi = document.getElementById('edit-misi').value
    .split('\n').map((s) => s.trim()).filter(Boolean);
  siteContent.profil.potensiPengantar = document.getElementById('edit-potensi-pengantar').value;

  const updatedHT = [];
  document.querySelectorAll('[data-ht-nama]').forEach((el) => {
    const idx = el.getAttribute('data-ht-nama');
    updatedHT.push({
      nama: el.value.trim(),
      periode: document.querySelector(`[data-ht-periode="${idx}"]`).value.trim(),
      keterangan: document.querySelector(`[data-ht-ket="${idx}"]`).value.trim()
    });
  });
  siteContent.profil.riwayatHukumTua = updatedHT;

  const updatedPot = [];
  document.querySelectorAll('[data-pot-judul]').forEach((el) => {
    const idx = el.getAttribute('data-pot-judul');
    updatedPot.push({
      id: siteContent.profil.potensi[idx]?.id || `pot-${idx}`,
      kategori: document.querySelector(`[data-pot-kat="${idx}"]`).value.trim(),
      judul: el.value.trim(),
      keterangan: document.querySelector(`[data-pot-ket="${idx}"]`).value.trim(),
      foto: document.querySelector(`[data-pot-foto="${idx}"]`).value.trim()
    });
  });
  siteContent.profil.potensi = updatedPot;
}

async function saveProfilDanPotensi() {
  syncProfilInputsToMemory();
  const ok = await saveSectionToSupabase('profil', siteContent.profil);
  if (ok) {
    renderAllPublicViews();
    alert('Profil Desa, Riwayat Hukum Tua, dan Potensi Unggulan berhasil diperbarui!');
  }
}

// --- TAB 3: KEPENDUDUKAN, IBADAH & SEKOLAH ---
function populateAdminKependudukanForm() {
  const kpd = siteContent.kependudukan;
  document.getElementById('edit-kpd-deskripsi').value = kpd.deskripsi || '';
  document.getElementById('edit-kpd-periode').value = kpd.periode || '';
  document.getElementById('admin-kpd-last-updated').textContent = kpd.lastUpdated || '-';
  document.getElementById('edit-kpd-narasi-agama').value = kpd.narasiAgama || '';

  document.getElementById('admin-kpd-mutasi-list').innerHTML = (kpd.mutasiPenduduk || []).map((row, idx) => `
    <div class="grid grid-cols-1 md:grid-cols-5 gap-2 p-2.5 rounded-xl bg-slate-50 border border-slate-200">
      <input type="text" data-mut-awal="${idx}" value="${row.awal}" class="px-2.5 py-1.5 rounded border border-slate-300 text-xs bg-white" />
      <input type="text" data-mut-peristiwa="${idx}" value="${row.peristiwa}" class="px-2.5 py-1.5 rounded border border-slate-300 text-xs bg-white" />
      <input type="text" data-mut-laki="${idx}" value="${row.laki}" class="px-2.5 py-1.5 rounded border border-slate-300 text-xs text-center bg-white" />
      <input type="text" data-mut-perempuan="${idx}" value="${row.perempuan}" class="px-2.5 py-1.5 rounded border border-slate-300 text-xs text-center bg-white" />
      <input type="text" data-mut-akhir="${idx}" value="${row.akhir}" class="px-2.5 py-1.5 rounded border border-slate-300 text-xs font-bold bg-white" />
    </div>
  `).join('');

  document.getElementById('admin-kpd-agama-list').innerHTML = (kpd.dataAgama || []).map((row, idx) => `
    <div class="grid grid-cols-3 gap-2 p-2 rounded-xl bg-slate-50 border border-slate-200">
      <input type="text" data-agm-nama="${idx}" value="${row.agama}" class="px-2.5 py-1.5 rounded border border-slate-300 text-xs font-semibold bg-white" />
      <input type="number" data-agm-laki="${idx}" value="${row.laki}" class="px-2.5 py-1.5 rounded border border-slate-300 text-xs bg-white" />
      <input type="number" data-agm-perempuan="${idx}" value="${row.perempuan}" class="px-2.5 py-1.5 rounded border border-slate-300 text-xs bg-white" />
    </div>
  `).join('');

  document.getElementById('admin-ibadah-list').innerHTML = (kpd.tempatIbadah || []).map((item, idx) => `
    <div class="p-3 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
      <input type="text" data-ibd-nama="${idx}" value="${item.nama}" placeholder="Nama Tempat Ibadah" class="w-full px-2.5 py-1.5 rounded border border-slate-300 text-xs font-semibold bg-white" />
      <input type="text" data-ibd-jenis="${idx}" value="${item.jenis}" placeholder="Jenis" class="w-full px-2.5 py-1.5 rounded border border-slate-300 text-xs bg-white" />
      <input type="text" id="ibd-foto-url-${idx}" data-ibd-foto="${idx}" value="${item.foto || ''}" placeholder="URL Foto" class="w-full px-2.5 py-1.5 rounded border border-slate-300 text-xs bg-white" />
      <input type="file" accept="image/*" onchange="handleAdminInlineUpload(this, 'ibd-foto-url-${idx}', 'ibadah')" class="text-xs text-slate-600" />
    </div>
  `).join('');

  document.getElementById('admin-sarpras-table-list').innerHTML = (kpd.tabelSarpras || []).map((row, idx) => `
    <div class="p-3 rounded-xl bg-slate-50 border border-slate-200 space-y-1.5">
      <input type="text" data-srp-kat="${idx}" value="${row.kategori}" class="w-full px-2.5 py-1.5 rounded border border-slate-300 text-xs font-semibold bg-white" />
      <input type="text" data-srp-jml="${idx}" value="${row.jumlah}" class="w-full px-2.5 py-1.5 rounded border border-slate-300 text-xs bg-white" />
      <input type="text" data-srp-ket="${idx}" value="${row.keterangan}" class="w-full px-2.5 py-1.5 rounded border border-slate-300 text-xs bg-white" />
    </div>
  `).join('');

  document.getElementById('admin-sekolah-list').innerHTML = (kpd.sekolahDanFasilitas || []).map((item, idx) => `
    <div class="p-3 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
      <input type="text" data-skl-nama="${idx}" value="${item.nama}" placeholder="Nama Sekolah/Fasilitas" class="w-full px-2.5 py-1.5 rounded border border-slate-300 text-xs font-semibold bg-white" />
      <input type="text" data-skl-jenis="${idx}" value="${item.jenis}" placeholder="Jenis" class="w-full px-2.5 py-1.5 rounded border border-slate-300 text-xs bg-white" />
      <input type="text" id="skl-foto-url-${idx}" data-skl-foto="${idx}" value="${item.foto || ''}" placeholder="URL Foto" class="w-full px-2.5 py-1.5 rounded border border-slate-300 text-xs bg-white" />
      <input type="file" accept="image/*" onchange="handleAdminInlineUpload(this, 'skl-foto-url-${idx}', 'sarpras')" class="text-xs text-slate-600" />
    </div>
  `).join('');
}

function addTempatIbadahItem() {
  siteContent.kependudukan.tempatIbadah.push({ nama: 'Tempat Ibadah Baru', jenis: 'Gereja / Masjid', foto: '' });
  populateAdminKependudukanForm();
}

function addSekolahItem() {
  siteContent.kependudukan.sekolahDanFasilitas.push({ nama: 'Fasilitas Baru', jenis: 'Sarana Pendidikan', foto: '' });
  populateAdminKependudukanForm();
}

async function saveKependudukanData() {
  const kpd = siteContent.kependudukan;
  kpd.deskripsi = document.getElementById('edit-kpd-deskripsi').value;
  kpd.periode = document.getElementById('edit-kpd-periode').value;
  kpd.narasiAgama = document.getElementById('edit-kpd-narasi-agama').value;
  kpd.lastUpdated = new Date().toLocaleDateString('id-ID', {
    day: '2-digit', month: 'long', year: 'numeric', hour: '2-digit', minute: '2-digit'
  }) + ' WITA';

  document.querySelectorAll('[data-mut-awal]').forEach((el) => {
    const idx = el.getAttribute('data-mut-awal');
    kpd.mutasiPenduduk[idx] = {
      awal: el.value,
      peristiwa: document.querySelector(`[data-mut-peristiwa="${idx}"]`).value,
      laki: document.querySelector(`[data-mut-laki="${idx}"]`).value,
      perempuan: document.querySelector(`[data-mut-perempuan="${idx}"]`).value,
      akhir: document.querySelector(`[data-mut-akhir="${idx}"]`).value
    };
  });

  document.querySelectorAll('[data-agm-nama]').forEach((el) => {
    const idx = el.getAttribute('data-agm-nama');
    kpd.dataAgama[idx] = {
      agama: el.value,
      laki: Number(document.querySelector(`[data-agm-laki="${idx}"]`).value) || 0,
      perempuan: Number(document.querySelector(`[data-agm-perempuan="${idx}"]`).value) || 0
    };
  });

  document.querySelectorAll('[data-ibd-nama]').forEach((el) => {
    const idx = el.getAttribute('data-ibd-nama');
    kpd.tempatIbadah[idx] = {
      nama: el.value,
      jenis: document.querySelector(`[data-ibd-jenis="${idx}"]`).value,
      foto: document.querySelector(`[data-ibd-foto="${idx}"]`).value
    };
  });

  document.querySelectorAll('[data-srp-kat]').forEach((el) => {
    const idx = el.getAttribute('data-srp-kat');
    kpd.tabelSarpras[idx] = {
      kategori: el.value,
      jumlah: document.querySelector(`[data-srp-jml="${idx}"]`).value,
      keterangan: document.querySelector(`[data-srp-ket="${idx}"]`).value
    };
  });

  document.querySelectorAll('[data-skl-nama]').forEach((el) => {
    const idx = el.getAttribute('data-skl-nama');
    kpd.sekolahDanFasilitas[idx] = {
      nama: el.value,
      jenis: document.querySelector(`[data-skl-jenis="${idx}"]`).value,
      foto: document.querySelector(`[data-skl-foto="${idx}"]`).value
    };
  });

  const ok = await saveSectionToSupabase('kependudukan', kpd);
  if (ok) {
    document.getElementById('admin-kpd-last-updated').textContent = kpd.lastUpdated;
    renderAllPublicViews();
    alert('Data Kependudukan, Agama, Tempat Ibadah, & Sarpras berhasil disimpan!');
  }
}

// --- TAB 4: STRUKTUR PEMERINTAHAN ---
function populateAdminPemerintahanForm() {
  const { pimpinanInti, perangkatLain, kepalaJaga } = siteContent.pemerintahan;

  const renderPersonRow = (person, type, idx) => `
    <div class="p-3 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
      <input type="text" data-gov-role="${type}-${idx}" value="${person.jabatan || person.jaga}" class="w-full px-3 py-1.5 rounded border border-slate-300 text-xs font-bold bg-white" />
      <input type="text" data-gov-name="${type}-${idx}" value="${person.nama}" class="w-full px-3 py-1.5 rounded border border-slate-300 text-xs bg-white" />
      <input type="text" id="gov-foto-${type}-${idx}" data-gov-foto="${type}-${idx}" value="${person.foto || ''}" placeholder="URL Foto Perangkat" class="w-full px-3 py-1.5 rounded border border-slate-300 text-xs bg-white" />
      <input type="file" accept="image/*" onchange="handleAdminInlineUpload(this, 'gov-foto-${type}-${idx}', 'perangkat')" class="text-xs text-slate-600" />
    </div>
  `;

  document.getElementById('admin-gov-inti-list').innerHTML = pimpinanInti.map((p, i) => renderPersonRow(p, 'inti', i)).join('');
  document.getElementById('admin-gov-lain-list').innerHTML = perangkatLain.map((p, i) => renderPersonRow(p, 'lain', i)).join('');
  document.getElementById('admin-gov-jaga-list').innerHTML = kepalaJaga.map((p, i) => renderPersonRow(p, 'jaga', i)).join('');
}

async function saveStrukturPemerintahan() {
  siteContent.pemerintahan.pimpinanInti.forEach((item, i) => {
    item.jabatan = document.querySelector(`[data-gov-role="inti-${i}"]`).value.trim();
    item.nama = document.querySelector(`[data-gov-name="inti-${i}"]`).value.trim();
    item.foto = document.querySelector(`[data-gov-foto="inti-${i}"]`).value.trim();
  });

  siteContent.pemerintahan.perangkatLain.forEach((item, i) => {
    item.jabatan = document.querySelector(`[data-gov-role="lain-${i}"]`).value.trim();
    item.nama = document.querySelector(`[data-gov-name="lain-${i}"]`).value.trim();
    item.foto = document.querySelector(`[data-gov-foto="lain-${i}"]`).value.trim();
  });

  siteContent.pemerintahan.kepalaJaga.forEach((item, i) => {
    item.jaga = document.querySelector(`[data-gov-role="jaga-${i}"]`).value.trim();
    item.nama = document.querySelector(`[data-gov-name="jaga-${i}"]`).value.trim();
    item.foto = document.querySelector(`[data-gov-foto="jaga-${i}"]`).value.trim();
    item.kosong = item.nama.toLowerCase().includes('proses pengisian') || item.nama === '';
  });

  const ok = await saveSectionToSupabase('pemerintahan', siteContent.pemerintahan);
  if (ok) {
    renderAllPublicViews();
    alert('Struktur Pemerintahan Desa berhasil diperbarui!');
  }
}

// --- TAB 5: BERITA & PENGUMUMAN ---
function populateAdminBeritaForm() {
  const listContainer = document.getElementById('admin-news-list');
  listContainer.innerHTML = (siteContent.berita || []).map((b, idx) => `
    <div class="p-4 rounded-xl bg-slate-50 border border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
      <div>
        <div class="flex items-center gap-2 mb-1">
          <span class="px-2 py-0.5 rounded text-[10px] font-bold uppercase ${b.featured ? 'bg-amber-200 text-amber-950' : 'bg-emerald-100 text-desa-primary'}">
            ${b.featured ? 'Utama (Banner)' : b.label}
          </span>
          <span class="text-xs text-slate-400">${b.tanggal}</span>
        </div>
        <h4 class="font-heading font-bold text-sm text-slate-900">${b.judul}</h4>
        <p class="text-xs text-slate-600 line-clamp-1 mt-0.5">${b.ringkasan}</p>
      </div>
      <div class="flex items-center gap-2 shrink-0">
        <button type="button" onclick="openAdminNewsForm(${idx})" class="px-3 py-1.5 rounded-lg bg-white border border-slate-300 text-slate-700 hover:bg-slate-100 text-xs font-semibold cursor-pointer">
          Edit
        </button>
        <button type="button" onclick="deleteAdminNews(${idx})" class="px-3 py-1.5 rounded-lg bg-red-50 text-red-600 hover:bg-red-100 text-xs font-semibold cursor-pointer">
          Hapus
        </button>
      </div>
    </div>
  `).join('');
}

function openAdminNewsForm(idx = null) {
  const box = document.getElementById('admin-news-editor-box');
  box.classList.remove('hidden');

  if (idx !== null && siteContent.berita[idx]) {
    const item = siteContent.berita[idx];
    document.getElementById('admin-news-form-title').textContent = 'Edit Berita / Pengumuman';
    document.getElementById('edit-news-id').value = idx;
    document.getElementById('edit-news-kategori').value = item.kategori;
    document.getElementById('edit-news-tanggal').value = item.tanggal;
    document.getElementById('edit-news-judul').value = item.judul;
    document.getElementById('edit-news-ringkasan').value = item.ringkasan;
    document.getElementById('edit-news-konten').value = item.konten;
  } else {
    document.getElementById('admin-news-form-title').textContent = 'Tambah Berita / Pengumuman Baru';
    document.getElementById('edit-news-id').value = '';
    document.getElementById('edit-news-kategori').value = 'pengumuman';
    document.getElementById('edit-news-tanggal').value = '';
    document.getElementById('edit-news-judul').value = '';
    document.getElementById('edit-news-ringkasan').value = '';
    document.getElementById('edit-news-konten').value = '';
  }
}

function closeAdminNewsForm() {
  document.getElementById('admin-news-editor-box').classList.add('hidden');
}

async function saveAdminNewsItem() {
  const idxVal = document.getElementById('edit-news-id').value;
  const kategori = document.getElementById('edit-news-kategori').value;
  const tanggal = document.getElementById('edit-news-tanggal').value.trim();
  const judul = document.getElementById('edit-news-judul').value.trim();
  const ringkasan = document.getElementById('edit-news-ringkasan').value.trim();
  const konten = document.getElementById('edit-news-konten').value.trim();

  if (!judul) {
    alert('Judul berita/pengumuman wajib diisi.');
    return;
  }

  if (idxVal !== '') {
    const idx = Number(idxVal);
    siteContent.berita[idx] = {
      ...siteContent.berita[idx],
      kategori,
      label: kategori === 'pengumuman' ? 'Pengumuman Resmi' : 'Berita Desa',
      tanggal,
      judul,
      ringkasan,
      konten
    };
  } else {
    siteContent.berita.unshift({
      id: Date.now(),
      featured: false,
      kategori,
      label: kategori === 'pengumuman' ? 'Pengumuman Resmi' : 'Berita Desa',
      tanggal,
      judul,
      ringkasan,
      konten
    });
  }

  const ok = await saveSectionToSupabase('berita', siteContent.berita);
  if (ok) {
    closeAdminNewsForm();
    populateAdminBeritaForm();
    renderAllPublicViews();
    alert('Berita / Pengumuman berhasil disimpan!');
  }
}

async function deleteAdminNews(idx) {
  if (!confirm('Hapus berita/pengumuman ini?')) return;
  siteContent.berita.splice(idx, 1);
  const ok = await saveSectionToSupabase('berita', siteContent.berita);
  if (ok) {
    populateAdminBeritaForm();
    renderAllPublicViews();
  }
}

// --- TAB 6: KKT 150 & DOKUMENTASI ---
function populateAdminKKTForm() {
  const dokContainer = document.getElementById('admin-kkt-dok-list');
  dokContainer.innerHTML = (siteContent.kktDokumentasi || []).map((dok, idx) => `
    <div class="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2.5">
      <div class="flex items-center justify-between">
        <span class="text-xs font-bold text-amber-800 uppercase">Dokumentasi #${idx + 1}</span>
        <button type="button" onclick="removeKKTDokumentasiItem(${idx})" class="text-xs text-red-600 hover:underline cursor-pointer">Hapus</button>
      </div>
      <input type="text" data-dok-judul="${idx}" value="${dok.judul}" placeholder="Judul Kegiatan" class="w-full px-3 py-1.5 rounded border border-slate-300 text-xs font-semibold bg-white" />
      <input type="text" data-dok-tgl="${idx}" value="${dok.tanggal || ''}" placeholder="Lokasi / Tanggal" class="w-full px-3 py-1.5 rounded border border-slate-300 text-xs bg-white" />
      <textarea rows="2" data-dok-ket="${idx}" placeholder="Deskripsi singkat..." class="w-full px-3 py-1.5 rounded border border-slate-300 text-xs bg-white">${dok.keterangan || ''}</textarea>
      <input type="text" id="kkt-dok-foto-${idx}" data-dok-foto="${idx}" value="${dok.foto || ''}" placeholder="URL Foto Dokumentasi" class="w-full px-3 py-1.5 rounded border border-slate-300 text-xs bg-white" />
      <input type="file" accept="image/*" onchange="handleAdminInlineUpload(this, 'kkt-dok-foto-${idx}', 'kkt-dok')" class="text-xs text-slate-600" />
    </div>
  `).join('');

  const groupsContainer = document.getElementById('admin-kkt-groups-container');
  groupsContainer.innerHTML = (siteContent.kkt || []).map((group, gIdx) => `
    <div class="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-3">
      <h5 class="font-heading font-bold text-sm text-desa-primary">${group.title}</h5>
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
        ${group.members.map((m, mIdx) => `
          <div class="p-3 rounded-lg bg-white border border-slate-200 space-y-2">
            <input type="text" data-kkt-nama="${gIdx}-${mIdx}" value="${m.nama}" placeholder="Nama Mahasiswa" class="w-full px-2.5 py-1.5 rounded border border-slate-300 text-xs font-semibold" />
            <input type="text" data-kkt-peran="${gIdx}-${mIdx}" value="${m.peran}" placeholder="Peran" class="w-full px-2.5 py-1.5 rounded border border-slate-300 text-xs" />
            <input type="text" data-kkt-fak="${gIdx}-${mIdx}" value="${m.fakultas}" placeholder="Fakultas" class="w-full px-2.5 py-1.5 rounded border border-slate-300 text-xs" />
            <input type="text" id="kkt-foto-${gIdx}-${mIdx}" data-kkt-foto="${gIdx}-${mIdx}" value="${m.foto || ''}" placeholder="URL Foto" class="w-full px-2.5 py-1.5 rounded border border-slate-300 text-xs" />
            <input type="file" accept="image/*" onchange="handleAdminInlineUpload(this, 'kkt-foto-${gIdx}-${mIdx}', 'kkt-member')" class="text-xs text-slate-600" />
          </div>
        `).join('')}
      </div>
    </div>
  `).join('');
}

function addKKTDokumentasiItem() {
  syncKKTInputsToMemory();
  siteContent.kktDokumentasi.push({
    judul: 'Kegiatan Baru KKT 150',
    tanggal: 'Desa Watudambo',
    keterangan: '',
    foto: ''
  });
  populateAdminKKTForm();
}

function removeKKTDokumentasiItem(idx) {
  syncKKTInputsToMemory();
  siteContent.kktDokumentasi.splice(idx, 1);
  populateAdminKKTForm();
}

function syncKKTInputsToMemory() {
  siteContent.kkt.forEach((group, gIdx) => {
    group.members.forEach((m, mIdx) => {
      const namaEl = document.querySelector(`[data-kkt-nama="${gIdx}-${mIdx}"]`);
      if (namaEl) {
        m.nama = namaEl.value.trim();
        m.peran = document.querySelector(`[data-kkt-peran="${gIdx}-${mIdx}"]`).value.trim();
        m.fakultas = document.querySelector(`[data-kkt-fak="${gIdx}-${mIdx}"]`).value.trim();
        m.foto = document.querySelector(`[data-kkt-foto="${gIdx}-${mIdx}"]`).value.trim();
      }
    });
  });

  const updatedDok = [];
  document.querySelectorAll('[data-dok-judul]').forEach((el) => {
    const idx = el.getAttribute('data-dok-judul');
    updatedDok.push({
      judul: el.value.trim(),
      tanggal: document.querySelector(`[data-dok-tgl="${idx}"]`).value.trim(),
      keterangan: document.querySelector(`[data-dok-ket="${idx}"]`).value.trim(),
      foto: document.querySelector(`[data-dok-foto="${idx}"]`).value.trim()
    });
  });
  siteContent.kktDokumentasi = updatedDok;
}

async function saveKKTData() {
  syncKKTInputsToMemory();
  const ok1 = await saveSectionToSupabase('kkt', siteContent.kkt);
  const ok2 = await saveSectionToSupabase('kktDokumentasi', siteContent.kktDokumentasi);
  if (ok1 && ok2) {
    renderAllPublicViews();
    alert('Data Anggota & Dokumentasi KKT UNSRAT 150 berhasil disimpan!');
  }
}

// --- HELPER UPLOAD GAMBAR INLINE DI ADMIN CMS ---
async function handleAdminInlineUpload(fileInput, targetInputId, prefix) {
  if (!fileInput.files || fileInput.files.length === 0) return;
  const targetInput = document.getElementById(targetInputId);
  const oldVal = targetInput.value;
  targetInput.value = 'Mengunggah gambar...';

  const publicUrl = await uploadImageToSupabase(fileInput.files[0], prefix);
  if (publicUrl) {
    targetInput.value = publicUrl;
  } else {
    targetInput.value = oldVal;
  }
}

// =========================================================================
// INISIALISASI APLIKASI SAAT HALAMAN DIMUAT
// =========================================================================
document.addEventListener('DOMContentLoaded', async () => {
  renderAllPublicViews();
  await loadSiteContentFromSupabase();
  renderAllPublicViews();
});