import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { ArrowRight, RotateCcw, Package, BookOpen, Search, CheckCircle, Star, Volume2, VolumeX, Settings, Award, Clock, Target, Download, Share2, Trophy } from 'lucide-react';
import { toast } from '@/hooks/use-toast';

interface GameState {
  currentScene: number;
  currentDialog: number;
  inventory: string[];
  score: number;
  completed: boolean;
  eclipseProgress: number;
  showExploration: boolean;
  hintsUsed: number;
  timeSpent: number;
  soundEnabled: boolean;
  achievements: string[];
  difficulty: 'easy' | 'normal' | 'hard';
  playerName: string;
  gameStarted: boolean;
}

interface DialogOption {
  text: string;
  next?: number;
  score?: number;
  requiresItem?: string;
  showExploration?: boolean;
  hint?: string;
  achievement?: string;
}

interface ExplorationItem {
  id: string;
  name: string;
  icon: string;
  description: string;
  collected: boolean;
  importance: 'required' | 'bonus';
  hiddenUntil?: string;
  detailContent?: string;
}

interface Achievement {
  id: string;
  name: string;
  description: string;
  icon: string;
  unlocked: boolean;
}

interface Scene {
  id: number;
  title: string;
  location: string;
  background: string;
  character: string;
  storyText?: string;
  explorationItems?: ExplorationItem[];
  dialogs: {
    speaker: string;
    text: string;
    options?: DialogOption[];
  }[];
}

