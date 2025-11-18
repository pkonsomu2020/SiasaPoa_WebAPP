import { motion } from "framer-motion";

const photos = [
  {
    src: "/community_civic_ed.jpg",
    caption: "Community civic education forums and dialogues",
    tag: "Grassroots",
  },
  {
    src: "/siasapoa_hero3.jpg",
    caption: "Youth volunteers guiding peers through the voter register",
    tag: "Youth Vote",
  },
  {
    src: "/county_partners.jpg",
    caption: "County partners co-create peace and accountability pledges",
    tag: "Partnerships",
  },
];

const PhotoShowcase = () => {
  return (
    <section className="bg-muted/40 py-16">
      <div className="container space-y-10 px-4">
        <div className="mx-auto max-w-3xl text-center">
          <p className="mb-2 text-sm font-semibold uppercase tracking-wide text-primary">Real Stories</p>
          <h2 className="text-3xl font-bold md:text-4xl">Illustrating Civic Action Across Kenya</h2>
          <p className="mt-3 text-muted-foreground">
            From county forums to voter education caravans, every image shares a step toward informed participation and peaceful
            elections.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {photos.map((photo, index) => (
            <motion.div
              key={photo.src}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -6 }}
              className="group relative overflow-hidden rounded-3xl border border-border/60 bg-background shadow-lg"
            >
              <img src={photo.src} alt={photo.caption} className="h-72 w-full object-cover transition duration-500 group-hover:scale-105" loading="lazy" />

              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent opacity-80" />

              <div className="absolute inset-x-0 bottom-0 space-y-3 p-5 text-white">
                <span className="inline-flex rounded-full bg-white/25 px-4 py-1.5 text-sm font-semibold uppercase tracking-wide md:text-base">
                  {photo.tag}
                </span>
                <p className="text-base leading-relaxed md:text-lg">{photo.caption}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PhotoShowcase;

