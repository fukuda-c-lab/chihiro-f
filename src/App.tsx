import { motion } from "motion/react";
import { User, Briefcase, GraduationCap, Heart, Film } from "lucide-react";

export default function App() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.6,
        ease: "easeOut",
      },
    },
  };

  return (
    <div className="min-h-screen bg-[#f5f5f0] text-[#1a1a1a] font-serif selection:bg-[#5A5A40] selection:text-white">
      <main className="max-w-4xl mx-auto px-6 py-20 md:py-32">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="space-y-16"
        >
          {/* Hero Section */}
          <motion.section variants={itemVariants} className="space-y-4">
            <div className="flex items-center gap-3 text-[#5A5A40] mb-2">
              <span className="h-px w-12 bg-[#5A5A40]/30" />
              <span className="text-sm uppercase tracking-widest font-sans font-semibold">Introduction</span>
            </div>
            <h1 className="text-6xl md:text-8xl font-light tracking-tight leading-none">
              福田千尋
            </h1>
            <p className="text-xl md:text-2xl text-[#1a1a1a]/60 italic">
              Chihiro Fukuda
            </p>
          </motion.section>

          {/* Details Grid */}
          <motion.section variants={itemVariants} className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="p-8 bg-white rounded-[32px] shadow-sm border border-[#1a1a1a]/5 space-y-4">
              <div className="flex items-center gap-3 text-[#5A5A40]">
                <Briefcase size={20} />
                <h2 className="font-sans font-semibold text-sm uppercase tracking-wider">Professional</h2>
              </div>
              <p className="text-2xl leading-relaxed">
                HR-Tech課で<br />
                <span className="text-[#5A5A40]">求人広告運用</span>を行っております。
              </p>
            </div>

            <div className="p-8 bg-white rounded-[32px] shadow-sm border border-[#1a1a1a]/5 space-y-4">
              <div className="flex items-center gap-3 text-[#5A5A40]">
                <GraduationCap size={20} />
                <h2 className="font-sans font-semibold text-sm uppercase tracking-wider">Batch</h2>
              </div>
              <p className="text-2xl leading-relaxed">
                11期生
              </p>
            </div>
          </motion.section>

          {/* Hobbies & Personal */}
          <motion.section variants={itemVariants} className="space-y-8">
            <div className="p-8 bg-[#5A5A40] text-white rounded-[32px] shadow-lg space-y-6">
              <div className="flex items-center gap-3 opacity-80">
                <Heart size={20} />
                <h2 className="font-sans font-semibold text-sm uppercase tracking-wider">Hobbies</h2>
              </div>
              <div className="space-y-4">
                <p className="text-3xl md:text-4xl font-light leading-tight">
                  有名な漫画を読むこと
                </p>
                <div className="h-px w-full bg-white/20" />
                <div className="flex items-start gap-4">
                  <Film className="mt-1 shrink-0" size={24} />
                  <p className="text-xl opacity-90 italic">
                    「スラムダンクの映画を心待ちにしています」
                  </p>
                </div>
              </div>
            </div>
          </motion.section>

          {/* Footer */}
          <motion.footer variants={itemVariants} className="pt-16 border-t border-[#1a1a1a]/10 flex justify-between items-center text-sm font-sans text-[#1a1a1a]/40">
            <p>© 2026 Chihiro Fukuda</p>
            <div className="flex gap-6">
              <span className="hover:text-[#5A5A40] cursor-pointer transition-colors">Portfolio</span>
              <span className="hover:text-[#5A5A40] cursor-pointer transition-colors">Contact</span>
            </div>
          </motion.footer>
        </motion.div>
      </main>

      {/* Background Decorative Element */}
      <div className="fixed top-0 right-0 -z-10 opacity-5 pointer-events-none">
        <div className="text-[20vw] font-serif font-black select-none transform translate-x-1/4 -translate-y-1/4">
          福田
        </div>
      </div>
    </div>
  );
}
