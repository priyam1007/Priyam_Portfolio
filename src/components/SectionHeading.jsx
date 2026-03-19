function SectionHeading({ label, title, description, align = "left" }) {
  const isCentered = align === "center";

  return (
    <div
      className={[
        "space-y-5",
        isCentered ? "mx-auto max-w-3xl text-center" : "max-w-2xl",
      ].join(" ")}
      data-reveal
    >
      <span className="eyebrow">{label}</span>
      <div className="space-y-4">
        <h2 className="font-display text-3xl font-semibold text-white sm:text-4xl lg:text-5xl">
          {title}
        </h2>
        <p className="text-base leading-7 text-slate-300 sm:text-lg">
          {description}
        </p>
      </div>
    </div>
  );
}

export default SectionHeading;
