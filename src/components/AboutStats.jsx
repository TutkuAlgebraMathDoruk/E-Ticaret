const statsData = [
  { id: 1, value: "15K", label: "Happy Customers" },
  { id: 2, value: "150K", label: "Monthly Visitors" },
  { id: 3, value: "15", label: "Countries Worldwide" },
  { id: 4, value: "100+", label: "Top Partners" },
];

export default function AboutStats() {
  return (
    <section className="w-full bg-white py-16 lg:py-20">
      <div className="w-full max-w-5xl mx-auto px-6 flex flex-col sm:flex-row sm:flex-wrap lg:flex-nowrap items-center justify-between gap-14 sm:gap-10">
        {statsData.map((stat) => (
          <div
            key={stat.id}
            className="w-full sm:w-[45%] lg:w-auto flex flex-col items-center text-center"
          >
            <span className="text-[3.625rem] font-bold leading-[5rem] tracking-[0.2px] text-[#252B42]">
              {stat.value}
            </span>
            <span className="text-base font-bold leading-6 tracking-[0.1px] text-[#737373]">
              {stat.label}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}