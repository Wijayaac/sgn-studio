// Case studies shown on /projects and /projects/[slug], newest first.
// Text and years come from the studio's project presentations.

export type ProjectImage = {
  src: string;
  width: number;
  height: number;
  alt: string;
};

export type ProjectSection = {
  title: string;
  paragraphs?: string[];
  list?: string[];
};

export type Project = {
  slug: string;
  name: string;
  year: number;
  location: string;
  type: string;
  cover: ProjectImage;
  sections: ProjectSection[];
  images: ProjectImage[];
};

const image = (slug: string, file: string, width: number, height: number, alt: string): ProjectImage => ({
  src: `/projects/${slug}/${file}.jpg`,
  width,
  height,
  alt,
});

const labuan = (file: string, width: number, height: number, alt: string) => image("labuan-sait-guest-house", file, width, height, `Labuan Sait Guest House, ${alt}`);
const luci = (file: string, width: number, height: number, alt: string) => image("luci-house", file, width, height, `Luci House, ${alt}`);
const holiday = (file: string, width: number, height: number, alt: string) => image("holiday-home-bali", file, width, height, `Holiday Home Bali, ${alt}`);
const ag = (file: string, width: number, height: number, alt: string) => image("ag-house", file, width, height, `AG House, ${alt}`);
const ai = (file: string, width: number, height: number, alt: string) => image("ai-house", file, width, height, `AI House, ${alt}`);
const makan = (file: string, width: number, height: number, alt: string) => image("rumah-makan-tabanan", file, width, height, `Rumah Makan Tabanan, ${alt}`);

