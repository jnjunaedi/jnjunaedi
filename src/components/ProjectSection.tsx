function ProjectSection() {
  return (
    <section id="projects" className="mt-16 mx-3">
      <h1 className="text-xl font-semibold">My Projects</h1>
      <div className="mt-5 ms-2">
        <div className="relative">
          <div className="w-0.5 h-full bg-gray-700 absolute top-8"></div>
          <span className="absolute -left-1">o</span>
          <div className="ms-5 bg-gray-50 p-2">
            <h2 className="text-lg">Sistem E-Commerce</h2>
            <span className="text-sm">Oktober - 2026</span>
            <div className="mt-2 ms-3">
              <p>
                Sistem e-commerce berbasis microservices Go asli yang mengimplementasikan Clean Architecture, gRPC, penguncian baris lokal untuk perlindungan penjualan kilat, dan Transactional Outbox dengan percobaan ulang otomatis untuk konsistensi data terdistribusi.
              </p>
              <p className="my-2 font-semibold text-sm">Golang - MySQL - Microservices - Clean Architecture - gRPC - net/http - database/sql - go-sql-driver/mysql - testify </p>
              <a href="https://github.com/jnjunaedi/e-commerce" className="block py-1 px-3 bg-gray-300 text-center mt-5">
                Kunjungi
              </a>
            </div>
          </div>
          <span className="absolute -left-1 -bottom-16">o</span>
        </div>
        <div className="mt-10 relative">
          <div className="w-0.5 h-full bg-gray-700 absolute top-8"></div>
          <span className="absolute -left-1">o</span>
          <div className="ms-5 bg-gray-50 p-2">
            <h2 className="text-lg">Sistem Mini Bank</h2>
            <span className="text-sm">September - 2026</span>
            <div className="mt-2 ms-3">
              <p>
                Sistem mini-banking modular berbasis Go native & MySQL 8.0 dengan Clean Architecture. Menangani deposit, penarikan, transfer, dan batch salary (all-or-nothing) via transaksi ACID raw SQL tanpa ORM, dengan fokus pada value semantics dan isolasi unit test.
              </p>
              <p className="my-2 font-semibold text-sm">Golang - MySQL - Clean Architecture - gRPC - net/http - database/sql - go-sql-driver/mysql - testify </p>
              <a href="https://github.com/jnjunaedi/mini-bank" className="block py-1 px-3 bg-gray-300 text-center mt-5">
                Kunjungi
              </a>
            </div>
          </div>
          <span className="absolute -left-1 -bottom-16">o</span>
        </div>
        <div className=" mt-10 relative">
          <div className="w-0.5 h-full bg-gray-700 absolute top-10"></div>
          <div className=" ms-5 bg-gray-50 p-2">
            <h2 className="text-lg">E Mading</h2>
            <span className="text-sm">Maret- 2026</span>
            <div className="mt-2 ms-3">
              <p>
                Aplikasi ini dibangun menggunakan teknologi MERN stack dan mengimplementasikan pola Clean Architecture, tugas ini dibuat untuk mempersiapkan ujian UKK.
              </p>
              <p className="my-2 font-semibold text-sm">TypeScript - React - Node.js - Express.js - MongoDB - Mongoose ODM - Bootstrap - Clean Architecture </p>
              <a href="https://github.com/jnjunaedi/e-mading" className="block py-1 px-3 bg-gray-300 text-center mt-5">
                Kunjungi
              </a>
            </div>
          </div>
        </div>
        <div className=" mt-10 relative">
          <span className="absolute -left-1 top-1">o</span>
          <div className="w-0.5 h-full bg-gray-700 absolute top-10"></div>
          <div className=" ms-5 bg-gray-50 p-2">
            <h2 className="text-lg">Proyek Frontend</h2>
            <span className="text-sm">Desember 2024 - Desember 2026</span>
            <div className="mt-2 ms-3">
              <p>Membuat tata letak antarmuka (landing pages, situs multi-page) dan memastikan konsistensi visual di berbagai ukuran layar.</p>
              <p className="my-2 font-semibold text-sm">TypeScript - React - TailwindCSS - Bootstrap - HTML/CSS</p>
              <a href="https://frontend-projects-virid.vercel.app" className="block py-1 px-3 bg-gray-300 text-center mt-5">
                Kunjungi
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default ProjectSection;
