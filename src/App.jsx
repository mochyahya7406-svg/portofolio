import "./App.css";

function App() {
  return (
    <div className="app">
      {/* Header */}
      <header className="header">
        <h1>Muhammad Yahya</h1>
        <p>ORANG YANG LUAMAYANN RAJIN DI SMKN 8 MALANG</p>
      </header>

      {/* Container Utama */}
      <main className="container">
        {/* Foto */}
        <div className="profile">
          <img src="/yahyasukangocok.jpeg" alt="Foto Muhammad Yahya" />
        </div>

        {/* Kotak 1: Prestasi + Visi Misi */}
        <section className="card bubble">
          <h2>Prestasi</h2>
          <ul>
            <li>Juara 2 Lomba Adzan</li>
            <li>Juara 1 Turnamen Voli JambeSari Cup</li>
            <li>Juara 3 Turnamen Sepak Bola</li>
          </ul>

          <h2>Visi & Misi</h2>
          <p>
            Visi saya adalah menjadi pribadi yang bermanfaat bagi orang lain serta terus
            berkembang dalam bidang apapun.  
            Misi saya adalah berusaha, berdoa, dan pantang menyerah demi meraih cita-cita.
          </p>
        </section>

        {/* Kotak 2: Lagu Favorit */}
        <section className="card bubble">
          <h2>Lagu Favorit</h2>
          <ul>
            <li>Lemah Teles - Difarina Indra</li>
            <li>Blue - Yung Kai</li>
            <li>Sempurna - Andra and The Backbone</li>
          </ul>
        </section>
      </main>

      {/* Footer */}
      <footer className="footer">
        <p>© 2025 Muhammad Yahya. All rights reserved.</p>
      </footer>
    </div>
  );
}

export default App;