const MasjidGame = () => {
  const [gameState, setGameState] = useState<GameState>(() => {
    // Get user profile from localStorage
    let playerName = '';
    let playerGender = '';
    try {
      const profile = localStorage.getItem('user_profile');
      if (profile) {
        const userData = JSON.parse(profile);
        playerName = userData.name || '';
        playerGender = userData.gender || '';
      }
    } catch (error) {
      console.error('Error loading profile:', error);
    }
    
    return {
      currentScene: 0,
      currentDialog: 0,
      inventory: [],
      score: 0,
      completed: false,
      eclipseProgress: 0,
      showExploration: false,
      hintsUsed: 0,
      timeSpent: 0,
      soundEnabled: true,
      achievements: [],
      difficulty: 'normal',
      playerName,
      gameStarted: !!playerName
    };
  });

  // Get player gender
  const getPlayerGender = () => {
    try {
      const profile = localStorage.getItem('user_profile');
      if (profile) {
        const userData = JSON.parse(profile);
        return userData.gender || '';
      }
    } catch (error) {
      console.error('Error getting gender:', error);
    }
    return '';
  };

  const [showSettings, setShowSettings] = useState(false);
  const [showAchievements, setShowAchievements] = useState(false);
  const [showStats, setShowStats] = useState(false);
  const [showExitConfirm, setShowExitConfirm] = useState(false);
  const [showItemDetail, setShowItemDetail] = useState<ExplorationItem | null>(null);

  // Achievements system
  const achievements: Achievement[] = [
    { id: 'first_steps', name: 'Langkah Pertama', description: 'Memulai petualangan PAI', icon: '👶', unlocked: false },
    { id: 'knowledge_seeker', name: 'Pencari Ilmu', description: 'Bertanya tentang salat kusuf', icon: '🤓', unlocked: false },
    { id: 'well_prepared', name: 'Persiapan Matang', description: 'Mengumpulkan semua item wajib', icon: '🎒', unlocked: false },
    { id: 'helpful_friend', name: 'Teman Baik', description: 'Menjawab salam dengan sopan', icon: '🤝', unlocked: false },
    { id: 'devoted_worshipper', name: 'Hamba yang Khusyuk', description: 'Fokus dalam salat kusuf', icon: '🤲', unlocked: false },
    { id: 'knowledge_sharer', name: 'Pembagi Ilmu', description: 'Berbagi hikmah dengan teman', icon: '🎓', unlocked: false },
    { id: 'perfect_score', name: 'Skor Sempurna', description: 'Menyelesaikan dengan skor maksimal', icon: '💯', unlocked: false },
    { id: 'speed_runner', name: 'Pelari Cepat', description: 'Menyelesaikan dalam waktu singkat', icon: '⚡', unlocked: false },
    { id: 'collector', name: 'Kolektor Handal', description: 'Mengumpulkan semua item bonus', icon: '🏆', unlocked: false },
    { id: 'no_hints', name: 'Mandiri', description: 'Menyelesaikan tanpa menggunakan hint', icon: '🧠', unlocked: false }
  ];

  const scenes: Scene[] = [
    {
      id: 0,
      title: "📻 Mendengar Berita Gerhana",
      location: "Rumah - Pagi Hari",
      background: "🏠",
      character: "👨👩👧👦",
      storyText: "Pagi yang cerah di rumahmu. Keluarga sedang berkumpul mendengarkan radio sambil sarapan.",
      dialogs: [
        {
          speaker: "Radio",
          text: "📻 Berita Pagi: Hari ini, 8 April 2024, akan terjadi gerhana matahari total yang dapat disaksikan di Indonesia. Masyarakat diimbau untuk melaksanakan salat kusuf."
        },
        {
          speaker: "Ayah",
          text: "Anak-anak, ini adalah momen istimewa! Gerhana adalah tanda kebesaran Allah SWT. Mari kita bersiap ke masjid untuk melaksanakan salat kusuf bersama-sama.",
          options: [
            { text: "Ayah, apa itu salat kusuf? Aku ingin belajar!", next: 1, score: 15, hint: "Bertanya menunjukkan keinginan belajar", achievement: 'knowledge_seeker' },
            { text: "Wah menarik! Ayo langsung siapkan perlengkapan!", next: 2, score: 10, achievement: 'first_steps' }
          ]
        }
      ]
    },
    {
      id: 1,
      title: "📚 Belajar Salat Kusuf",
      location: "Ruang Keluarga - Majlis Ilmu",
      background: "📖",
      character: "👨🏫",
      storyText: "Ayah membuka Al-Quran dan kitab hadits, lalu mulai menjelaskan dengan sabar dan penuh kasih sayang.",
      dialogs: [
        {
          speaker: "Ayah",
          text: "Salat kusuf adalah salat sunnah muakkad yang dilakukan saat gerhana matahari atau bulan. Rasulullah ﷺ bersabda: 'إِنَّ الشَّمْسَ وَالْقَمَرَ آيَتَانِ مِنْ آيَاتِ اللَّهِ' - Sesungguhnya matahari dan bulan adalah dua tanda dari tanda-tanda Allah."
        },
        {
          speaker: "Ayah",
          text: "Salat kusuf terdiri dari 2 rakaat, dengan rukuk dan qiyam yang panjang. Setiap rakaat ada 2 rukuk dan 2 qiyam. Ini berbeda dengan salat biasa, nak.",
          options: [
            { text: "Barakallahu fiik Ayah! Sekarang aku paham. Mari siapkan perlengkapan!", next: 2, score: 20, hint: "Ilmu yang bermanfaat adalah harta yang tak ternilai!" }
          ]
        }
      ]
    },
    {
      id: 2,
      title: "🎒 Menyiapkan Perlengkapan",
      location: "Rumah - Kamar dan Ruang Keluarga",
      background: "🏠",
      character: "👤",
      storyText: "Saatnya mengumpulkan semua yang diperlukan untuk ke masjid. Pastikan tidak ada yang tertinggal! Persiapan yang baik adalah kunci kesuksesan.",
      explorationItems: [
        {
          id: 'sajadah',
          name: 'Sajadah',
          icon: '🕌',
          description: 'Sajadah bersih untuk salat kusuf',
          collected: false,
          importance: 'required'
        },
        {
          id: 'quran',
          name: 'Al-Quran',
          icon: '📖',
          description: 'Al-Quran untuk dibaca saat menunggu',
          collected: false,
          importance: 'required'
        },
        {
          id: 'tasbih',
          name: 'Tasbih',
          icon: '📿',
          description: 'Tasbih 99 butir untuk berdzikir',
          collected: false,
          importance: 'bonus'
        },
        {
          id: 'mukena',
          name: 'Mukena',
          icon: '🧕',
          description: 'Mukena putih untuk salat',
          collected: false,
          importance: getPlayerGender() === 'perempuan' ? 'required' : 'bonus'
        },
        {
          id: 'doa_book',
          name: 'Buku Doa',
          icon: '📜',
          description: 'Buku berisi doa-doa pilihan dan dzikir',
          collected: false,
          importance: 'bonus'
        },
        {
          id: 'water_bottle',
          name: 'Botol Air',
          icon: '💧',
          description: 'Air untuk berwudu dan minum',
          collected: false,
          importance: 'bonus',
          hiddenUntil: 'tasbih'
        }
      ],
      dialogs: [
        {
          speaker: "Ayah",
          text: "Sudah siap semua? Yang penting jangan lupa sajadah dan Al-Quran ya! Kedua item ini wajib untuk salat kusuf.",
          options: [
            { 
              text: "Alhamdulillah sudah lengkap Ayah, ayo berangkat ke masjid!", 
              next: 3, 
              score: 25, 
              requiresItem: 'quran',
              hint: "Pastikan perlengkapan wajib sudah terkumpul (Sajadah dan Al-Quran)",
              achievement: 'well_prepared'
            },
            { text: "Sebentar Ayah, aku cek sekali lagi", showExploration: true, score: 5 }
          ]
        }
      ]
    },
    {
      id: 3,
      title: "🌙 Perjalanan Saat Gerhana Dimulai",
      location: "Jalan Menuju Masjid An-Nur",
      background: "🛣️",
      character: "🚶♂️",
      storyText: "Langit mulai berubah. Cahaya matahari perlahan tertutup bulan. Suasana menjadi berbeda, lebih sejuk dan misterius. Burung-burung kembali ke sarangnya.",
      dialogs: [
        {
          speaker: "Kamu",
          text: "Subhanallah! Langit benar-benar berubah. Ini pertama kali aku melihat gerhana matahari! Rasanya seperti senja di siang hari."
        },
        {
          speaker: "Tetangga",
          text: "Assalamu'alaikum warahmatullahi wabarakatuh! Kalian juga ke masjid untuk salat kusuf? Mari bersama-sama, lebih baik berjamaah.",
          options: [
            { text: "Wa'alaikumussalam warahmatullahi wabarakatuh. Barakallahu fiikum!", next: 4, score: 20, hint: "Menjawab salam dengan lengkap mendapat pahala", achievement: 'helpful_friend' },
            { text: "Wa'alaikumussalam. Iya, mari bersama-sama", next: 4, score: 15 }
          ]
        }
      ]
    },
    {
      id: 4,
      title: "🕌 Tiba di Masjid",
      location: "Masjid An-Nur - Halaman Depan",
      background: "🕌",
      character: "👥",
      storyText: "Masjid sudah ramai dengan jamaah dari berbagai usia. Imam sedang memberikan penjelasan singkat tentang salat kusuf. Suasana khusyuk dan penuh berkah.",
      explorationItems: [
        {
          id: 'prayer_guide',
          name: 'Panduan Salat Kusuf',
          icon: '📋',
          description: 'Panduan lengkap tata cara salat kusuf dengan gambar',
          collected: false,
          importance: 'required',
          detailContent: `📖 TATA CARA SALAT KUSUF (GERHANA MATAHARI)

🕌 Niat:
"Ushalli sunnatal kusufi rak'ataini lillahi ta'ala"
(Aku niat salat sunnah kusuf 2 rakaat karena Allah Ta'ala)

📿 Rakaat Pertama:
1. Takbiratul Ihram: Allahu Akbar
2. Qiyam Pertama: Baca Al-Fatihah + Surat Panjang (misal: Al-Baqarah)
3. Rukuk Pertama: Rukuk yang panjang, dzikir: "Subhana Rabbiyal 'Azhim" (minimal 3x atau lebih lama)
4. I'tidal Pertama: Berdiri tegak, baca: "Sami'allahu liman hamidah, Rabbana lakal hamd"
5. Qiyam Kedua: Baca Al-Fatihah + Surat Panjang (lebih pendek dari qiyam pertama)
6. Rukuk Kedua: Rukuk yang panjang
7. I'tidal Kedua: Berdiri tegak
8. Sujud 2x: Sujud yang panjang, dzikir: "Subhana Rabbiyal A'la"
9. Duduk di antara 2 sujud

📿 Rakaat Kedua:
Sama seperti rakaat pertama (ada 2 qiyam dan 2 rukuk), namun bacaan lebih pendek.

🤲 Tasyahud & Salam:
Setelah sujud terakhir, duduk tasyahud, baca tahiyat, shalawat, dan doa. Kemudian salam ke kanan dan kiri.

💡 Catatan Penting:
• Salat kusuf dilakukan saat gerhana terjadi
• Dilakukan secara berjamaah atau sendiri
• Setelah salat, imam menyampaikan khutbah
• Perbanyak dzikir, istighfar, dan doa
• Salat kusuf adalah sunnah muakkad (sangat dianjurkan)

🌟 Hikmah: Gerhana adalah tanda kebesaran Allah, bukan karena kematian atau kelahiran seseorang. Rasulullah ﷺ bersabda: "Sesungguhnya matahari dan bulan adalah dua tanda dari tanda-tanda Allah, tidak tergerahana karena kematian atau kelahiran seseorang."
`
        },
        {
          id: 'wudu_guide',
          name: 'Tata Cara Wudu',
          icon: '💧',
          description: 'Panduan wudu yang benar sesuai sunnah',
          collected: false,
          importance: 'bonus',
          detailContent: `💧 TATA CARA WUDU SESUAI SUNNAH

🤲 Niat (di dalam hati):
"Nawaitul wudhu-a lirof'il hadatsi shoghiri fardhol lillahi ta'ala"
(Aku niat wudu untuk menghilangkan hadats kecil, fardhu karena Allah Ta'ala)

📝 Langkah-langkah Wudu:

1️⃣ MEMBASUH KEDUA TELAPAK TANGAN (3x)
Basuh kedua telapak tangan hingga pergelangan tangan sebanyak 3 kali sambil berdoa:
"Alhamdulillahil ladzi ja'alal ma-a thahura"

2️⃣ BERKUMUR-KUMUR (3x)
Berkumur-kumur 3 kali sambil membersihkan mulut dan gigi

3️⃣ MENGHIRUP AIR KE HIDUNG (3x)
Hirup air ke hidung lalu keluarkan (istinsyaq dan istintsar)

4️⃣ MEMBASUH MUKA (3x)
Basuh seluruh wajah dari telinga ke telinga, dari dahi hingga dagu, 3 kali

5️⃣ MEMBASUH KEDUA TANGAN HINGGA SIKU (3x)
Basuh tangan kanan dulu dari ujung jari hingga siku 3x, lalu tangan kiri 3x

6️⃣ MENGUSAP KEPALA (1x)
Usap sebagian atau seluruh kepala dengan tangan basah, dari depan ke belakang

7️⃣ MENGUSAP KEDUA TELINGA (1x)
Usap bagian dalam telinga dengan jari telunjuk, bagian luar dengan ibu jari

8️⃣ MEMBASUH KEDUA KAKI HINGGA MATA KAKI (3x)
Basuh kaki kanan dulu 3x, lalu kaki kiri 3x, pastikan sela-sela jari kaki terbasuh

🤲 DOA SETELAH WUDU:
"Asyhadu an laa ilaaha illallah wahdahu laa syarika lah, wa asyhadu anna Muhammadan 'abduhu wa rasuluhu. Allahumma ja'alni minat tawwabina waj'alni minal mutathahhirin"

(Aku bersaksi bahwa tidak ada Tuhan selain Allah yang Maha Esa, tidak ada sekutu bagi-Nya, dan aku bersaksi bahwa Muhammad adalah hamba dan utusan-Nya. Ya Allah, jadikanlah aku termasuk orang yang bertaubat dan orang yang bersuci)

✨ Sunnah-sunnah Wudu:
• Membaca Bismillah sebelum wudu
• Bersiwak sebelum wudu
• Membasuh anggota wudu 3 kali
• Mendahulukan anggota wudu yang kanan
• Tidak berlebihan menggunakan air
• Mengusap seluruh kepala
`
        },
        {
          id: 'eclipse_info',
          name: 'Info Gerhana',
          icon: '🌒',
          description: 'Informasi ilmiah tentang gerhana matahari',
          collected: false,
          importance: 'bonus',
          detailContent: `🌒 INFORMASI GERHANA MATAHARI

🔬 PENJELASAN ILMIAH:

Gerhana matahari terjadi ketika Bulan berada di antara Bumi dan Matahari, sehingga Bulan menghalangi cahaya Matahari yang menuju Bumi.

📊 JENIS-JENIS GERHANA MATAHARI:

1. 🌑 Gerhana Matahari Total
   • Matahari tertutup sempurna oleh Bulan
   • Langit menjadi sangat gelap seperti malam
   • Terlihat korona (mahkota) Matahari
   • Durasi maksimal: ~7.5 menit
   • Paling langka dan spektakuler

2. 🌘 Gerhana Matahari Sebagian
   • Hanya sebagian Matahari tertutup Bulan
   • Langit sedikit gelap
   • Paling sering terjadi

3. 🌕 Gerhana Matahari Cincin (Annular)
   • Bulan lebih kecil dari Matahari
   • Muncul cincin cahaya di sekeliling Bulan
   • Terjadi saat Bulan di titik terjauh dari Bumi

4. 🌓 Gerhana Matahari Hybrid
   • Kombinasi gerhana total dan cincin
   • Sangat jarang terjadi

⚠️ PERINGATAN KESELAMATAN:

❌ JANGAN MELIHAT GERHANA LANGSUNG!
✅ Gunakan kacamata gerhana khusus
✅ Gunakan proyeksi lubang jarum (pinhole)
✅ Gunakan kaca las nomor 14 atau lebih gelap

🔴 Bahaya melihat langsung:
• Kerusakan retina permanen
• Kehilangan penglihatan
• Tidak ada rasa sakit saat terjadi

🕌 PANDANGAN ISLAM:

📖 Rasulullah ﷺ bersabda:
"إِنَّ الشَّمْسَ وَالْقَمَرَ آيَتَانِ مِنْ آيَاتِ اللَّهِ، لاَ يَنْكَسِفَانِ لِمَوْتِ أَحَدٍ وَلاَ لِحَيَاتِهِ، فَإِذَا رَأَيْتُمْ ذَلِكَ فَادْعُوا اللَّهَ وَكَبِّرُوا وَصَلُّوا وَتَصَدَّقُوا"

"Sesungguhnya matahari dan bulan adalah dua tanda di antara tanda-tanda (kekuasaan) Allah. Keduanya tidak mengalami gerhana karena kematian atau kelahiran seseorang. Jika kalian melihat gerhana, maka berdoalah kepada Allah, bertakbirlah, salatlah, dan bersedekahlah."
(HR. Bukhari & Muslim)

🤲 Yang Dianjurkan Saat Gerhana:
✅ Melaksanakan Salat Kusuf berjamaah
✅ Memperbanyak dzikir dan istighfar
✅ Bertakbir: "Allahu Akbar"
✅ Berdoa memohon ampunan
✅ Bersedekah
✅ Merenungi kebesaran Allah SWT

💡 HIKMAH GERHANA:
1. Mengingatkan kebesaran Allah SWT
2. Pengingat akan hari kiamat
3. Ajakan untuk bertakwa
4. Momentum spiritual untuk mendekatkan diri kepada Allah
5. Tanda bahwa manusia lemah tanpa kehendak Allah

🌟 Subhanallah! Gerhana mengajarkan kita bahwa segala sesuatu di alam semesta ini tunduk pada keteraturan dan kehendak Allah SWT.
`
        }
      ],
      dialogs: [
        {
          speaker: "Imam",
          text: "Barakallahu fiikum jamaah sekalian. Sebentar lagi kita akan melaksanakan salat kusuf. Mari kita pelajari tata caranya agar salat kita khusyuk dan sesuai sunnah."
        },
        {
          speaker: "Imam",
          text: "Apakah ada jamaah yang belum memahami gerakan salat kusuf? Silakan pelajari panduan yang tersedia.",
          options: [
            { 
              text: "Alhamdulillah sudah paham, Ustadz. Siap melaksanakan salat!", 
              next: 5, 
              score: 25, 
              requiresItem: 'prayer_guide',
              hint: "Pelajari dulu panduan salatnya agar tidak bingung"
            },
            { text: "Mohon dijelaskan sekali lagi, Ustadz", showExploration: true, score: 15 }
          ]
        }
      ]
    },
    {
      id: 5,
      title: "🤲 Melaksanakan Salat Kusuf",
      location: "Dalam Masjid - Saat Salat Berjamaah",
      background: "🕌",
      character: "🧎♂️",
      storyText: "Gerhana mencapai puncaknya. Suasana hening dan khusyuk. Semua jamaah mengikuti imam dengan penuh konsentrasi. Cahaya gerhana masuk melalui jendela masjid.",
      dialogs: [
        {
          speaker: "Hati",
          text: "Allahu Akbar... Betapa agungnya ciptaan Allah SWT. Gerhana ini mengingatkan betapa kecilnya kita di hadapan kebesaran-Nya."
        },
        {
          speaker: "Hati",
          text: "Ya Allah, jadikanlah kami hamba yang selalu ingat kepada-Mu dalam segala keadaan...",
          options: [
            { text: "Aamiin... Perbanyak istighfar dan dzikir: Astaghfirullah hal 'azhim", next: 6, score: 30, hint: "Momen terbaik untuk berdzikir dan bertaubat", achievement: 'devoted_worshipper' },
            { text: "Fokus mengikuti gerakan imam dengan khusyuk", next: 6, score: 25 }
          ]
        }
      ]
    },
    {
      id: 6,
      title: "☀️ Setelah Gerhana Berakhir",
      location: "Halaman Masjid - Berkumpul Bersama",
      background: "🌅",
      character: "👥",
      storyText: "Alhamdulillah, salat kusuf telah selesai dengan khusyuk. Gerhana pun berakhir, matahari kembali bersinar normal. Jamaah berkumpul untuk berbagi pengalaman dan ilmu.",
      dialogs: [
        {
          speaker: "Imam",
          text: "Alhamdulillahirabbil'alamiin. Semoga salat kusuf kita diterima Allah SWT. Gerhana mengajarkan kita untuk selalu bertakwa dan mengingat akhirat."
        },
        {
          speaker: "Teman",
          text: "Subhanallah, pengalaman yang luar biasa! Bisakah kamu ceritakan apa hikmah yang kamu pelajari dari gerhana hari ini?",
          options: [
            { 
              text: "Gerhana mengingatkan kita akan kebesaran Allah dan pentingnya selalu bertakwa serta memperbanyak amal saleh", 
              next: 7, 
              score: 35,
              hint: "Bagikan hikmah yang mendalam dan bermanfaat",
              achievement: 'knowledge_sharer'
            },
            { text: "Iya, sangat berkesan! Aku jadi lebih takjub dengan ciptaan Allah", next: 7, score: 20 }
          ]
        }
      ]
    },
    {
      id: 7,
      title: "🎓 Berbagi Ilmu dan Hikmah",
      location: "Halaman Masjid - Majlis Ta'lim",
      background: "👥",
      character: "🗣️",
      storyText: "Saatnya berbagi ilmu dengan teman-teman. Rasulullah ﷺ bersabda: 'Sampaikanlah dariku walau satu ayat.' Ilmu yang bermanfaat adalah amal jariyah yang pahalanya terus mengalir.",
      dialogs: [
        {
          speaker: "Kamu",
          text: "Teman-teman, hari ini kita belajar bahwa gerhana adalah ayat Allah yang mengingatkan kita akan kebesaran-Nya. Rasulullah ﷺ mengajarkan kita untuk salat kusuf dan memperbanyak dzikir."
        },
        {
          speaker: "Kamu",
          text: "Mari kita jadikan pengalaman ini sebagai pengingat untuk selalu bertakwa, memperbanyak ibadah, dan mempersiapkan diri untuk akhirat. Barakallahu fiikum!",
          options: [
            { text: "Alhamdulillahi rabbil 'alamiin! Petualangan PAI hari ini sangat bermanfaat dan berkesan!", next: -1, score: 40 }
          ]
        }
      ]
    }
  ];

  // Timer effect
  useEffect(() => {
    if (gameState.gameStarted && !gameState.completed) {
      const timer = setInterval(() => {
        setGameState(prev => ({ ...prev, timeSpent: prev.timeSpent + 1 }));
      }, 1000);
      return () => clearInterval(timer);
    }
  }, [gameState.gameStarted, gameState.completed]);

  // Auto-save game state
  useEffect(() => {
    if (gameState.gameStarted) {
      const saveData = {
        ...gameState,
        lastSaved: Date.now()
      };
      localStorage.setItem('pai_adventure_save', JSON.stringify(saveData));
    }
  }, [gameState]);

  // Load saved game on mount
  useEffect(() => {
    const savedGame = localStorage.getItem('pai_adventure_save');
    if (savedGame && gameState.playerName) {
      try {
        const saveData = JSON.parse(savedGame);
        if (saveData.playerName === gameState.playerName && !saveData.completed) {
          // Ask user if they want to continue
          const shouldContinue = window.confirm('Ditemukan game yang tersimpan. Lanjutkan permainan sebelumnya?');
          if (shouldContinue) {
            setGameState(prev => ({ ...saveData, playerName: prev.playerName }));
          }
        }
      } catch (error) {
        console.error('Error loading saved game:', error);
      }
    }
  }, []);

  // Achievement checker
  const checkAchievements = (achievementId: string) => {
    if (!gameState.achievements.includes(achievementId)) {
      const achievement = achievements.find(a => a.id === achievementId);
      if (achievement) {
        setGameState(prev => ({ 
          ...prev, 
          achievements: [...prev.achievements, achievementId],
          score: prev.score + 10
        }));
        
        // Play sound effect if enabled
        if (gameState.soundEnabled) {
          // Placeholder for sound effect
          console.log('🔊 Achievement sound played');
        }
        
        toast({
          title: "🏆 Achievement Unlocked!",
          description: `${achievement.icon} ${achievement.name}`,
          duration: 3000,
        });
      }
    }
  };

  const getCurrentScene = () => scenes[gameState.currentScene] || scenes[0];
  const getCurrentDialog = () => {
    const scene = getCurrentScene();
    return scene.dialogs[gameState.currentDialog] || scene.dialogs[0];
  };

  const handleChoice = (option: DialogOption) => {
    if (option.requiresItem) {
      // Check if all required items are collected for scene 2
      if (gameState.currentScene === 2) {
        const requiredItems = getPlayerGender() === 'perempuan' ? ['sajadah', 'quran', 'mukena'] : ['sajadah', 'quran'];
        const missingItems = requiredItems.filter(item => !gameState.inventory.includes(item));
        if (missingItems.length > 0) {
          toast({
            title: "Item Diperlukan! ⚠️",
            description: option.hint || `Kamu perlu mengumpulkan semua item wajib terlebih dahulu`,
            duration: 3000,
          });
          setGameState(prev => ({ ...prev, showExploration: true }));
          return;
        }
      } else if (!gameState.inventory.includes(option.requiresItem)) {
        toast({
          title: "Item Diperlukan! ⚠️",
          description: option.hint || `Kamu perlu mengumpulkan ${option.requiresItem} terlebih dahulu`,
          duration: 3000,
        });
        setGameState(prev => ({ ...prev, showExploration: true }));
        return;
      }
    }

    if (option.achievement) {
      checkAchievements(option.achievement);
    }

    if (option.showExploration) {
      setGameState(prev => ({ 
        ...prev, 
        showExploration: true,
        score: prev.score + (option.score || 0)
      }));
      
      if (option.hint) {
        toast({
          title: "Hint! 💡",
          description: option.hint,
          duration: 2000,
        });
      }
      return;
    }

    // Add score first and show toast
    if (option.score && option.score > 0) {
      setGameState(prev => ({ ...prev, score: prev.score + (option.score || 0) }));
      toast({
        title: "Barakallahu! ✨",
        description: `+${option.score} poin! ${option.hint || ''}`,
        duration: 2000,
      });
    }
    
    // Delay scene transition to give user time to read
    setTimeout(() => {
      setGameState(prev => ({
        ...prev,
        currentScene: option.next === -1 ? prev.currentScene : option.next || prev.currentScene,
        currentDialog: 0,
        completed: option.next === -1,
        eclipseProgress: Math.min(prev.eclipseProgress + 14, 100),
        showExploration: false
      }));
    }, 1500);
    
    // Check completion achievements (delayed)
    if (option.next === -1) {
      setTimeout(() => {
        if (gameState.score >= 400) checkAchievements('perfect_score');
        if (gameState.timeSpent < 300) checkAchievements('speed_runner');
        if (gameState.hintsUsed === 0) checkAchievements('no_hints');
        
        const allBonusItems = scenes.flatMap(s => s.explorationItems?.filter(i => i.importance === 'bonus') || []);
        const collectedBonus = allBonusItems.filter(i => gameState.inventory.includes(i.id));
        if (collectedBonus.length === allBonusItems.length) checkAchievements('collector');
        
        // Save completion to leaderboard
        saveToLeaderboard();
        
        // Clear saved game since completed
        localStorage.removeItem('pai_adventure_save');
        
        // Celebration effect
        if (gameState.soundEnabled) {
          console.log('🎉 Completion celebration sound!');
        }
      }, 2000);
    }
  };

  const nextDialog = () => {
    const scene = getCurrentScene();
    if (gameState.currentDialog < scene.dialogs.length - 1) {
      // Add small delay for smoother transition
      setTimeout(() => {
        setGameState(prev => ({ ...prev, currentDialog: prev.currentDialog + 1 }));
      }, 300);
    }
  };

  const collectItem = (itemId: string) => {
    const scene = getCurrentScene();
    const item = scene.explorationItems?.find(i => i.id === itemId);
    
    // Prevent adding duplicate items
    if (!item || gameState.inventory.includes(itemId)) {
      if (gameState.inventory.includes(itemId)) {
        toast({
          title: "Sudah Dikumpulkan! ✅",
          description: `${item?.name || 'Item ini'} sudah ada di inventory`,
          duration: 2000,
        });
      }
      return;
    }

    // Show detail content if available
    if (item.detailContent) {
      setShowItemDetail(item);
      return;
    }

    // Otherwise, collect immediately (for items without detail)
    const points = item.importance === 'required' ? 15 : 10;
    
    setGameState(prev => ({
      ...prev,
      inventory: [...prev.inventory, itemId],
      score: prev.score + points
    }));

    toast({
      title: item.importance === 'required' ? "Item Penting! ⭐" : "Item Bonus! ✨",
      description: `${item.name} dikumpulkan (+${points} poin)`,
      duration: 2000,
    });
  };

  const confirmCollectItem = () => {
    if (!showItemDetail) return;
    
    const scene = getCurrentScene();
    const points = showItemDetail.importance === 'required' ? 15 : 10;
    
    setGameState(prev => ({
      ...prev,
      inventory: [...prev.inventory, showItemDetail.id],
      score: prev.score + points
    }));

    // Show hidden items
    if (scene.explorationItems) {
      scene.explorationItems.forEach(hiddenItem => {
        if (hiddenItem.hiddenUntil === showItemDetail.id) {
          toast({
            title: "Item Baru Ditemukan! 🔍",
            description: `${hiddenItem.icon} ${hiddenItem.name} sekarang tersedia!`,
            duration: 2000,
          });
        }
      });
    }

    toast({
      title: showItemDetail.importance === 'required' ? "Item Penting! ⭐" : "Item Bonus! ✨",
      description: `${showItemDetail.name} dikumpulkan (+${points} poin)`,
      duration: 2000,
    });

    // Check if all required items collected
    const requiredItems = scene.explorationItems?.filter(i => i.importance === 'required') || [];
    const collectedRequired = requiredItems.filter(i => gameState.inventory.includes(i.id) || i.id === showItemDetail.id).length;
    
    if (collectedRequired === requiredItems.length && requiredItems.length > 0) {
      setTimeout(() => {
        setGameState(prev => ({ ...prev, showExploration: false }));
        toast({
          title: "Siap Lanjut! 🎯",
          description: "Semua item penting sudah terkumpul! Klik untuk melanjutkan cerita",
          duration: 3000,
        });
      }, 2500);
    }
    
    setShowItemDetail(null);
  };

  const getHint = () => {
    const scene = getCurrentScene();
    const requiredItems = scene.explorationItems?.filter(i => i.importance === 'required' && !gameState.inventory.includes(i.id)) || [];
    
    if (requiredItems.length > 0) {
      const item = requiredItems[0];
      setGameState(prev => ({ ...prev, hintsUsed: prev.hintsUsed + 1 }));
      toast({
        title: "Hint! 💡",
        description: `Cari ${item.name} (${item.icon}) - ${item.description}`,
        duration: 3000,
      });
    }
  };

  const startGame = () => {
    if (gameState.playerName.trim()) {
      setGameState(prev => ({ ...prev, gameStarted: true }));
      checkAchievements('first_steps');
    } else {
      toast({
        title: "Login Diperlukan! 📝",
        description: "Silakan login terlebih dahulu untuk bermain",
        duration: 2000,
      });
    }
  };

  const backToStory = () => {
    const scene = getCurrentScene();
    const requiredItems = scene.explorationItems?.filter(i => i.importance === 'required') || [];
    const collectedRequired = requiredItems.filter(i => gameState.inventory.includes(i.id));
    
    // Close exploration first
    setGameState(prev => ({ ...prev, showExploration: false }));
    
    // If all required items collected, advance to next scene with delay
    if (collectedRequired.length === requiredItems.length && requiredItems.length > 0) {
      setTimeout(() => {
        setGameState(prev => ({
          ...prev,
          currentScene: prev.currentScene + 1,
          currentDialog: 0,
          eclipseProgress: Math.min(prev.eclipseProgress + 14, 100)
        }));
        toast({
          title: "Scene Baru! 🎬",
          description: "Mari lanjutkan petualangan...",
          duration: 2000,
        });
      }, 1500);
    }
  };

  const resetGame = () => {
    // Clear saved game
    localStorage.removeItem('pai_adventure_save');
    
    // Keep player name from localStorage
    let playerName = '';
    try {
      const profile = localStorage.getItem('user_profile');
      if (profile) {
        const userData = JSON.parse(profile);
        playerName = userData.name || '';
      }
    } catch (error) {
      console.error('Error loading profile for reset:', error);
    }
    
    setGameState({
      currentScene: 0,
      currentDialog: 0,
      inventory: [],
      score: 0,
      completed: false,
      eclipseProgress: 0,
      showExploration: false,
      hintsUsed: 0,
      timeSpent: 0,
      soundEnabled: true,
      achievements: [],
      difficulty: 'normal',
      playerName,
      gameStarted: false
    });

    scenes.forEach(scene => {
      scene.explorationItems?.forEach(item => {
        item.collected = false;
      });
    });
    
    toast({
      title: "Game Direset! 🔄",
      description: "Siap memulai petualangan baru",
      duration: 2000,
    });
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  // Save completion to local leaderboard
  const saveToLeaderboard = () => {
    try {
      const leaderboard = JSON.parse(localStorage.getItem('pai_adventure_leaderboard') || '[]');
      const grade = getGrade();
      
      const entry = {
        playerName: gameState.playerName,
        score: gameState.score,
        grade: grade.grade,
        timeSpent: gameState.timeSpent,
        achievements: gameState.achievements.length,
        completedAt: new Date().toISOString(),
        difficulty: gameState.difficulty
      };
      
      leaderboard.push(entry);
      leaderboard.sort((a, b) => b.score - a.score); // Sort by score descending
      leaderboard.splice(10); // Keep only top 10
      
      localStorage.setItem('pai_adventure_leaderboard', JSON.stringify(leaderboard));
    } catch (error) {
      console.error('Error saving to leaderboard:', error);
    }
  };

  // Get leaderboard data
  const getLeaderboard = () => {
    try {
      return JSON.parse(localStorage.getItem('pai_adventure_leaderboard') || '[]');
    } catch {
      return [];
    }
  };

  // Get game statistics
  const getGameStats = () => {
    const leaderboard = getLeaderboard();
    const totalPlays = leaderboard.length;
    const averageScore = totalPlays > 0 ? Math.round(leaderboard.reduce((sum, entry) => sum + entry.score, 0) / totalPlays) : 0;
    const bestScore = totalPlays > 0 ? Math.max(...leaderboard.map(entry => entry.score)) : 0;
    const averageTime = totalPlays > 0 ? Math.round(leaderboard.reduce((sum, entry) => sum + entry.timeSpent, 0) / totalPlays) : 0;
    
    return { totalPlays, averageScore, bestScore, averageTime };
  };

  // Calculate grade based on performance
  const getGrade = () => {
    const maxScore = 435;
    const scorePercentage = (gameState.score / maxScore) * 100;
    const timeBonus = gameState.timeSpent < 300 ? 10 : gameState.timeSpent < 600 ? 5 : 0;
    const achievementBonus = (gameState.achievements.length / achievements.length) * 20;
    const hintPenalty = gameState.hintsUsed * 2;
    
    const finalScore = scorePercentage + timeBonus + achievementBonus - hintPenalty;
    
    if (finalScore >= 95) return { grade: 'A+', color: 'text-green-600', description: 'Luar Biasa!' };
    if (finalScore >= 90) return { grade: 'A', color: 'text-green-600', description: 'Sangat Baik!' };
    if (finalScore >= 85) return { grade: 'A-', color: 'text-green-500', description: 'Baik Sekali!' };
    if (finalScore >= 80) return { grade: 'B+', color: 'text-blue-600', description: 'Baik!' };
    if (finalScore >= 75) return { grade: 'B', color: 'text-blue-500', description: 'Cukup Baik!' };
    if (finalScore >= 70) return { grade: 'B-', color: 'text-blue-400', description: 'Cukup!' };
    if (finalScore >= 65) return { grade: 'C+', color: 'text-yellow-600', description: 'Perlu Perbaikan' };
    if (finalScore >= 60) return { grade: 'C', color: 'text-yellow-500', description: 'Kurang' };
    return { grade: 'D', color: 'text-red-500', description: 'Perlu Belajar Lagi' };
  };

  // Share results
  const shareResults = async () => {
    const grade = getGrade();
    const completionRate = Math.round((gameState.achievements.length / achievements.length) * 100);
    const shareText = `🌙 Alhamdulillah! Saya telah menyelesaikan PAI Adventure dengan nilai ${grade.grade}!\n\n📊 Statistik Pembelajaran:\n• Nilai: ${grade.grade} (${grade.description})\n• Score: ${gameState.score}/435\n• Waktu: ${formatTime(gameState.timeSpent)}\n• Achievements: ${gameState.achievements.length}/${achievements.length} (${completionRate}%)\n• Items Dikumpulkan: ${gameState.inventory.length}\n• Hints Digunakan: ${gameState.hintsUsed}\n\n🎓 Belajar salat kusuf dengan cara yang menyenangkan di PAI Adventure!\n\n#PAIAdventure #SalatKusuf #PendidikanIslam`;
    
    if (navigator.share) {
      try {
        await navigator.share({
          title: 'PAI Adventure - Hasil Pembelajaran',
          text: shareText
        });
        toast({
          title: "Berhasil Dibagikan! 🎉",
          description: "Hasil pembelajaran telah dibagikan",
          duration: 2000,
        });
      } catch (error) {
        navigator.clipboard.writeText(shareText);
        toast({
          title: "Disalin! 📋",
          description: "Hasil pembelajaran telah disalin ke clipboard",
          duration: 2000,
        });
      }
    } else {
      navigator.clipboard.writeText(shareText);
      toast({
        title: "Disalin! 📋",
        description: "Hasil pembelajaran telah disalin ke clipboard",
        duration: 2000,
      });
    }
  };

  const currentScene = getCurrentScene();
  const currentDialog = getCurrentDialog();
  const sceneProgress = ((gameState.currentScene + 1) / scenes.length) * 100;

  // Start screen
  if (!gameState.gameStarted) {
    return (
      <div className="flex flex-col items-center gap-4 p-2 sm:p-4">
        <Card className="p-4 sm:p-8 w-full max-w-2xl">
          <div className="text-center mb-4 sm:mb-6">
            <div className="text-4xl sm:text-6xl mb-3 sm:mb-4">🌙</div>
            <h1 className="text-2xl sm:text-3xl font-bold mb-2">PAI Adventure</h1>
            <p className="text-base sm:text-lg text-muted-foreground mb-3 sm:mb-4">Petualangan Pembelajaran Salat Kusuf</p>
            <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
              Ikuti perjalanan spiritual saat gerhana matahari dan pelajari tata cara salat kusuf
            </p>
          </div>

          <div className="space-y-3 sm:space-y-4">
            {gameState.playerName ? (
              <>
                <div className="text-center p-3 sm:p-4 bg-green-50 rounded-lg border border-green-200">
                  <p className="text-xs sm:text-sm text-muted-foreground mb-1">Selamat datang,</p>
                  <p className="text-base sm:text-lg font-semibold text-green-800 truncate">{gameState.playerName}</p>
                </div>

                <Button onClick={startGame} size="lg" className="w-full gap-2 text-sm sm:text-base">
                  <BookOpen className="w-4 h-4 sm:w-5 sm:h-5" />
                  Mulai Petualangan
                </Button>
              </>
            ) : (
              <div className="text-center p-4 sm:p-6 bg-yellow-50 rounded-lg border border-yellow-200">
                <div className="text-3xl sm:text-4xl mb-3">🔐</div>
                <h3 className="text-base sm:text-lg font-semibold mb-2">Login Diperlukan</h3>
                <p className="text-xs sm:text-sm text-muted-foreground mb-3 sm:mb-4 leading-relaxed">
                  Silakan login terlebih dahulu untuk memulai petualangan PAI Adventure
                </p>
                <Button onClick={() => window.location.href = '/login'} className="gap-2 w-full sm:w-auto text-sm">
                  <BookOpen className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                  Ke Halaman Login
                </Button>
              </div>
            )}
          </div>
        </Card>
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center gap-4 p-2 sm:p-4 overflow-x-hidden">
      <Card className="p-3 sm:p-6 w-full max-w-4xl overflow-x-hidden">
        {/* Header */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 mb-4">
          <div className="flex-1 min-w-0">
            <h2 className="text-lg sm:text-2xl font-bold truncate">🌙 PAI Adventure</h2>
            <p className="text-xs sm:text-sm text-muted-foreground truncate">Selamat datang, {gameState.playerName}!</p>
          </div>
          <div className="flex gap-1.5 sm:gap-2 flex-shrink-0">
            <Button variant="outline" size="sm" onClick={() => setShowStats(true)} title="Statistik" className="h-8 w-8 p-0">
              <Target className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
            </Button>
            <Button variant="outline" size="sm" onClick={() => setShowAchievements(true)} title="Achievements" className="h-8 w-8 p-0">
              <Award className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
            </Button>
            <Button variant="outline" size="sm" onClick={() => setShowSettings(true)} title="Pengaturan" className="h-8 w-8 p-0">
              <Settings className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
            </Button>
          </div>
        </div>

        {/* Progress Bars */}
        <div className="mb-4 space-y-2">
          <div>
            <div className="flex justify-between text-sm mb-1">
              <span>Progress Cerita</span>
              <span>{Math.round(sceneProgress)}%</span>
            </div>
            <Progress value={sceneProgress} className="h-2" />
          </div>
          
          {gameState.eclipseProgress > 0 && (
            <div>
              <div className="flex justify-between text-sm mb-1">
                <span>Progress Gerhana</span>
                <span>{Math.round(gameState.eclipseProgress)}%</span>
              </div>
              <Progress value={gameState.eclipseProgress} className="h-2 bg-yellow-100" />
            </div>
          )}
        </div>

        {/* Game Stats */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-2 mb-4">
          <Badge variant="outline" className="gap-1 justify-center text-xs py-2">
            <BookOpen className="w-3 h-3 sm:w-4 sm:h-4" />
            <span className="hidden sm:inline">Scene </span>{gameState.currentScene + 1}/{scenes.length}
          </Badge>
          <Badge variant="outline" className="gap-1 justify-center text-xs py-2">
            <Package className="w-3 h-3 sm:w-4 sm:h-4" />
            <span className="hidden sm:inline">Items: </span>{gameState.inventory.length}
          </Badge>
          <Badge variant="outline" className="gap-1 justify-center text-xs py-2">
            <Star className="w-3 h-3 sm:w-4 sm:h-4" />
            <span className="hidden sm:inline">Score: </span>{gameState.score}
          </Badge>
          <Badge variant="outline" className="gap-1 justify-center text-xs py-2">
            <Clock className="w-3 h-3 sm:w-4 sm:h-4" />
            {formatTime(gameState.timeSpent)}
          </Badge>
          <Badge variant="outline" className="gap-1 justify-center text-xs py-2 col-span-2 sm:col-span-1">
            <Award className="w-3 h-3 sm:w-4 sm:h-4" />
            {gameState.achievements.length}/{achievements.length}
          </Badge>
        </div>

        {/* Exploration Mode */}
        {gameState.showExploration && currentScene.explorationItems && (
          <Card className="p-4 sm:p-6 mb-4">
            <div className="text-center mb-4">
              <h3 className="text-lg sm:text-xl font-bold mb-2">🔍 {currentScene.title}</h3>
              <p className="text-xs sm:text-sm text-muted-foreground mb-2">{currentScene.storyText}</p>
              <p className="text-[10px] sm:text-xs text-blue-600">Klik item untuk mengumpulkannya. Item ⭐ wajib dikumpulkan!</p>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 sm:gap-4 mb-4">
              {currentScene.explorationItems
                .filter(item => {
                  // Hide mukena for male players
                  if (item.id === 'mukena' && getPlayerGender() === 'laki-laki') {
                    return false;
                  }
                  return !item.hiddenUntil || gameState.inventory.includes(item.hiddenUntil);
                })
                .map((item) => {
                  const isCollected = gameState.inventory.includes(item.id);
                  return (
                <Button
                  key={item.id}
                  onClick={() => !isCollected && collectItem(item.id)}
                  variant={isCollected ? "default" : "outline"}
                  className={`h-24 sm:h-28 flex flex-col gap-1 sm:gap-2 relative transition-all p-2 ${
                    isCollected 
                      ? 'bg-primary text-primary-foreground cursor-default opacity-80' 
                      : 'bg-white hover:bg-primary/10 hover:border-primary cursor-pointer'
                  }`}
                >
                  {item.importance === 'required' && !isCollected && (
                    <Star className="w-3 h-3 sm:w-4 sm:h-4 absolute top-1 right-1 text-yellow-500 fill-yellow-500 animate-pulse" />
                  )}
                  <div className="text-2xl sm:text-3xl">{item.icon}</div>
                  <div className={`text-[10px] sm:text-xs text-center leading-tight font-medium ${
                    isCollected ? 'text-white' : 'text-foreground'
                  }`}>
                    {item.name}
                  </div>
                  {isCollected && (
                    <CheckCircle className="w-3 h-3 sm:w-4 sm:h-4 text-white absolute bottom-1 right-1" />
                  )}
                </Button>
                );
              })}
            </div>

            <div className="flex flex-col sm:flex-row justify-center gap-2">
              <Button onClick={getHint} variant="outline" size="sm" className="gap-1 text-xs sm:text-sm w-full sm:w-auto">
                💡 Hint ({gameState.hintsUsed})
              </Button>
              <Button onClick={backToStory} variant="default" className="gap-2 text-xs sm:text-sm w-full sm:w-auto">
                <ArrowRight className="w-4 h-4" />
                Kembali ke Cerita
              </Button>
            </div>
          </Card>
        )}

        {/* Story Mode */}
        {!gameState.showExploration && (
          <Card className="p-4 sm:p-6 mb-4 min-h-[350px] sm:min-h-[450px]">
            {/* Scene Header */}
            <div className="text-center mb-4 sm:mb-6">
              <div className="text-4xl sm:text-6xl mb-2 sm:mb-3">{currentScene.background}</div>
              <h3 className="text-lg sm:text-xl font-bold mb-2">{currentScene.title}</h3>
              <p className="text-xs sm:text-sm text-muted-foreground mb-2 sm:mb-3">{currentScene.location}</p>
              {currentScene.storyText && (
                <p className="text-xs sm:text-sm text-blue-700 bg-blue-50 p-2 sm:p-3 rounded-lg italic">
                  {currentScene.storyText}
                </p>
              )}
            </div>

            {/* Character Dialog */}
            <div className="flex items-start gap-2 sm:gap-4 mb-4 sm:mb-6">
              <div className="text-3xl sm:text-4xl flex-shrink-0">{currentScene.character}</div>
              <div className="flex-1">
                <div className="bg-muted/50 rounded-lg p-3 sm:p-4">
                  <div className="font-semibold text-xs sm:text-sm mb-1 sm:mb-2 text-primary">{currentDialog.speaker}</div>
                  <p className="text-xs sm:text-sm leading-relaxed">{currentDialog.text}</p>
                </div>
              </div>
            </div>

            {/* Dialog Options */}
            {currentDialog.options ? (
              <div className="space-y-2 sm:space-y-3">
                <p className="text-xs sm:text-sm font-medium mb-2 sm:mb-3 text-center">💭 Pilih responmu:</p>
                {currentDialog.options.map((option, index) => (
                  <Button
                    key={index}
                    variant="outline"
                    className="w-full justify-start text-left h-auto p-3 sm:p-4 hover:bg-primary/5 overflow-hidden"
                    onClick={() => handleChoice(option)}
                  >
                    <div className="flex flex-col sm:flex-row items-start gap-2 w-full">
                      <div className="flex items-start gap-2 flex-1 min-w-0">
                        {option.showExploration ? (
                          <Search className="w-4 h-4 sm:w-5 sm:h-5 flex-shrink-0 text-blue-600 mt-0.5" />
                        ) : (
                          <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5 flex-shrink-0 text-green-600 mt-0.5" />
                        )}
                        <span className="flex-1 text-xs sm:text-sm leading-tight sm:leading-relaxed break-words">{option.text}</span>
                      </div>
                      <div className="flex gap-1 sm:gap-2 flex-shrink-0 ml-6 sm:ml-0">
                        {option.score && (
                          <Badge variant="secondary" className="text-[10px] sm:text-xs px-1.5 sm:px-2 whitespace-nowrap">+{option.score}</Badge>
                        )}
                        {option.requiresItem && !gameState.inventory.includes(option.requiresItem) && (
                          <Badge variant="destructive" className="text-[10px] sm:text-xs px-1.5 sm:px-2 whitespace-nowrap">
                            Perlu
                          </Badge>
                        )}
                      </div>
                    </div>
                  </Button>
                ))}
              </div>
            ) : currentDialog !== currentScene.dialogs[currentScene.dialogs.length - 1] && (
              <div className="text-center">
                <Button onClick={nextDialog} className="gap-2 text-sm sm:text-base w-full sm:w-auto" size="lg">
                  <ArrowRight className="w-4 h-4" />
                  Lanjutkan Cerita
                </Button>
              </div>
            )}
          </Card>
        )}

        {/* Inventory */}
        {gameState.inventory.length > 0 && (
          <Card className="p-3 sm:p-4 mb-4 bg-green-50">
            <h4 className="text-sm sm:text-base font-bold mb-2 sm:mb-3 text-center text-green-800">📦 Inventory Saya</h4>
            <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-2">
              {[...new Set(gameState.inventory)].map((itemId) => {
                const item = scenes
                  .flatMap(s => s.explorationItems || [])
                  .find(i => i.id === itemId);
                return (
                  <div key={itemId} className="text-center p-2 bg-white rounded-lg border">
                    <div className="text-base sm:text-lg mb-1">{item?.icon}</div>
                    <div className="text-[10px] sm:text-xs font-medium leading-tight">{item?.name}</div>
                  </div>
                );
              })}
            </div>
          </Card>
        )}

        {/* Completion */}
        {gameState.completed && (
          <Card className="p-4 sm:p-6 bg-gradient-to-r from-green-50 to-blue-50 border-green-200">
            <div className="text-center">
              <div className="text-4xl sm:text-6xl mb-3 sm:mb-4">🎉</div>
              <h3 className="text-xl sm:text-2xl font-bold text-green-800 mb-2">Barakallahu Fiik, {gameState.playerName}!</h3>
              <p className="text-xs sm:text-sm text-muted-foreground mb-3 sm:mb-4">
                Alhamdulillah, kamu telah menyelesaikan PAI Adventure dengan sempurna!
              </p>
              
              {/* Grade Display */}
              <div className="mb-4 sm:mb-6">
                <div className="inline-flex items-center gap-2 sm:gap-3 bg-white p-3 sm:p-4 rounded-lg border-2 border-green-200">
                  <Trophy className="w-6 h-6 sm:w-8 sm:h-8 text-yellow-500" />
                  <div>
                    <div className={`text-2xl sm:text-3xl font-bold ${getGrade().color}`}>{getGrade().grade}</div>
                    <div className="text-xs sm:text-sm text-muted-foreground">{getGrade().description}</div>
                  </div>
                </div>
              </div>
              
              <div className="grid grid-cols-2 md:grid-cols-4 gap-2 sm:gap-4 mb-4 sm:mb-6">
                <div className="bg-white p-2 sm:p-3 rounded-lg border shadow-sm">
                  <div className="text-base sm:text-lg font-bold text-blue-600">{gameState.score}/435</div>
                  <div className="text-[10px] sm:text-xs text-muted-foreground">Final Score</div>
                  <div className="text-[10px] sm:text-xs text-blue-500">{Math.round((gameState.score/435)*100)}%</div>
                </div>
                <div className="bg-white p-2 sm:p-3 rounded-lg border shadow-sm">
                  <div className="text-base sm:text-lg font-bold text-green-600">{formatTime(gameState.timeSpent)}</div>
                  <div className="text-[10px] sm:text-xs text-muted-foreground">Waktu Main</div>
                  <div className="text-[10px] sm:text-xs text-green-500">
                    {gameState.timeSpent < 300 ? 'Sangat Cepat!' : gameState.timeSpent < 600 ? 'Cepat' : 'Normal'}
                  </div>
                </div>
                <div className="bg-white p-2 sm:p-3 rounded-lg border shadow-sm">
                  <div className="text-base sm:text-lg font-bold text-purple-600">{gameState.inventory.length}</div>
                  <div className="text-[10px] sm:text-xs text-muted-foreground">Items</div>
                  <div className="text-[10px] sm:text-xs text-purple-500">Kolektor!</div>
                </div>
                <div className="bg-white p-2 sm:p-3 rounded-lg border shadow-sm">
                  <div className="text-base sm:text-lg font-bold text-orange-600">{gameState.achievements.length}/{achievements.length}</div>
                  <div className="text-[10px] sm:text-xs text-muted-foreground">Achievement</div>
                  <div className="text-[10px] sm:text-xs text-orange-500">{Math.round((gameState.achievements.length/achievements.length)*100)}%</div>
                </div>
              </div>
              
              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row gap-2 sm:gap-3 justify-center mb-4 sm:mb-6">
                <Button onClick={shareResults} className="gap-2 bg-green-600 hover:bg-green-700 text-sm w-full sm:w-auto">
                  <Share2 className="w-3 h-3 sm:w-4 sm:h-4" />
                  Bagikan Hasil
                </Button>
                <Button onClick={() => setShowStats(true)} variant="outline" className="gap-2 text-sm w-full sm:w-auto">
                  <Target className="w-3 h-3 sm:w-4 sm:h-4" />
                  Leaderboard
                </Button>
                <Button onClick={resetGame} variant="outline" className="gap-2 text-sm w-full sm:w-auto">
                  <RotateCcw className="w-3 h-3 sm:w-4 sm:h-4" />
                  Main Lagi
                </Button>
              </div>
              
              {/* Motivational Message */}
              <div className="p-3 sm:p-4 bg-gradient-to-r from-blue-50 to-green-50 rounded-lg border border-blue-200">
                <p className="text-xs sm:text-sm text-blue-800 font-medium mb-2">💡 Pesan Pembelajaran</p>
                <p className="text-[11px] sm:text-xs text-blue-700 leading-relaxed mb-2 sm:mb-3">
                  "Gerhana matahari mengajarkan kita tentang kebesaran Allah SWT. Seperti yang diajarkan Rasulullah ﷺ, 
                  mari kita jadikan setiap fenomena alam sebagai pengingat untuk selalu bertakwa dan memperbanyak ibadah."
                </p>
                <div className="text-center">
                  <p className="text-xs sm:text-sm text-green-700 font-medium break-words">
                    🤲 "رَبَّنَا مَا خَلَقْتَ هَٰذَا بَاطِلًا سُبْحَانَكَ"
                  </p>
                  <p className="text-[11px] sm:text-xs text-green-600 mt-1 leading-relaxed">
                    "Ya Tuhan kami, tiadalah Engkau menciptakan ini dengan sia-sia. Maha Suci Engkau."
                  </p>
                </div>
              </div>
            </div>
          </Card>
        )}

        {/* Controls */}
        <div className="flex justify-center gap-2 mt-4">
          <Button onClick={() => setShowExitConfirm(true)} variant="outline" className="gap-2 text-xs sm:text-sm w-full sm:w-auto">
            <RotateCcw className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
            Reset Game
          </Button>
        </div>
      </Card>

      {/* Settings Modal */}
      {showSettings && (
        <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4">
          <Card className="p-4 sm:p-6 w-full max-w-md mx-4">
            <h3 className="text-base sm:text-lg font-bold mb-4">⚙️ Pengaturan</h3>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-sm sm:text-base">Sound Effects</span>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setGameState(prev => ({ ...prev, soundEnabled: !prev.soundEnabled }))}
                  className="h-8 w-8 p-0"
                >
                  {gameState.soundEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
                </Button>
              </div>

            </div>
            <Button onClick={() => setShowSettings(false)} className="w-full mt-4 text-sm sm:text-base">
              Tutup
            </Button>
          </Card>
        </div>
      )}

      {/* Achievements Modal */}
      {showAchievements && (
        <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4">
          <Card className="p-4 sm:p-6 w-full max-w-2xl max-h-[85vh] overflow-y-auto mx-4">
            <h3 className="text-base sm:text-lg font-bold mb-4">🏆 Achievements ({gameState.achievements.length}/{achievements.length})</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-2 sm:gap-3">
              {achievements.map(achievement => (
                <div
                  key={achievement.id}
                  className={`p-2.5 sm:p-3 rounded-lg border ${
                    gameState.achievements.includes(achievement.id)
                      ? 'bg-green-50 border-green-200'
                      : 'bg-gray-50 border-gray-200'
                  }`}
                >
                  <div className="flex items-center gap-2 sm:gap-3">
                    <div className="text-xl sm:text-2xl flex-shrink-0">{achievement.icon}</div>
                    <div className="flex-1 min-w-0">
                      <div className="font-semibold text-xs sm:text-sm truncate">{achievement.name}</div>
                      <div className="text-[10px] sm:text-xs text-muted-foreground leading-tight">{achievement.description}</div>
                    </div>
                    {gameState.achievements.includes(achievement.id) && (
                      <CheckCircle className="w-4 h-4 sm:w-5 sm:h-5 text-green-600 flex-shrink-0" />
                    )}
                  </div>
                </div>
              ))}
            </div>
            <Button onClick={() => setShowAchievements(false)} className="w-full mt-4 text-sm sm:text-base">
              Tutup
            </Button>
          </Card>
        </div>
      )}

      {/* Statistics Modal */}
      {showStats && (
        <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4">
          <Card className="p-4 sm:p-6 w-full max-w-2xl max-h-[85vh] overflow-y-auto mx-4">
            <h3 className="text-base sm:text-lg font-bold mb-4">📊 Statistik & Leaderboard</h3>
            
            {/* Game Statistics */}
            <div className="mb-4 sm:mb-6">
              <h4 className="text-sm sm:text-base font-semibold mb-3">🎮 Statistik Global</h4>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-2 sm:gap-3">
                <div className="bg-blue-50 p-2 sm:p-3 rounded-lg border border-blue-200">
                  <div className="text-base sm:text-lg font-bold text-blue-600">{getGameStats().totalPlays}</div>
                  <div className="text-[10px] sm:text-xs text-blue-700 leading-tight">Total Permainan</div>
                </div>
                <div className="bg-green-50 p-2 sm:p-3 rounded-lg border border-green-200">
                  <div className="text-base sm:text-lg font-bold text-green-600">{getGameStats().bestScore}</div>
                  <div className="text-[10px] sm:text-xs text-green-700 leading-tight">Skor Tertinggi</div>
                </div>
                <div className="bg-purple-50 p-2 sm:p-3 rounded-lg border border-purple-200">
                  <div className="text-base sm:text-lg font-bold text-purple-600">{getGameStats().averageScore}</div>
                  <div className="text-[10px] sm:text-xs text-purple-700 leading-tight">Rata-rata Skor</div>
                </div>
                <div className="bg-orange-50 p-2 sm:p-3 rounded-lg border border-orange-200">
                  <div className="text-base sm:text-lg font-bold text-orange-600">{formatTime(getGameStats().averageTime)}</div>
                  <div className="text-[10px] sm:text-xs text-orange-700 leading-tight">Rata-rata Waktu</div>
                </div>
              </div>
            </div>

            {/* Leaderboard */}
            <div>
              <h4 className="text-sm sm:text-base font-semibold mb-3">🏆 Top 10 Leaderboard</h4>
              <div className="space-y-2 max-h-60 overflow-y-auto">
                {getLeaderboard().length > 0 ? (
                  getLeaderboard().map((entry, index) => (
                    <div key={index} className={`p-2.5 sm:p-3 rounded-lg border ${
                      entry.playerName === gameState.playerName ? 'bg-yellow-50 border-yellow-200' : 'bg-gray-50 border-gray-200'
                    }`}>
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex items-center gap-2 sm:gap-3 flex-1 min-w-0">
                          <div className="text-base sm:text-lg font-bold flex-shrink-0">
                            {index === 0 ? '🥇' : index === 1 ? '🥈' : index === 2 ? '🥉' : `#${index + 1}`}
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="font-semibold text-xs sm:text-sm truncate">{entry.playerName}</div>
                            <div className="text-[10px] sm:text-xs text-muted-foreground">
                              {new Date(entry.completedAt).toLocaleDateString('id-ID')}
                            </div>
                          </div>
                        </div>
                        <div className="text-right flex-shrink-0">
                          <div className="font-bold text-xs sm:text-sm whitespace-nowrap">{entry.score} pts</div>
                          <div className="text-[9px] sm:text-xs text-muted-foreground whitespace-nowrap">
                            {entry.grade} • {formatTime(entry.timeSpent)}
                          </div>
                        </div>
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="text-center py-8 text-muted-foreground">
                    <div className="text-3xl sm:text-4xl mb-2">🏆</div>
                    <p className="text-xs sm:text-sm">Belum ada data leaderboard</p>
                    <p className="text-[10px] sm:text-xs">Selesaikan game untuk masuk leaderboard!</p>
                  </div>
                )}
              </div>
            </div>
            
            <Button onClick={() => setShowStats(false)} className="w-full mt-4 text-sm sm:text-base">
              Tutup
            </Button>
          </Card>
        </div>
      )}

      {/* Exit Confirmation Modal */}
      {showExitConfirm && (
        <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4">
          <Card className="p-4 sm:p-6 w-full max-w-md mx-4">
            <div className="text-center">
              <div className="text-3xl sm:text-4xl mb-3 sm:mb-4">⚠️</div>
              <h3 className="text-base sm:text-lg font-bold mb-2">Konfirmasi Reset</h3>
              <p className="text-xs sm:text-sm text-muted-foreground mb-4 sm:mb-6 leading-relaxed">
                Apakah kamu yakin ingin mereset game? Semua progress akan hilang dan tidak bisa dikembalikan.
              </p>
              <div className="flex flex-col sm:flex-row gap-2 sm:gap-3">
                <Button 
                  onClick={() => setShowExitConfirm(false)} 
                  variant="outline" 
                  className="flex-1 text-sm sm:text-base"
                >
                  Batal
                </Button>
                <Button 
                  onClick={() => {
                    setShowExitConfirm(false);
                    resetGame();
                  }} 
                  variant="destructive" 
                  className="flex-1 text-sm sm:text-base"
                >
                  Ya, Reset
                </Button>
              </div>
            </div>
          </Card>
        </div>
      )}

      {/* Item Detail Modal */}
      {showItemDetail && (
        <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4 overflow-y-auto">
          <Card className="p-4 sm:p-6 w-full max-w-3xl my-8 max-h-[90vh] overflow-y-auto bg-white shadow-2xl">
            <div className="mb-4">
              <div className="flex items-center gap-3 mb-4">
                <div className="text-4xl sm:text-5xl">{showItemDetail.icon}</div>
                <div className="flex-1">
                  <h3 className="text-xl sm:text-2xl font-bold text-primary">{showItemDetail.name}</h3>
                  <p className="text-xs sm:text-sm text-muted-foreground">{showItemDetail.description}</p>
                </div>
              </div>
              
              <div className="bg-gradient-to-br from-blue-50 to-indigo-50 p-4 sm:p-6 rounded-lg border-2 border-blue-300 mb-4 shadow-inner">
                <div className="prose prose-sm sm:prose max-w-none">
                  <pre className="whitespace-pre-wrap font-sans text-[11px] sm:text-sm leading-relaxed text-gray-900 font-medium">
                    {showItemDetail.detailContent}
                  </pre>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-2 sm:gap-3">
                <Button 
                  onClick={() => setShowItemDetail(null)} 
                  variant="outline" 
                  className="w-full sm:w-auto text-sm sm:text-base"
                >
                  Tutup
                </Button>
                <Button 
                  onClick={confirmCollectItem}
                  className="w-full sm:flex-1 bg-primary hover:bg-primary/90 gap-2 text-xs sm:text-sm"
                >
                  <CheckCircle className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                  <span className="hidden sm:inline">Sudah Paham, Ambil Item (+{showItemDetail.importance === 'required' ? '15' : '10'} poin)</span>
                  <span className="sm:hidden">Ambil (+{showItemDetail.importance === 'required' ? '15' : '10'})</span>
                </Button>
              </div>
            </div>
          </Card>
        </div>
      )}
    </div>
  );
};

export default MasjidGame;