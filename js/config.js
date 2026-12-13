/* ===== KONFIGURASI & DATA KONTEN — edit file ini saja ===== */
const SISFO={
 sibehasi:{appUrl:"https://sibehasi.site.je",downloadUrl:"",version:"2.0"},   // isi URL asli; kosong = tombol nonaktif
 registerUrl:"",       // halaman pendaftaran (tombol DAFTAR SEKARANG)
 activitiesUrl:"",     // halaman "Kehidupan di luar kelas" (LIHAT SELENGKAPNYA)
 newsUrl:"",           // halaman daftar berita (LIHAT SELENGKAPNYA)
 // Menu navbar. Tambah children untuk membuat dropdown. href = anchor/halaman, link = nama kunci URL di atas.
 nav:[
  {label:"Beranda",href:"#beranda"},
  {label:"Tentang Prodi",href:"#tentang",children:[
   {label:"Profil Prodi",href:"#tentang",desc:"Gambaran umum program studi"},
   {label:"Akreditasi",href:"#tentang",desc:"Status akreditasi LAM INFOKOM"}]},
  {label:"Akademik",href:"#akademik",children:[
   {label:"Bidang Pembelajaran",href:"#akademik",desc:"Tujuh bidang keilmuan SI"},
   {label:"Kehidupan di Luar Kelas",href:"#kegiatan",desc:"Seminar, proyek, dan prestasi"}]},
  {label:"Dosen",href:"#dosen"},
  {label:"Berita",href:"#berita",children:[
   {label:"Berita & Informasi",href:"#berita",desc:"Kabar terbaru program studi"},
   {label:"Semua Berita",link:"newsUrl",desc:"Halaman arsip berita"}]},
  {label:"Kontak",href:"#kontak"}
 ],
 contact:{address:"",email:"",phone:""},               // isi dengan data resmi
 socials:[],                                            // contoh: {label:"Instagram",url:"https://..."}
 marquee:["SISFO","SISTEM INFORMASI","TECHNOLOGY","BUSINESS","INNOVATION","DATA"],
 explore:[
  ["Information Systems Development","Merancang dan membangun aplikasi yang menjawab kebutuhan organisasi, dari analisis kebutuhan sampai peluncuran."],
  ["Data Analytics","Mengolah data menjadi temuan yang bisa dipakai untuk mengambil keputusan."],
  ["Business Process Management","Memetakan, menganalisis, dan memperbaiki alur kerja agar organisasi berjalan lebih efisien."],
  ["Database Management","Merancang, mengelola, dan mengamankan basis data sebagai fondasi setiap sistem."],
  ["UI/UX Design","Menyusun antarmuka dan pengalaman pengguna yang mudah dipahami dan nyaman dipakai."],
  ["Digital Business","Memahami bagaimana teknologi mengubah cara bisnis menciptakan dan menyampaikan nilai."],
  ["Information Technology Management","Mengelola infrastruktur, risiko, dan tata kelola teknologi informasi dalam organisasi."]],
 lecturers:[],   // {name:"",title:"",expertise:"A, B, C",photo:"",info:"",kaprodi:true}  // kaprodi:true hanya untuk satu dosen — tambahkan dosen di sini
 activities:[],  // {title:"",category:"",date:"",image:""}
 news:[]         // {title:"",category:"",date:"",image:"",url:"",featured:true}
};
