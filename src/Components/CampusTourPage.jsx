import { motion } from "framer-motion";

const categories = [
  {
    label: "Campus Overview",
  },
  {
    label: "Science & Learning",
  },
  {
    label: "Sports & Recreation",
  },
  {
    label: "Transport & Facilities",
  },
  {
    label: "Library",
  },
  {
    label: "Snack Shop",
  },
  {
    label: "Cafeteria",
  },
];

export default function CampusTourPage() {
  return (
    <main className="bg-[#fffefa] text-[#171727]">
      <section className="px-5 pb-4 pt-24 sm:px-8 lg:px-20 lg:pt-32">
        <div className="mx-auto max-w-[1180px]">
          <p className="text-xs font-extrabold uppercase tracking-[0.28em] text-[#6657c8]">
            Ascension Senior High School / Campus Tour
          </p>
          <h1
            className="mt-4 text-[2.35rem] font-bold leading-[1.04] text-[#171727] sm:text-[3.15rem] lg:text-[3.6rem]"
            style={{ fontFamily: "Georgia, 'Times New Roman', serif" }}
          >
            Explore Our Campus
          </h1>
          <p className="mt-4 max-w-[640px] text-base leading-8 text-[#555568]">
            Take a visual tour through our classrooms, science laboratories, sports
            facilities, and the peaceful surroundings that make Ascension Senior High School a place where
            students thrive.
          </p>
        </div>
      </section>

      {categories.map((category) => (
        <section key={category.label} className="px-5 pb-16 sm:px-8 lg:px-20">
          <div className="mx-auto max-w-[1180px]">
            <h2
              className="text-[1.6rem] font-bold leading-tight text-[#171727] sm:text-[2rem]"
              style={{ fontFamily: "Georgia, 'Times New Roman', serif" }}
            >
              {category.label}
            </h2>

          </div>
        </section>
      ))}
    </main>
  );
}
