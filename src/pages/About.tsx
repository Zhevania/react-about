const About = () => {
  return (
 <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-100 to-indigo-200 p-6">
      <div className="bg-white shadow-2xl rounded-2xl p-8 w-full max-w-md text-center border border-indigo-200">
        {/* Foto Profil */}
       <img
  src="https://i.ibb.co/dwnXbct8/f6adb5a17d0824d45a1a81e635abc13b-0.jpg"
  alt="Profile"
  className="w-32 h-32 mx-auto rounded-full shadow-md border-4 border-indigo-400 mb-4 object-cover"
/>

        {/* Nama */}
        <h1 className="text-2xl font-bold text-indigo-700 mb-1">
          Zhevania Tesalonika Mandang
        </h1>

        {/* NIM / ID */}
        <p className="text-gray-600 text-sm mb-1">
          <strong>ID Mahasiswa:</strong> 105022210127
        </p>

        {/* Jurusan */}
        <p className="text-gray-600 text-sm mb-4">
          <strong>Jurusan:</strong> Teknik Informatika
        </p>

        {/* Tentang Saya */}
        <div className="bg-indigo-50 rounded-xl p-5 shadow-inner">
          <h2 className="text-lg font-semibold text-indigo-700 mb-2">
            About Me
          </h2>
          <p className="text-gray-700 leading-relaxed text-sm">
            Saya adalah mahasiswa fakultas ilmu komputer yang memiliki ketertarikan besar dalam bidang
            pengembangan web dan teknologi. Saya senang belajar hal-hal baru
            agar yang menantang untuk mengasah
            kemampuan saya.
          </p>
        </div>
      </div>
    </div>
  );
};

export default About;