export const PROJECTS: Project[] = [
  {
    slug: "labuan-sait-guest-house",
    name: "Labuan Sait Guest House",
    year: 2026,
    location: "Labuan Sait",
    type: "Guest house / rumah sewa / penginapan kecil",
    cover: labuan("cover", 1600, 576, "tampak depan tipe mezzanine"),
    sections: [
      {
        title: "Konsep Tropical Minimalis + Pool",
        paragraphs: [
          "Konsep tropical minimalis dengan base experience oriented adalah sebuah konsep bangunan yang memadupadankan bagaimana fungsi-fungsi bangunan mampu membuat memori yang membekas untuk setiap pengunjung yang datang, menginap maupun hanya sekedar menikmati fasilitas guest house ini.",
        ],
      },
      {
        title: "Keunggulan site",
        list: ["Berada pada posisi kontur datar sehingga meminimalisir cut and fill lahan", "Memiliki orientasi view laut pada ketinggian mulai 6 meter dari bawah"],
      },
      {
        title: "Kelemahan site",
        list: ["Berada pada area rawan genangan air (belum ada drainase)", "Di sebelah timur site merupakan hunian rumah adat Bali", "Sekitar site sudah banyak bangunan hospitality"],
      },
      {
        title: "Program ruang",
        list: [
          "Tipe mezzanine 50 m², total 4 unit",
          "Tipe suite, total 4 unit",
          "Tipe studio, total 3 unit",
          "Lobby & ruang tunggu",
          "Co-working space",
          "Sauna room & ice baths",
          "Pool",
          "BOH",
          "Parking area & entrance gate",
        ],
      },
      {
        title: "Tipe mezzanine 50 m²",
        list: ["Balkon", "Living room", "Kitchen", "Bathroom", "Wardrobe area", "Study table", "Bedroom"],
      },
      {
        title: "Area parkir & entrance",
        list: ["Area parkir dengan paving grass", "Gate layer: pohon Li Kuan Yu, loster, dan solid wall", "Sign guest house bermaterial stainless", "Entrance menggunakan sistem ramp"],
      },
    ],
    images: [
      labuan("6", 1600, 1107, "3D preliminary dan pembagian ruang"),
      labuan("8", 1600, 994, "3D preliminary tipe mezzanine"),
      labuan("7", 1600, 1069, "area parkir dan entrance"),
      labuan("4", 1600, 1169, "analisis potensi site"),
    ],
  },
  {
    slug: "luci-house",
    name: "Luci House",
    year: 2025,
    location: "Baturiti, Tabanan",
    type: "Rumah tinggal semi villa",
    cover: luci("cover", 1240, 930, "perspektif mata burung"),
    sections: [
      {
        title: "Lokasi site",
        paragraphs: ["Kecamatan Baturiti, Kabupaten Tabanan, Bali."],
        list: [
          "Lebar akses jalan 4,61 m, sehingga bisa diakses kendaraan roda 4 dan roda 2",
          "Luas lahan 1.300 m² dengan bentuk bidang tanah persegi panjang",
        ],
      },
      {
        title: "Analisa potensi site",
        paragraphs: [
          "Site merupakan lahan pertanian dengan kontur terasering mengarah ke utara, sehingga titik tertinggi site berada di sebelah selatan.",
          "Jenis tanahnya inceptisol, yang memerlukan perkuatan pondasi hunian yang kokoh.",
          "Kontur terasering dan keinginan klien untuk membuat hunian semi villa sangat memungkinkan, karena bisa mendapat banyak view point dari kamar tidur, living dining, dan tempat aktivitas lainnya.",
        ],
      },
      {
        title: "Positioning massa bangunan",
        list: [
          "Dekat dengan akses jalan sehingga memudahkan mobilitas kendaraan roda 4 dan roda 2",
          "Berada di posisi tanah tertinggi sehingga view bisa dinikmati lebih maksimal",
        ],
      },
      {
        title: "Kebutuhan ruang",
        list: ["Garasi", "Living room", "Dining room", "Large kitchen + pantry", "Powder room", "Bedroom", "Bathroom", "Gudang", "Laundry"],
      },
    ],
    images: [
      luci("14", 1600, 1007, "perspektif mata burung"),
      luci("13", 1600, 927, "tampak depan"),
      luci("15", 1600, 1113, "tampak belakang"),
      luci("16", 1600, 956, "koridor entrance"),
      luci("17", 1600, 1041, "perspektif taman"),
      luci("10", 1600, 1082, "lokasi site"),
      luci("11", 1600, 1111, "analisa potensi site"),
      luci("12", 1600, 1070, "positioning massa bangunan"),
    ],
  },
  {
    slug: "holiday-home-bali",
    name: "Holiday Home Bali",
    year: 2025,
    location: "Jimbaran, Badung",
    type: "Rumah liburan",
    cover: holiday("21", 1600, 1131, "tampak depan"),
    sections: [
      {
        title: "Material pool",
        list: ["Dinding batu karang", "Dinding tekstur camport", "Batu alam palimanan white", "Sistem air pool overflow", "Deck kayu bengkirai"],
      },
      {
        title: "Material laundry room",
        list: ["Laurel Green long stripe mosaic tiles", "Cat dinding beige", "Infiniti Granite lantai Terrazzo White 60x60 cm"],
      },
    ],
    images: [
      holiday("21", 1600, 1131, "tampak depan"),
      holiday("24", 1600, 1148, "pool dan materialnya"),
      holiday("22", 1600, 955, "area parkir"),
      holiday("23", 1600, 1154, "laundry room dan materialnya"),
      holiday("20", 1600, 1232, "layout plan"),
      holiday("19", 830, 1107, "foto situasi lapangan"),
    ],
  },
  {
    slug: "ag-house",
    name: "AG House",
    year: 2024,
    location: "Denpasar Timur",
    type: "Rumah tinggal",
    cover: ag("27", 1600, 844, "tampak depan"),
    sections: [],
    images: [ag("27", 1600, 844, "tampak depan"), ag("28", 1600, 940, "carport dan taman"), ag("26", 1001, 1082, "tampak atas")],
  },
  {
    slug: "ai-house",
    name: "AI House",
    year: 2023,
    location: "Tabanan",
    type: "Rumah tinggal",
    cover: ai("30", 1600, 577, "tampak teras"),
    sections: [],
    images: [ai("30", 1600, 577, "tampak teras"), ai("31", 1600, 428, "tampak depan"), ai("32", 1600, 485, "perspektif depan")],
  },
  {
    slug: "rumah-makan-tabanan",
    name: "Rumah Makan Tabanan",
    year: 2022,
    location: "Tabanan",
    type: "Rumah makan",
    cover: makan("34", 1600, 932, "perspektif depan"),
    sections: [],
    images: [makan("34", 1600, 932, "perspektif depan"), makan("35", 1600, 932, "tampak depan"), makan("36", 1600, 932, "area parkir"), makan("37", 1600, 931, "ruang makan")],
  },
];
