import { Navbar, Hero } from '@@/components/pages/landingpage/section'

import styles from "@@/styles/footer.module.css";
export default function Home() {
    return (
        <>
            <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
  <Navbar />
  <Hero />

  {/* SECTION LMS */}
  <section className={styles.section}>
    <h1 className={styles.title}>
      Mengapa Belajar di LMS RPL?
    </h1>
    <p className={styles.subtitle}>
      Didesain khusus untuk meningkatkan kompetensi teknis siswa.
    </p>

    <div className={styles.cards}>
      <div className={styles.card}>
        <div className={`${styles.icon} ${styles.blue}`}>📘</div>
        <h3>Materi Terstruktur</h3>
        <p>
          Kurikulum yang disusun sesuai standar industri terkini,
          dari Basic HTML hingga Laravel.
        </p>
      </div>

      <div className={styles.card}>
        <div className={`${styles.icon} ${styles.green}`}>📋</div>
        <h3>Tugas Proyek Realistis</h3>
        <p>
          Siswa tidak hanya belajar teori, tapi langsung membangun
          aplikasi yang bisa dipakai.
        </p>
      </div>

      <div className={styles.card}>
        <div className={`${styles.icon} ${styles.purple}`}>📈</div>
        <h3>Pantau Progres</h3>
        <p>
          Dashboard pribadi untuk melihat nilai, absensi, dan
          pencapaian kompetensi.
        </p>
      </div>
    </div>
  </section>

  {/* FOOTER (DI LUAR SECTION!) */}
  <footer className={styles.footer}>
    <div className={styles.footerContainer}>
      
      <div className={styles.footerCol}>
        <div className={styles.logo}>
          <h3>Educodecamp</h3>
        </div>
        <p>
          Platform pembelajaran masa depan untuk calon Software Engineer handal dari SMK TI Muhammadiyah Cikampek.
        </p>
      </div>

      <div className={styles.footerCol}>
        <h4>Navigasi</h4>
        <p>Daftar Materi</p>
        <p>Jadwal Ujian</p>
        <p>Pengumuman</p>
      </div>

      <div className={styles.footerCol}>
        <h4>Hubungi Kami</h4>
        <p>Jl. Raya Cikampek No. XX, Jawa Barat</p>
        <div className={styles.socials}>
  <img src="https://cdn-icons-png.flaticon.com/512/1384/1384063.png" width="20" /> {/* IG */}
  <img src="https://cdn-icons-png.flaticon.com/512/1384/1384060.png" width="20" /> {/* YouTube */}
  <img src="https://cdn-icons-png.flaticon.com/512/1006/1006771.png" width="20" /> {/* Web */}
      </div>
      </div>

    </div>

    <div className={styles.copy}>
      © 2026 RPL SMK TI Muhammadiyah Cikampek. All rights reserved.
    </div>
  </footer>
</div>       
</>
    )
}