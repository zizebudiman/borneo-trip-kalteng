import { mkdirSync, writeFileSync } from 'fs';

const OUTPUT_DIR = './output';
mkdirSync(OUTPUT_DIR, { recursive: true });

const API_KEY = 'AIzaSyDl511wEgZen3bVuOmAHbeAvqe9VU22tCQ';
const ENDPOINT = 'https://places.googleapis.com/v1/places:searchText';

const FIELD_MASK = [
  'places.displayName',
  'places.formattedAddress',
  'places.location',
  'places.rating',
  'places.userRatingCount',
  'places.websiteUri',
  'places.nationalPhoneNumber',
  'places.currentOpeningHours',
  'places.regularOpeningHours',
  'places.priceLevel',
  'places.editorialSummary',
  'places.googleMapsUri'
].join(',');

const LOCATIONS = [
  'Palangka Raya',
  'Kotawaringin Barat',
  'Kotawaringin Timur',
  'Kapuas',
  'Barito Selatan',
  'Barito Utara',
  'Barito Timur',
  'Gunung Mas',
  'Katingan',
  'Pulang Pisau',
  'Lamandau',
  'Sukamara',
  'Seruyan',
  'Murung Raya',
];

// WISATA ALAM
const KEYWORDS_WISATA_ALAM = [
  'wisata alam', 'alam', 'tempat wisata alam', 'destinasi alam',
  'air terjun', 'danau', 'pantai', 'bukit', 'gunung',
  'hutan', 'taman nasional', 'goa', 'gua', 'sungai',
  'riam', 'pulau', 'konservasi', 'hutan lindung',
  'wisata outdoor', 'camping', 'tracking', 'trekking',
  'pemandangan alam', 'spot sunrise', 'spot sunset',
  'ekowisata', 'nature tourism', 'waterfall',
  'lake', 'forest', 'mountain', 'beach'
];

// WISATA KULINER
const KEYWORDS_WISATA_KULINER = [
  'wisata kuliner', 'kuliner', 'tempat makan', 'makanan',
  'restoran', 'rumah makan', 'warung', 'cafe', 'kafe',
  'coffee', 'kopi', 'bakso', 'mie', 'sate', 'seafood',
  'ayam bakar', 'ayam goreng', 'nasi goreng',
  'tempat nongkrong', 'makanan khas', 'jajanan',
  'street food', 'food court', 'cafe hits',
  'restaurant', 'culinary', 'food', 'eatery'
];

// WISATA SEJARAH
const KEYWORDS_WISATA_SEJARAH = [
  'wisata sejarah', 'sejarah', 'tempat bersejarah',
  'situs sejarah', 'museum', 'bangunan tua',
  'gedung tua', 'cagar budaya', 'monumen',
  'tugu', 'benteng', 'keraton',
  'peninggalan sejarah', 'situs budaya',
  'historical tourism', 'history',
  'historical place', 'heritage', 'heritage site'
];

// WISATA RELIGI
const KEYWORDS_WISATA_RELIGI = [
  'wisata religi', 'tempat wisata religi', 'objek wisata religi',
  'destinasi religi', 'wisata rohani', 'tempat ibadah',
  'tempat ziarah', 'situs religi', 'bangunan religi',
  'cagar budaya religi', 'masjid', 'mesjid',
  'masjid raya', 'masjid agung', 'masjid besar',
  'masjid bersejarah', 'masjid tua', 'gereja',
  'gereja tua', 'gereja bersejarah', 'katedral',
  'kapel', 'pura', 'pura hindu',
  'pura bersejarah', 'vihara', 'wihara',
  'vihara buddha', 'wihara buddha',
  'klenteng', 'kelenteng',
  'tempat ibadah konghucu',
  'makam religi', 'makam ulama',
  'makam tokoh agama', 'makam keramat',
  'ziarah makam', 'kuburan tua',
  'pemakaman bersejarah',
  'islamic center', 'pusat keagamaan',
  'pusat dakwah', 'pondok pesantren',
  'pesantren bersejarah',
  'religious tourism', 'religious place',
  'religious site', 'place of worship',
  'mosque', 'church', 'temple',
  'monastery', 'shrine'
];

// WISATA BUDAYA
const KEYWORDS_WISATA_BUDAYA = [
  'wisata budaya', 'budaya', 'adat',
  'tradisional', 'rumah adat',
  'seni budaya', 'tarian adat',
  'festival budaya', 'upacara adat',
  'kampung budaya', 'desa budaya',
  'suku dayak', 'budaya lokal',
  'cultural tourism', 'culture',
  'traditional village', 'traditional house'
];

