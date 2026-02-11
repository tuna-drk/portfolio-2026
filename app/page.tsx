"use client";

import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef, useState, useEffect } from "react";

// Animasyonlu Bölüm Component'i
function AnimatedSection({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 50 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
      transition={{ duration: 0.6, delay, ease: [0.21, 1.11, 0.81, 0.99] }}
    >
      {children}
    </motion.div>
  );
}

// Animasyonlu Kart Component'i
function AnimatedCard({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30, scale: 0.95 }}
      animate={isInView ? { opacity: 1, y: 0, scale: 1 } : { opacity: 0, y: 30, scale: 0.95 }}
      transition={{ duration: 0.5, delay, ease: "easeOut" }}
    >
      {children}
    </motion.div>
  );
}

export default function Home() {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Sayfa yüklendiğinde loading'i kaldır
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 2000); // 2 saniye göster

    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      {/* Loading Screen */}
      <AnimatePresence>
        {isLoading && (
          <motion.div
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black"
          >
            {/* Subtle Background Pattern */}
            <div className="absolute inset-0 opacity-5">
              <div className="absolute inset-0 bg-[linear-gradient(90deg,transparent_0%,rgba(255,255,255,0.1)_50%,transparent_100%)] animate-[shimmer_3s_infinite]" />
            </div>

            <div className="relative z-10 text-center">
              {/* Elegant Initials Logo */}
              <motion.div
                className="mb-12"
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.8, ease: [0.21, 1.11, 0.81, 0.99] }}
              >
                <div className="relative mx-auto h-24 w-24">
                  {/* Outer Ring */}
                  <motion.div
                    className="absolute inset-0 rounded-full border-2 border-zinc-700"
                    initial={{ rotate: 0 }}
                    animate={{ rotate: 360 }}
                    transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                  />
                  {/* Inner Ring */}
                  <motion.div
                    className="absolute inset-4 rounded-full border border-zinc-600"
                    initial={{ rotate: 0 }}
                    animate={{ rotate: -360 }}
                    transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
                  />
                  {/* Center Initials */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="text-3xl font-light tracking-wider text-white">KD</span>
                  </div>
                </div>
              </motion.div>

              {/* Welcome Message */}
              <motion.h1
                className="mb-3 font-serif text-5xl font-light italic tracking-wide text-white md:text-6xl lg:text-7xl"
                initial={{ y: 30, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.4, duration: 0.8, ease: [0.21, 1.11, 0.81, 0.99] }}
              >
                Hoşgeldiniz
              </motion.h1>

              {/* Subtitle */}
              <motion.p
                className="mb-12 font-serif text-lg font-light italic tracking-widest text-zinc-400 md:text-xl"
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.6, duration: 0.8 }}
              >
                Portfolio Yükleniyor
              </motion.p>

              {/* Elegant Progress Bar */}
              <motion.div
                className="mx-auto h-px w-80 overflow-hidden bg-zinc-800"
                initial={{ opacity: 0, width: 0 }}
                animate={{ opacity: 1, width: "20rem" }}
                transition={{ delay: 0.8, duration: 0.6 }}
              >
                <motion.div
                  className="h-full bg-gradient-to-r from-transparent via-white to-transparent"
                  initial={{ width: 0 }}
                  animate={{ width: "100%" }}
                  transition={{ duration: 2, ease: "easeInOut" }}
                />
              </motion.div>

              {/* Decorative Dots */}
              <motion.div
                className="mt-8 flex justify-center gap-2"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1 }}
              >
                {[0, 1, 2].map((i) => (
                  <motion.div
                    key={i}
                    className="h-1 w-1 rounded-full bg-zinc-600"
                    animate={{
                      opacity: [0.3, 1, 0.3],
                      scale: [1, 1.2, 1],
                    }}
                    transition={{
                      duration: 1.5,
                      repeat: Infinity,
                      delay: i * 0.2,
                      ease: "easeInOut",
                    }}
                  />
                ))}
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="relative min-h-screen overflow-hidden bg-black">
      
      <main className="relative z-10 container mx-auto px-4 py-16 md:px-8 md:py-24">
        {/* Hero Section - İsim ve Başlık */}
        <motion.section 
          className="relative mb-20 overflow-hidden rounded-3xl py-20 text-center md:py-32"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          {/* Subtle Background Gradient */}
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-zinc-900/30 to-transparent opacity-50" />
          
          <motion.div 
            className="relative mb-12 inline-block"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.21, 1.11, 0.81, 0.99] }}
          >
            {/* Profil Fotoğrafı - Enhanced */}
            <div className="relative mx-auto">
              {/* Outer Glow Ring */}
              <motion.div
                className="absolute inset-0 mx-auto h-40 w-40 rounded-full bg-gradient-to-r from-blue-500/20 via-purple-500/20 to-pink-500/20 blur-xl md:h-48 md:w-48"
                animate={{
                  scale: [1, 1.1, 1],
                  opacity: [0.3, 0.5, 0.3],
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              />
              <div className="relative mx-auto h-32 w-32 overflow-hidden rounded-full border-2 border-zinc-700/50 shadow-2xl backdrop-blur-sm md:h-40 md:w-40">
                <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-zinc-800 via-zinc-900 to-black text-3xl font-light tracking-wider text-zinc-300 md:text-4xl">
                  KD
                </div>
              </div>
            </div>
          </motion.div>
          
          {/* Name with Elegant Typography */}
          <motion.div
            className="mb-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3, ease: [0.21, 1.11, 0.81, 0.99] }}
          >
            <h1 className="mb-2 font-serif text-5xl font-light tracking-tight text-white md:text-7xl lg:text-8xl">
              <span className="block">Kadir</span>
              <span className="block italic text-zinc-400">Durak</span>
          </h1>
          </motion.div>
          
          {/* Title with Divider */}
          <motion.div
            className="mb-8"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4, ease: [0.21, 1.11, 0.81, 0.99] }}
          >
            <div className="mb-4 flex items-center justify-center gap-4">
              <div className="h-px w-16 bg-gradient-to-r from-transparent to-zinc-700" />
              <h2 className="font-serif text-xl font-light italic tracking-widest text-zinc-400 md:text-2xl">
                Backend Developer & Data Analyst Enthusiast
              </h2>
              <div className="h-px w-16 bg-gradient-to-l from-transparent to-zinc-700" />
            </div>
          </motion.div>
          
          {/* Description */}
          <motion.div
            className="mx-auto max-w-3xl px-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5, ease: [0.21, 1.11, 0.81, 0.99] }}
          >
            <p className="text-base leading-relaxed text-zinc-300 md:text-lg lg:text-xl">
              Yazılım dünyasına alaylı bir geliştirici olarak dahil oldum. Veri analisti olma hedefimle paralel olarak, verinin mutfağına yani Backend ve veritabanı yönetimine odaklanıyorum. SQL ile veriyi sorgulama ve anlamlandırma konusundaki merakım, beni bu alanda sürekli daha derin projeler üretmeye itiyor.
            </p>
          </motion.div>

          {/* Quick Stats / Featured Info */}
          <motion.div
            className="mt-12 grid grid-cols-2 gap-6 md:grid-cols-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7, duration: 0.6 }}
          >
            {[
              { label: "Projeler", value: "2+" },
              { label: "Sertifikalar", value: "7" },
              { label: "Teknolojiler", value: "10+" },
              { label: "Deneyim", value: "2+ Yıl" },
            ].map((stat, i) => (
              <motion.div
                key={stat.label}
                className="text-center"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.8 + i * 0.1 }}
              >
                <div className="text-2xl font-light text-white md:text-3xl">{stat.value}</div>
                <div className="mt-1 text-xs font-light tracking-widest text-zinc-500 md:text-sm">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </motion.div>

          {/* CTA Buttons */}
          <motion.div
            className="mt-12 flex flex-wrap justify-center gap-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.1, duration: 0.6 }}
          >
            <motion.a
              href="https://github.com/tuna-drk"
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-2 rounded-full border border-zinc-700 bg-zinc-900/50 px-6 py-3 text-sm font-light tracking-wide text-white backdrop-blur-sm transition-all hover:border-zinc-600 hover:bg-zinc-800/50"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <span>GitHub'ı Görüntüle</span>
              <span className="transition-transform group-hover:translate-x-1">→</span>
            </motion.a>
            <motion.a
              href="https://www.linkedin.com/in/kadir-d-946095378/?isSelfProfile=true"
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-2 rounded-full border border-zinc-700 bg-zinc-900/50 px-6 py-3 text-sm font-light tracking-wide text-white backdrop-blur-sm transition-all hover:border-zinc-600 hover:bg-zinc-800/50"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <span>LinkedIn'de Bağlan</span>
              <span className="transition-transform group-hover:translate-x-1">→</span>
            </motion.a>
          </motion.div>
        </motion.section>

        {/* Tech Stack Overview - Quick View */}
        <AnimatedSection>
          <section className="mb-20">
            <motion.h2 
              className="mb-8 text-center text-3xl font-light tracking-wide text-white md:text-4xl"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6 }}
            >
              Teknolojiler
            </motion.h2>
            <motion.div 
              className="rounded-2xl border border-zinc-800 bg-zinc-900/50 p-8 backdrop-blur-sm md:p-12"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <div className="grid grid-cols-2 gap-6 md:grid-cols-4 lg:grid-cols-5">
                {[
                  "C#",
                  "ASP.NET Core",
                  "SQL Server",
                  "Entity Framework",
                  "Next.js",
                  "TypeScript",
                  "React",
                  "Tailwind CSS",
                  "Git",
                  "RESTful API",
                ].map((tech, i) => (
                  <motion.div
                    key={tech}
                    className="rounded-lg border border-zinc-700/50 bg-zinc-800/30 p-4 text-center backdrop-blur-sm transition-all hover:border-zinc-600 hover:bg-zinc-800/50"
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.05 }}
                  >
                    <span className="text-sm font-light text-zinc-300">{tech}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </section>
        </AnimatedSection>

        {/* Hakkımda Bölümü */}
        <AnimatedSection>
          <section className="mb-20">
            <motion.h2 
              className="mb-8 text-center text-3xl font-light tracking-wide text-white md:text-4xl"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6 }}
            >
              Hakkımda
            </motion.h2>
            <motion.div 
              className="rounded-2xl border border-zinc-800 bg-zinc-900/50 p-8 backdrop-blur-sm md:p-12"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <div className="space-y-6 text-base leading-relaxed text-zinc-300 md:text-lg">
                <p>
                  I build my career on a dynamic perspective that combines the discipline of the field with the analytical power of data. My experience as a Football Referee under the Turkish Football Federation has instilled in me the ability to make critical decisions in seconds, manage crises effectively, and maintain unwavering work discipline in the most challenging moments.
                </p>
                <p>
                  When I entered the software world, I focused on transforming this discipline into technical expertise. I deepened my knowledge in C# and Backend development, gaining expertise in API design, software architecture, and fundamental data technologies like SQL. I continue my Computer Programming education to complement this technical proficiency with an academic foundation.
                </p>
                <p>
                  Today, I advance the structural logic I've built in the backend world by aiming to become a Data Analyst who not only processes data but also extracts strategic insights. I focus on producing meaningful and scalable solutions from complex datasets by blending modern software standards with data analytics tools.
                </p>
              </div>
            </motion.div>
          </section>
        </AnimatedSection>

        {/* Beceriler Bölümü */}
        <AnimatedSection>
          <section className="mb-20">
            <motion.h2 
              className="mb-4 text-center text-3xl font-light tracking-wide text-white md:text-4xl"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6 }}
            >
              Temel Beceriler
            </motion.h2>
            <motion.p
              className="mb-8 text-center text-sm font-light tracking-widest text-zinc-500"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
            >
              YETKİNLİK SEVİYELERİ
            </motion.p>
            <div className="rounded-2xl border border-zinc-800 bg-zinc-900/50 p-8 backdrop-blur-sm md:p-12">
              <div className="grid gap-6 md:grid-cols-2">
                {/* C# */}
                <AnimatedCard delay={0}>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-lg font-light text-white">C#</span>
                      <span className="text-xs font-light tracking-widest text-zinc-500">ÇOK İYİ</span>
                    </div>
                    <div className="flex gap-1">
                      {[...Array(5)].map((_, i) => (
                        <div
                          key={i}
                          className={`h-1.5 flex-1 rounded ${
                            i < 4
                              ? "bg-gradient-to-r from-blue-500 to-purple-500"
                              : "bg-zinc-800"
                          }`}
                        />
                      ))}
                    </div>
                  </div>
                </AnimatedCard>

                {/* SQL */}
                <AnimatedCard delay={0.1}>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-lg font-light text-white">SQL</span>
                      <span className="text-xs font-light tracking-widest text-zinc-500">İYİ</span>
                    </div>
                    <div className="flex gap-1">
                      {[...Array(5)].map((_, i) => (
                        <div
                          key={i}
                          className={`h-1.5 flex-1 rounded ${
                            i < 3
                              ? "bg-gradient-to-r from-green-500 to-emerald-500"
                              : "bg-zinc-800"
                          }`}
                        />
                      ))}
                    </div>
                  </div>
                </AnimatedCard>

                {/* HTML */}
                <AnimatedCard delay={0.2}>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-lg font-light text-white">HTML</span>
                      <span className="text-xs font-light tracking-widest text-zinc-500">İYİ</span>
                    </div>
                    <div className="flex gap-1">
                      {[...Array(5)].map((_, i) => (
                        <div
                          key={i}
                          className={`h-1.5 flex-1 rounded ${
                            i < 3
                              ? "bg-gradient-to-r from-orange-500 to-red-500"
                              : "bg-zinc-800"
                          }`}
                        />
                      ))}
                    </div>
                  </div>
                </AnimatedCard>

                {/* CSS */}
                <AnimatedCard delay={0.3}>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-lg font-light text-white">CSS</span>
                      <span className="text-xs font-light tracking-widest text-zinc-500">İYİ</span>
                    </div>
                    <div className="flex gap-1">
                      {[...Array(5)].map((_, i) => (
                        <div
                          key={i}
                          className={`h-1.5 flex-1 rounded ${
                            i < 3
                              ? "bg-gradient-to-r from-blue-400 to-cyan-500"
                              : "bg-zinc-800"
                          }`}
                        />
                      ))}
                    </div>
                  </div>
                </AnimatedCard>

                {/* Nesne Yönelimli Programlama */}
                <AnimatedCard delay={0.4}>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-lg font-light text-white">
                        Nesne Yönelimli Programlama
                      </span>
                      <span className="text-xs font-light tracking-widest text-zinc-500">ÇOK İYİ</span>
                    </div>
                    <div className="flex gap-1">
                      {[...Array(5)].map((_, i) => (
                        <div
                          key={i}
                          className={`h-1.5 flex-1 rounded ${
                            i < 4
                              ? "bg-gradient-to-r from-purple-500 to-pink-500"
                              : "bg-zinc-800"
                          }`}
                        />
                      ))}
                    </div>
                  </div>
                </AnimatedCard>

                {/* ASP.NET MVC Geliştirme */}
                <AnimatedCard delay={0.5}>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-lg font-light text-white">
                        ASP.NET MVC Geliştirme
                      </span>
                      <span className="text-xs font-light tracking-widest text-zinc-500">ÇOK İYİ</span>
                    </div>
                    <div className="flex gap-1">
                      {[...Array(5)].map((_, i) => (
                        <div
                          key={i}
                          className={`h-1.5 flex-1 rounded ${
                            i < 4
                              ? "bg-gradient-to-r from-indigo-500 to-blue-500"
                              : "bg-zinc-800"
                          }`}
                        />
                      ))}
                    </div>
                  </div>
                </AnimatedCard>
              </div>
            </div>
          </section>
        </AnimatedSection>

        {/* Projeler Bölümü */}
        <AnimatedSection>
          <section className="mb-20">
            <motion.h2 
              className="mb-8 text-3xl font-bold text-zinc-900 dark:text-white md:text-4xl"
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5 }}
            >
              Projelerim
            </motion.h2>
            <div className="space-y-4">
              {/* GalleryApp */}
              <AnimatedCard delay={0}>
                <div className="group rounded-xl border border-zinc-200 bg-white p-6 transition-all hover:border-zinc-300 hover:shadow-lg dark:border-zinc-800 dark:bg-zinc-900 md:p-8">
                  <div className="mb-3 flex items-start justify-between">
                    <div className="flex-1">
                      <div className="mb-2 flex items-center gap-3">
                        <h3 className="text-xl font-semibold text-blue-600 dark:text-blue-400 md:text-2xl">
                          GalleryApp
                        </h3>
                        <span className="rounded-full border border-zinc-300 bg-zinc-100 px-2.5 py-0.5 text-xs font-medium text-zinc-700 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-300">
                          Public
                        </span>
                      </div>
                      <p className="mb-4 text-zinc-600 dark:text-zinc-400">
                        Modern, siyah temalı bir araba ve fotoğraf galerisi uygulaması. Admin ve müşteri rolleri ile kapsamlı içerik yönetimi. Glassmorphism efektleri ve neon animasyonlarla zenginleştirilmiş kullanıcı deneyimi sunar.
                      </p>
                      <div className="mb-4">
                        <div className="mb-3 flex items-center gap-2">
                          <span className="text-lg">✨</span>
                          <h4 className="text-base font-semibold text-zinc-900 dark:text-white">Özellikler</h4>
                        </div>
                        <div className="ml-7 space-y-3 border-l-2 border-zinc-200 pl-4 dark:border-zinc-700">
                          {/* Modern UI/UX */}
                          <div>
                            <div className="mb-1 flex items-center gap-2">
                              <span className="text-sm">🎨</span>
                              <span className="text-sm font-semibold text-zinc-900 dark:text-white">Modern UI/UX</span>
                            </div>
                            <ul className="ml-6 list-disc space-y-1 text-sm text-zinc-600 dark:text-zinc-400">
                              <li>Siyah tema ile glassmorphism efektleri</li>
                              <li>Neon butonlar ve animasyonlar</li>
                              <li>Responsive tasarım</li>
                              <li>Bootstrap 5 + Font Awesome</li>
                            </ul>
                          </div>
                          
                          {/* Kimlik Doğrulama Sistemi */}
                          <div>
                            <div className="mb-1 flex items-center gap-2">
                              <span className="text-sm">🔒</span>
                              <span className="text-sm font-semibold text-zinc-900 dark:text-white">Kimlik Doğrulama Sistemi</span>
                            </div>
                            <ul className="ml-6 list-disc space-y-1 text-sm text-zinc-600 dark:text-zinc-400">
                              <li>ASP.NET Core Identity entegrasyonu</li>
                              <li>Admin ve Customer rolleri</li>
                              <li>Giriş/Çıkış sistemi</li>
                              <li>Yetkilendirme kontrolü</li>
                            </ul>
                          </div>
                          
                          {/* Araba Galerisi */}
                          <div>
                            <div className="mb-1 flex items-center gap-2">
                              <span className="text-sm">🚗</span>
                              <span className="text-sm font-semibold text-zinc-900 dark:text-white">Araba Galerisi</span>
                            </div>
                            <ul className="ml-6 list-disc space-y-1 text-sm text-zinc-600 dark:text-zinc-400">
                              <li>BMW, Mercedes, Audi gibi markalar</li>
                              <li>Detaylı araba bilgileri (marka, model, yıl, motor)</li>
                              <li>Kategori sistemi</li>
                              <li>CRUD işlemleri (Admin)</li>
                            </ul>
                          </div>
                        </div>
                      </div>
                      <div className="mb-4">
                        <div className="mb-2 flex items-center gap-2">
                          <span className="text-lg">🔧</span>
                          <h4 className="text-base font-semibold text-zinc-900 dark:text-white">Teknolojiler</h4>
                        </div>
                        <div className="ml-7 space-y-1 border-l-2 border-zinc-200 pl-4 dark:border-zinc-700">
                          <p className="text-sm text-zinc-600 dark:text-zinc-400">
                            <span className="font-medium">Backend:</span> ASP.NET Core 8.0
                          </p>
                          <p className="text-sm text-zinc-600 dark:text-zinc-400">
                            <span className="font-medium">Veritabanı:</span> SQL Server + Entity Framework Core
                          </p>
                          <p className="text-sm text-zinc-600 dark:text-zinc-400">
                            <span className="font-medium">Frontend:</span> Bootstrap 5, HTML5, CSS3, JavaScript
                          </p>
                          <p className="text-sm text-zinc-600 dark:text-zinc-400">
                            <span className="font-medium">Kimlik:</span> ASP.NET Core Identity
                          </p>
                          <p className="text-sm text-zinc-600 dark:text-zinc-400">
                            <span className="font-medium">İkonlar:</span> Font Awesome 6.0
          </p>
        </div>
                      </div>
                      <div className="mb-3 flex items-center gap-2">
                        <span className="h-3 w-3 rounded-full bg-orange-500"></span>
                        <span className="text-sm text-zinc-500 dark:text-zinc-400">HTML</span>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4 text-sm text-zinc-500 dark:text-zinc-400">
                      <span>Updated on Sep 14, 2025</span>
                    </div>
                    <a
                      href="https://github.com/tuna-drk/GalleryApp"
            target="_blank"
            rel="noopener noreferrer"
                      className="rounded-lg border border-zinc-300 bg-white px-4 py-1.5 text-sm font-medium text-zinc-700 transition-colors hover:bg-zinc-50 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-300 dark:hover:bg-zinc-700"
                    >
                      GitHub'da Görüntüle →
                    </a>
                  </div>
                </div>
              </AnimatedCard>

              {/* NO-R */}
              <AnimatedCard delay={0.1}>
                <div className="group rounded-xl border border-zinc-200 bg-white p-6 transition-all hover:border-zinc-300 hover:shadow-lg dark:border-zinc-800 dark:bg-zinc-900 md:p-8">
                  <div className="mb-3 flex items-start justify-between">
                    <div className="flex-1">
                      <div className="mb-2 flex items-center gap-3">
                        <h3 className="text-xl font-semibold text-blue-600 dark:text-blue-400 md:text-2xl">
                          NO-R
                        </h3>
                        <span className="rounded-full border border-zinc-300 bg-zinc-100 px-2.5 py-0.5 text-xs font-medium text-zinc-700 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-300">
                          Private
                        </span>
                      </div>
                      <p className="mb-4 text-zinc-600 dark:text-zinc-400">
                        Modern ve profesyonel bir moda markası web sitesi. Minimal tasarım, SEO optimizasyonu ve erişilebilirlik odaklı geliştirilmiş koleksiyon tanıtım platformu. SS26 ve FW26 koleksiyonlarını etkileyici bir şekilde sergiler.
                      </p>
                      <div className="mb-4">
                        <div className="mb-3 flex items-center gap-2">
                          <span className="text-lg">🚀</span>
                          <h4 className="text-base font-semibold text-zinc-900 dark:text-white">Özellikler</h4>
                        </div>
                        <div className="ml-7 space-y-3 border-l-2 border-zinc-200 pl-4 dark:border-zinc-700">
                          {/* Ana Özellikler */}
                          <div>
                            <div className="mb-1 flex items-center gap-2">
                              <span className="text-sm">✨</span>
                              <span className="text-sm font-semibold text-zinc-900 dark:text-white">Ana Özellikler</span>
                            </div>
                            <ul className="ml-6 list-disc space-y-1 text-sm text-zinc-600 dark:text-zinc-400">
                              <li>Modern Tasarım: Minimal ve şık kullanıcı arayüzü</li>
                              <li>Responsive Tasarım: Tüm cihazlarda mükemmel görünüm</li>
                              <li>Animasyonlar: Smooth scroll ve hover efektleri</li>
                              <li>SEO Optimizasyonu: Meta etiketler ve yapılandırılmış veri</li>
                              <li>Erişilebilirlik: ARIA etiketleri ve klavye navigasyonu</li>
                            </ul>
                          </div>
                        </div>
                      </div>
                      <div className="mb-4">
                        <div className="mb-3 flex items-center gap-2">
                          <span className="text-lg">📄</span>
                          <h4 className="text-base font-semibold text-zinc-900 dark:text-white">Sayfalar</h4>
                        </div>
                        <div className="ml-7 space-y-1 border-l-2 border-zinc-200 pl-4 dark:border-zinc-700">
                          <p className="text-sm text-zinc-600 dark:text-zinc-400">
                            <span className="font-medium">Ana Sayfa:</span> Marka tanıtımı ve koleksiyon önizlemeleri
                          </p>
                          <p className="text-sm text-zinc-600 dark:text-zinc-400">
                            <span className="font-medium">SS26 Koleksiyonu:</span> İlkbahar-Yaz koleksiyonu
                          </p>
                          <p className="text-sm text-zinc-600 dark:text-zinc-400">
                            <span className="font-medium">FW26 Koleksiyonu:</span> Sonbahar-Kış koleksiyonu
                          </p>
                          <p className="text-sm text-zinc-600 dark:text-zinc-400">
                            <span className="font-medium">Hakkımızda:</span> Marka hikayesi ve değerler
                          </p>
                          <p className="text-sm text-zinc-600 dark:text-zinc-400">
                            <span className="font-medium">İletişim:</span> İletişim formu ve bilgileri
                          </p>
                          <p className="text-sm text-zinc-600 dark:text-zinc-400">
                            <span className="font-medium">404 Hata Sayfası:</span> Kullanıcı dostu hata sayfası
                          </p>
                        </div>
                      </div>
                      <div className="mb-4">
                        <div className="mb-2 flex items-center gap-2">
                          <span className="text-lg">🔧</span>
                          <h4 className="text-base font-semibold text-zinc-900 dark:text-white">Teknik Özellikler</h4>
                        </div>
                        <div className="ml-7 space-y-1 border-l-2 border-zinc-200 pl-4 dark:border-zinc-700">
                          <p className="text-sm text-zinc-600 dark:text-zinc-400">
                            <span className="font-medium">.NET 8.0:</span> En güncel .NET framework
                          </p>
                          <p className="text-sm text-zinc-600 dark:text-zinc-400">
                            <span className="font-medium">ASP.NET Core MVC:</span> Modern web uygulama mimarisi
                          </p>
                          <p className="text-sm text-zinc-600 dark:text-zinc-400">
                            <span className="font-medium">Entity Framework:</span> Veritabanı işlemleri
                          </p>
                          <p className="text-sm text-zinc-600 dark:text-zinc-400">
                            <span className="font-medium">Bootstrap 5:</span> Responsive CSS framework
                          </p>
                          <p className="text-sm text-zinc-600 dark:text-zinc-400">
                            <span className="font-medium">FontAwesome:</span> İkon kütüphanesi
                          </p>
                          <p className="text-sm text-zinc-600 dark:text-zinc-400">
                            <span className="font-medium">Service Worker:</span> PWA desteği
                          </p>
                        </div>
                      </div>
                      <div className="mb-3 flex items-center gap-2">
                        <span className="h-3 w-3 rounded-full bg-orange-500"></span>
                        <span className="text-sm text-zinc-500 dark:text-zinc-400">HTML</span>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4 text-sm text-zinc-500 dark:text-zinc-400">
                      <span>Updated on Aug 31, 2025</span>
                    </div>
                    <a
                      href="https://github.com/tuna-drk/NO-R"
            target="_blank"
            rel="noopener noreferrer"
                      className="rounded-lg border border-zinc-300 bg-white px-4 py-1.5 text-sm font-medium text-zinc-700 transition-colors hover:bg-zinc-50 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-300 dark:hover:bg-zinc-700"
                    >
                      GitHub'da Görüntüle →
                    </a>
                  </div>
                </div>
              </AnimatedCard>
            </div>
          </section>
        </AnimatedSection>

        {/* Eğitim Bölümü */}
        <AnimatedSection>
          <section className="mb-20">
            <motion.h2 
              className="mb-8 text-3xl font-bold text-zinc-900 dark:text-white md:text-4xl"
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5 }}
            >
              Eğitim
            </motion.h2>
            <div className="space-y-6">
              {/* Eğitim 1 - Anadolu Üniversitesi */}
              <AnimatedCard delay={0}>
                <div className="rounded-xl bg-white p-6 shadow-md dark:bg-zinc-900 md:p-8">
                  <div className="mb-2 flex flex-col md:flex-row md:items-center md:justify-between">
                    <h3 className="text-xl font-semibold text-zinc-900 dark:text-white md:text-2xl">
                      Bilgisayar Programcılığı (AÖF)
                    </h3>
                    <span className="text-sm text-zinc-500 dark:text-zinc-400 md:text-base">
                      1. Sınıf (Devam Ediyor)
                    </span>
                  </div>
                  <p className="mb-2 text-lg font-medium text-zinc-700 dark:text-zinc-300">
                    Anadolu Üniversitesi
                  </p>
                  <p className="text-sm text-zinc-600 dark:text-zinc-400">
                    Yazılım süreçlerindeki teknik yetkinliğimi akademik bir temelle taçlandırmak için devam ediyorum.
                  </p>
                </div>
              </AnimatedCard>

              {/* Eğitim 2 - Kırıkkale Üniversitesi */}
              <AnimatedCard delay={0.1}>
                <div className="rounded-xl bg-white p-6 shadow-md dark:bg-zinc-900 md:p-8">
                  <div className="mb-2 flex flex-col md:flex-row md:items-center md:justify-between">
                    <h3 className="text-xl font-semibold text-zinc-900 dark:text-white md:text-2xl">
                      Uluslararası İlişkiler
                    </h3>
                    <span className="text-sm text-zinc-500 dark:text-zinc-400 md:text-base">
                      2. Sınıf (Terk)
                    </span>
                  </div>
                  <p className="mb-2 text-lg font-medium text-zinc-700 dark:text-zinc-300">
                    Kırıkkale Üniversitesi
                  </p>
                  <p className="text-sm text-zinc-600 dark:text-zinc-400">
                    Yazılım alanına odaklanmak için bıraktım.
                  </p>
                </div>
              </AnimatedCard>

              {/* Eğitim 3 - Sağlık Bilimleri Üniversitesi */}
              <AnimatedCard delay={0.2}>
                <div className="rounded-xl bg-white p-6 shadow-md dark:bg-zinc-900 md:p-8">
                  <div className="mb-2 flex flex-col md:flex-row md:items-center md:justify-between">
                    <h3 className="text-xl font-semibold text-zinc-900 dark:text-white md:text-2xl">
                      Sağlık Bilimleri Üniversitesi
                    </h3>
                    <span className="text-sm text-zinc-500 dark:text-zinc-400 md:text-base">
                      2024 Mezunu
                    </span>
                  </div>
                  <p className="mb-2 text-lg font-medium text-zinc-700 dark:text-zinc-300">
                    Sağlık Bilimleri Üniversitesi
                  </p>
                  <p className="text-sm text-zinc-600 dark:text-zinc-400">
                    Farklı alanlarda deneyim kazandıktan sonra yazılım dünyasına geçiş yaptım.
                  </p>
                </div>
              </AnimatedCard>
            </div>
          </section>
        </AnimatedSection>

        {/* Sertifikalar Bölümü */}
        <AnimatedSection>
          <section className="mb-20">
            <motion.h2 
              className="mb-8 text-3xl font-bold text-zinc-900 dark:text-white md:text-4xl"
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5 }}
            >
              Sertifikalar
            </motion.h2>
            <div className="space-y-6">
              {/* Backend Uzmanlık Eğitim */}
              <AnimatedCard delay={0}>
                <div className="rounded-xl bg-white p-6 shadow-md dark:bg-zinc-900 md:p-8">
                  <div className="mb-2 flex flex-col md:flex-row md:items-center md:justify-between">
                    <h3 className="text-xl font-semibold text-zinc-900 dark:text-white md:text-2xl">
                      Backend Uzmanlık Eğitim
                    </h3>
                    <span className="text-sm text-zinc-500 dark:text-zinc-400 md:text-base">
                      Eki 2025
                    </span>
                  </div>
                  <p className="mb-2 text-lg font-medium text-zinc-700 dark:text-zinc-300">
                    Siliconmade Academy
                  </p>
                  <p className="text-sm text-zinc-600 dark:text-zinc-400">
                    <span className="font-medium">Yetenekler:</span> C#, API Development
                  </p>
                </div>
              </AnimatedCard>

              {/* Programlama Esasları: API'lar ve Web Hizmetleri */}
              <AnimatedCard delay={0.1}>
                <div className="rounded-xl bg-white p-6 shadow-md dark:bg-zinc-900 md:p-8">
                  <div className="mb-2 flex flex-col md:flex-row md:items-center md:justify-between">
                    <h3 className="text-xl font-semibold text-zinc-900 dark:text-white md:text-2xl">
                      Programlama Esasları: API'lar ve Web Hizmetleri
                    </h3>
                    <span className="text-sm text-zinc-500 dark:text-zinc-400 md:text-base">
                      Eyl 2025
                    </span>
                  </div>
                  <p className="mb-2 text-lg font-medium text-zinc-700 dark:text-zinc-300">
                    LinkedIn
                  </p>
                  <p className="text-sm text-zinc-600 dark:text-zinc-400">
                    <span className="font-medium">Yetenekler:</span> Tech Career Skills, API Development
                  </p>
                </div>
              </AnimatedCard>

              {/* Yazılım Mimarisi Esasları */}
              <AnimatedCard delay={0.2}>
                <div className="rounded-xl bg-white p-6 shadow-md dark:bg-zinc-900 md:p-8">
                  <div className="mb-2 flex flex-col md:flex-row md:items-center md:justify-between">
                    <h3 className="text-xl font-semibold text-zinc-900 dark:text-white md:text-2xl">
                      Yazılım Mimarisi Esasları
                    </h3>
                    <span className="text-sm text-zinc-500 dark:text-zinc-400 md:text-base">
                      Eyl 2025
                    </span>
                  </div>
                  <p className="mb-2 text-lg font-medium text-zinc-700 dark:text-zinc-300">
                    LinkedIn
                  </p>
                  <p className="text-sm text-zinc-600 dark:text-zinc-400">
                    <span className="font-medium">Yetenekler:</span> Yazılım Mimarisi
                  </p>
                </div>
              </AnimatedCard>

              {/* Veri Analisti Webinarı */}
              <AnimatedCard delay={0.3}>
                <div className="rounded-xl bg-white p-6 shadow-md dark:bg-zinc-900 md:p-8">
                  <div className="mb-2 flex flex-col md:flex-row md:items-center md:justify-between">
                    <h3 className="text-xl font-semibold text-zinc-900 dark:text-white md:text-2xl">
                      Veri Analisti Webinarı
                    </h3>
                    <span className="text-sm text-zinc-500 dark:text-zinc-400 md:text-base">
                      Ağu 2025
                    </span>
                  </div>
                  <p className="mb-2 text-lg font-medium text-zinc-700 dark:text-zinc-300">
                    GoIT Türkiye
                  </p>
                  <p className="text-sm text-zinc-600 dark:text-zinc-400">
                    GoIT tarafından düzenlenen "Veri Analisti Olarak Yüksek Maaşlı Bir İşte Çalışmak" adlı webinara katıldım ve alanın dinamiklerini, fırsatlarını ve doğru stratejileri öğrendim.
                  </p>
                </div>
              </AnimatedCard>

              {/* Full Stack Developer Webinarı */}
              <AnimatedCard delay={0.4}>
                <div className="rounded-xl bg-white p-6 shadow-md dark:bg-zinc-900 md:p-8">
                  <div className="mb-2 flex flex-col md:flex-row md:items-center md:justify-between">
                    <h3 className="text-xl font-semibold text-zinc-900 dark:text-white md:text-2xl">
                      Full Stack Developer Webinarı
                    </h3>
                    <span className="text-sm text-zinc-500 dark:text-zinc-400 md:text-base">
                      Haz 2025
                    </span>
                  </div>
                  <p className="mb-2 text-lg font-medium text-zinc-700 dark:text-zinc-300">
                    GoIT Türkiye
                  </p>
                  <p className="text-sm text-zinc-600 dark:text-zinc-400">
                    <span className="font-medium">Yetenekler:</span> SQL, Yazılım Geliştirme
                  </p>
                </div>
              </AnimatedCard>

              {/* Temel Programlama C# */}
              <AnimatedCard delay={0.5}>
                <div className="rounded-xl bg-white p-6 shadow-md dark:bg-zinc-900 md:p-8">
                  <div className="mb-2 flex flex-col md:flex-row md:items-center md:justify-between">
                    <h3 className="text-xl font-semibold text-zinc-900 dark:text-white md:text-2xl">
                      Temel Programlama C#
                    </h3>
                    <span className="text-sm text-zinc-500 dark:text-zinc-400 md:text-base">
                      Şub 2025
                    </span>
                  </div>
                  <p className="mb-2 text-lg font-medium text-zinc-700 dark:text-zinc-300">
                    Siliconmade Academy
                  </p>
                  <p className="text-sm text-zinc-600 dark:text-zinc-400">
                    <span className="font-medium">Yetenekler:</span> C#
                  </p>
                </div>
              </AnimatedCard>

              {/* Veri Analitiği ve SQL Bootcamp */}
              <AnimatedCard delay={0.6}>
                <div className="rounded-xl bg-white p-6 shadow-md dark:bg-zinc-900 md:p-8">
                  <div className="mb-2 flex flex-col md:flex-row md:items-center md:justify-between">
                    <h3 className="text-xl font-semibold text-zinc-900 dark:text-white md:text-2xl">
                      Veri Analitiği ve SQL Bootcamp
                    </h3>
                    <span className="text-sm text-zinc-500 dark:text-zinc-400 md:text-base">
                      Ağu 2025
                    </span>
                  </div>
                  <p className="mb-2 text-lg font-medium text-zinc-700 dark:text-zinc-300">
                    Coderspace
                  </p>
                  <p className="text-sm text-zinc-600 dark:text-zinc-400">
                    Katılım Sertifikası
                  </p>
                </div>
              </AnimatedCard>
            </div>
          </section>
        </AnimatedSection>

        {/* İletişim Bölümü */}
        <AnimatedSection>
          <section className="mb-20">
            <motion.h2 
              className="mb-8 text-3xl font-bold text-zinc-900 dark:text-white md:text-4xl"
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5 }}
            >
              İletişim
            </motion.h2>
            <motion.div 
              className="rounded-2xl bg-white p-8 shadow-lg dark:bg-zinc-900 md:p-12"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <div className="grid gap-6 md:grid-cols-2">
                {/* Email */}
                <motion.div 
                  className="flex items-center gap-4"
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.3 }}
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-blue-100 dark:bg-blue-900">
                    <span className="text-xl">📧</span>
                  </div>
                  <div>
                    <p className="text-sm text-zinc-500 dark:text-zinc-400">Email</p>
                    <a
                      href="mailto:kadirtunahand@gmail.com"
                      className="text-lg font-medium text-zinc-900 transition-colors hover:text-blue-600 dark:text-white dark:hover:text-blue-400"
                    >
                      kadirtunahand@gmail.com
          </a>
        </div>
                </motion.div>

                {/* Konum */}
                <motion.div 
                  className="flex items-center gap-4"
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.4 }}
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-purple-100 dark:bg-purple-900">
                    <span className="text-xl">📍</span>
                  </div>
                  <div>
                    <p className="text-sm text-zinc-500 dark:text-zinc-400">Konum</p>
                    <p className="text-lg font-medium text-zinc-900 dark:text-white">
                      Turkey
                    </p>
                  </div>
                </motion.div>
              </div>

              {/* Sosyal Medya Linkleri */}
              <motion.div 
                className="mt-8 border-t border-zinc-200 pt-8 dark:border-zinc-800"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.7 }}
              >
                <p className="mb-4 text-sm font-medium text-zinc-500 dark:text-zinc-400">
                  Sosyal Medya
                </p>
                <div className="flex flex-wrap gap-4">
                {/* GitHub */}
                <motion.a
                  href="https://github.com/tuna-drk"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-lg bg-zinc-100 px-4 py-2 text-zinc-700 transition-colors hover:bg-zinc-200 dark:bg-zinc-800 dark:text-zinc-300 dark:hover:bg-zinc-700"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  GitHub
                </motion.a>

                {/* LinkedIn */}
                <motion.a
                  href="https://www.linkedin.com/in/kadir-d-946095378/?isSelfProfile=true"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-lg bg-zinc-100 px-4 py-2 text-zinc-700 transition-colors hover:bg-zinc-200 dark:bg-zinc-800 dark:text-zinc-300 dark:hover:bg-zinc-700"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  LinkedIn
                </motion.a>

                </div>
              </motion.div>
            </motion.div>
          </section>
        </AnimatedSection>

        {/* Footer */}
        <AnimatedSection>
          <footer className="border-t border-zinc-200 pt-8 text-center text-zinc-600 dark:border-zinc-800 dark:text-zinc-400">
            <p>© 2025 Kadir Durak. Tüm hakları saklıdır.</p>
          </footer>
        </AnimatedSection>
      </main>
    </div>
    </>
  );
}