// WISATA BELANJA
const KEYWORDS_WISATA_BELANJA = [
  'wisata belanja', 'belanja',
  'shopping', 'pusat belanja',
  'mall', 'pasar',
  'pasar tradisional', 'pasar modern',
  'toko oleh oleh', 'souvenir',
  'oleh oleh', 'shopping center',
  'plaza', 'minimarket', 'supermarket'
];

// WISATA EDUKASI
const KEYWORDS_WISATA_EDUKASI = [
  'wisata edukasi', 'edukasi',
  'pendidikan', 'tempat belajar',
  'science center', 'planetarium',
  'museum pendidikan',
  'kebun binatang', 'observatorium',
  'wisata ilmu', 'education tourism',
  'educational tourism'
];

// WISATA BUATAN
const KEYWORDS_WISATA_BUATAN = [
  'wisata buatan', 'tempat rekreasi',
  'waterpark', 'kolam renang',
  'theme park', 'taman bermain',
  'wahana', 'rekreasi keluarga',
  'playground', 'taman kota',
  'wisata modern', 'artificial tourism'
];

// WISATA DESA
const KEYWORDS_WISATA_DESA = [
  'wisata desa', 'desa wisata',
  'kampung wisata', 'agrowisata',
  'wisata pedesaan',
  'wisata pertanian',
  'village tourism', 'rural tourism'
];

// AKOMODASI
const KEYWORDS_AKOMODASI = [
  'akomodasi', 'hotel',
  'penginapan', 'resort',
  'villa', 'guest house',
  'guesthouse', 'homestay',
  'hostel', 'tempat menginap',
  'hotel bintang', 'villa keluarga',
  'resort wisata',
  'accommodation',
  'hotel room', 'lodging'
];

// PENGINAPAN
const KEYWORDS_PENGINAPAN = [
  'penginapan', 'tempat menginap',
  'hotel', 'villa',
  'homestay', 'hostel',
  'guest house', 'guesthouse',
  'kost harian', 'resort',
  'room', 'staycation', 'lodging'
];

async function searchPlacesAll(query) {
  let allPlaces = [];
  let pageToken = null;
  do {
    const body = {
      textQuery: query,
      languageCode: 'id',
      pageSize: 20,
    };
  if (pageToken) body.pageToken = pageToken;
    const res = await fetch(ENDPOINT, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'X-Goog-Api-Key': API_KEY,
        'X-Goog-FieldMask': FIELD_MASK,
      },
      body: JSON.stringify(body),
    });
  if (!res.ok) {
      throw new Error(`HTTP ${res.status}: ${await res.text()}`);
    }
    const data = await res.json();
  if (data.places) {
      allPlaces.push(...data.places);
    }
    pageToken = data.nextPageToken;
  if (pageToken) {
      console.log("➡️ Halaman berikutnya...");
      await new Promise(r => setTimeout(r, 2000));
    }
  } while (pageToken);
  return allPlaces;
}

function mapPlace(place, lokasi) {
  return {
    nama_destinasi: place.displayName?.text || null,
    kategori_wisata: "Wisata Religi",
    alamat_lengkap: place.formattedAddress || null,
    kabupaten_kota: lokasi,
    koordinat: place.location
      ? {
          latitude: place.location.latitude,
          longitude: place.location.longitude
        }
      : null,
    deskripsi_singkat: place.editorialSummary?.text || null,
    jam_operasional:
      place.regularOpeningHours?.weekdayDescriptions ||
      place.currentOpeningHours?.weekdayDescriptions ||
      null,
    harga_tiket_masuk: place.priceLevel || null,
    fasilitas: null,
    kontak: {
      telepon: place.nationalPhoneNumber || null,
      website: place.websiteUri || null,
    },
    rating: place.rating || null,
    jumlah_ulasan: place.userRatingCount || null,
    sumber_url: place.googleMapsUri || null,
  };
}

function sleep(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

async function main() {
  const allResults = [];
  const seen = new Set();
  for (const lokasi of LOCATIONS) {
    for (const keyword of KEYWORDS) {
      const query = `${keyword} di ${lokasi}, Kalimantan Tengah`;
      console.log(`\n🔍 Fetching: ${query}`);
      try {
        const places = await searchPlacesAll(query);
        for (const place of places) {
          const key = place.googleMapsUri || place.formattedAddress;
          if (key && seen.has(key)) continue;
          if (key) seen.add(key);
          const mapped = mapPlace(place, lokasi);
          allResults.push(mapped);
        }
        console.log(`✔ Total dari query ini: ${places.length}`);
      } catch (err) {
        console.error(`❌ ERROR: ${err.message}`);
      }
      await sleep(500);
    }
  }

  writeFileSync(
    `${OUTPUT_DIR}/wisata_religi_kalimantan_tengah.json`,
    JSON.stringify(allResults, null, 2)
  );

  console.log(`\n✅ SELESAI! Total data: ${allResults.length}`);
}

main();