"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { motion } from "framer-motion"
import { Header } from "@/widgets/header"

export default function HomePage() {
  const [mounted, setMounted] = useState(false)
  useEffect(() => setMounted(true), [])
  return (
    <div className="min-h-screen flex flex-col bg-[rgb(var(--background))]">
      <Header />
      
      {/* Hero Section - Retro Style */}
      <section className="relative py-24 scanline overflow-hidden">
        {/* Pixel stars background — only on client to avoid hydration mismatch */}
        {mounted && (
          <div className="absolute inset-0 overflow-hidden">
            {Array.from({ length: 50 }).map((_, i) => (
              <motion.div
                key={i}
                className="absolute w-2 h-2 bg-[rgb(var(--foreground))]"
                style={{
                  left: `${Math.random() * 100}%`,
                  top: `${Math.random() * 100}%`,
                }}
                animate={{
                  opacity: [0.3, 1, 0.3],
                }}
                transition={{
                  duration: 2 + Math.random() * 2,
                  repeat: Infinity,
                  delay: Math.random() * 2,
                }}
              />
            ))}
          </div>
        )}
        
        <div className="container-retro relative z-10">
          <div className="text-center">
            {/* Animated pixel art logo */}
            <motion.div
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5 }}
              className="mb-8"
            >
              <div className="text-7xl mb-6">🕹️</div>
              <h1 className="text-3xl sm:text-4xl font-bold text-[rgb(var(--accent))] text-glow mb-6 leading-tight">
                RETRO GAMING BLOG
              </h1>
              <p className="text-xl sm:text-2xl text-[rgb(var(--muted-foreground))] mb-12 max-w-3xl mx-auto leading-relaxed" style={{ fontFamily: '"VT323", monospace' }}>
                RELIVE THE GOLDEN AGE OF GAMING
                <br />
                NES • SNES • SEGA • ARCADE
              </p>
            </motion.div>
            
            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="flex flex-col sm:flex-row gap-4 justify-center mb-12"
            >
              <Link href="/posts">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="nes-btn nes-btn-primary text-base"
                >
                  ▶️ BROWSE GAMES
                </motion.button>
              </Link>
              <Link href="/register">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="nes-btn nes-btn-success text-base"
                >
                  🎮 JOIN THE QUEST
                </motion.button>
              </Link>
            </motion.div>
            
            {/* Stats */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="grid grid-cols-3 gap-12 max-w-3xl mx-auto pt-12"
            >
              <div>
                <div className="text-4xl font-bold text-[rgb(var(--primary))] text-glow mb-3">100+</div>
                <div className="text-base text-[rgb(var(--muted-foreground))]" style={{ fontFamily: '"VT323", monospace' }}>GAMES REVIEWED</div>
              </div>
              <div>
                <div className="text-4xl font-bold text-[rgb(var(--secondary))] text-glow mb-3">500+</div>
                <div className="text-base text-[rgb(var(--muted-foreground))]" style={{ fontFamily: '"VT323", monospace' }}>ARTICLES</div>
              </div>
              <div>
                <div className="text-4xl font-bold text-[rgb(var(--accent))] text-glow mb-3">1000+</div>
                <div className="text-base text-[rgb(var(--muted-foreground))]" style={{ fontFamily: '"VT323", monospace' }}>PLAYERS</div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Pixel Divider */}
      <div className="pixel-divider"></div>

      {/* Features Section */}
      <section className="py-20 bg-[rgb(var(--muted))]">
        <div className="container-retro">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-2xl font-bold text-[rgb(var(--foreground))] mb-4">
              CHOOSE YOUR QUEST
            </h2>
            <p className="text-lg text-[rgb(var(--muted-foreground))]" style={{ fontFamily: '"VT323", monospace' }}>
              EXPLORE THE WORLD OF RETRO GAMING
            </p>
          </motion.div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {/* Feature 1 */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
            >
              <Link href="/posts" className="pixel-card p-8 block hover:scale-105 transition-transform no-underline hover:no-underline h-full group">
                <div className="text-6xl mb-6 text-center group-hover:scale-110 transition-transform">📖</div>
                <h3 className="text-base font-bold text-[rgb(var(--accent))] mb-4 text-center group-hover:text-[rgb(var(--primary))] transition-colors">
                  READ REVIEWS
                </h3>
                <p className="text-lg text-[rgb(var(--muted-foreground))] text-center leading-relaxed" style={{ fontFamily: '"VT323", monospace' }}>
                  DEEP DIVES INTO CLASSIC GAMES
                  <br />
                  FROM THE 8-BIT ERA
                </p>
              </Link>
            </motion.div>
            
            {/* Feature 2 */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
            >
              <Link href="/register" className="pixel-card p-8 block hover:scale-105 transition-transform no-underline hover:no-underline h-full group">
                <div className="text-6xl mb-6 text-center group-hover:scale-110 transition-transform">✍️</div>
                <h3 className="text-base font-bold text-[rgb(var(--secondary))] mb-4 text-center group-hover:text-[rgb(var(--secondary))] transition-colors">
                  WRITE ARTICLES
                </h3>
                <p className="text-lg text-[rgb(var(--muted-foreground))] text-center leading-relaxed" style={{ fontFamily: '"VT323", monospace' }}>
                  SHARE YOUR GAMING MEMORIES
                  <br />
                  AND HOT TAKES
                </p>
              </Link>
            </motion.div>
            
            {/* Feature 3 */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
            >
              <Link href="/about" className="pixel-card p-8 block hover:scale-105 transition-transform no-underline hover:no-underline h-full group">
                <div className="text-6xl mb-6 text-center group-hover:scale-110 transition-transform">👥</div>
                <h3 className="text-base font-bold text-[rgb(var(--primary))] mb-4 text-center group-hover:text-[rgb(var(--accent))] transition-colors">
                  JOIN COMMUNITY
                </h3>
                <p className="text-lg text-[rgb(var(--muted-foreground))] text-center leading-relaxed" style={{ fontFamily: '"VT323", monospace' }}>
                  CONNECT WITH FELLOW
                  <br />
                  RETRO GAMERS
                </p>
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Pixel Divider */}
      <div className="pixel-divider"></div>

      {/* Recent Posts Preview - Enhanced Cards with Hover Animations */}
      <section className="py-20">
        <div className="container-retro">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-2xl font-bold text-[rgb(var(--accent))] text-glow mb-3">
              LATEST DROPS
            </h2>
            <p className="text-lg text-[rgb(var(--muted-foreground))]" style={{ fontFamily: '"VT323", monospace' }}>
              FRESH FROM THE ARCADE
            </p>
          </motion.div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {[1, 2, 3].map((i) => (
              <motion.article
                key={i}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                whileHover={{ 
                  y: -12,
                  scale: 1.03,
                  transition: { duration: 0.3 }
                }}
                className="pixel-card flex flex-col h-full no-underline hover:no-underline group cursor-pointer"
              >
                {/* Image Section - Fixed Height with animated overlay */}
                <div className={`relative h-56 ${
                  i % 3 === 0 ? 'bg-[rgb(var(--primary))]' : 
                  i % 3 === 1 ? 'bg-[rgb(var(--secondary))]' : 
                  'bg-[rgb(var(--accent))]'
                } flex items-center justify-center flex-shrink-0 overflow-hidden`}>
                  {/* Animated pixel pattern overlay */}
                  <div className="absolute inset-0 bg-grid-pattern opacity-20"></div>
                  
                  {/* Hover glow effect */}
                  <div className="absolute inset-0 bg-white/0 group-hover:bg-white/10 transition-colors duration-300"></div>
                  
                  {/* Icon with bounce on hover */}
                  <motion.span
                    className="text-6xl relative z-10"
                    whileHover={{ 
                      scale: 1.2,
                      rotate: [0, -10, 10, -10, 10, 0],
                      transition: { duration: 0.4 }
                    }}
                  >
                    {i % 3 === 0 ? '🎮' : i % 3 === 1 ? '🕹️' : '👾'}
                  </motion.span>
                  
                  {/* Corner decorations */}
                  <div className="absolute top-2 left-2 w-3 h-3 bg-[rgb(var(--foreground))] opacity-50"></div>
                  <div className="absolute top-2 right-2 w-3 h-3 bg-[rgb(var(--foreground))] opacity-50"></div>
                  <div className="absolute bottom-2 left-2 w-3 h-3 bg-[rgb(var(--foreground))] opacity-50"></div>
                  <div className="absolute bottom-2 right-2 w-3 h-3 bg-[rgb(var(--foreground))] opacity-50"></div>
                </div>
                
                {/* Content Section - Flex Grow */}
                <div className="p-6 flex flex-col flex-grow">
                  {/* Tag and Date - Aligned */}
                  <div className="flex items-center gap-3 text-base text-[rgb(var(--muted-foreground))] mb-5" style={{ fontFamily: '"VT323", monospace' }}>
                    <motion.span
                      className="px-3 py-2 bg-[rgb(var(--primary))] text-[rgb(var(--primary-foreground))] text-sm whitespace-nowrap font-bold group-hover:bg-[rgb(var(--secondary))] transition-colors"
                      style={{ fontFamily: '"Press Start 2P", cursive' }}
                      whileHover={{ scale: 1.1 }}
                    >
                      REVIEW
                    </motion.span>
                    <span className="whitespace-nowrap group-hover:text-[rgb(var(--accent))] transition-colors">DEC 198{i}</span>
                  </div>
                  
                  {/* Title - Fixed Height */}
                  <h3 className="text-base font-bold text-[rgb(var(--foreground))] mb-4 leading-snug flex-grow group-hover:text-[rgb(var(--accent))] transition-colors">
                    THE LEGEND OF ZELDA: A LINK TO THE PAST
                  </h3>
                  
                  {/* Excerpt - Fixed Lines */}
                  <p className="text-xl text-[rgb(var(--muted-foreground))] mb-5 leading-relaxed line-clamp-2 group-hover:text-[rgb(var(--foreground))] transition-colors" style={{ fontFamily: '"VT323", monospace' }}>
                    WHY THIS SNES CLASSIC STILL HOLDS UP TODAY...
                  </p>
                  
                  {/* Author Section - Border Top */}
                  <div className="flex items-center gap-4 pt-5 mt-auto" style={{ borderTop: `4px solid rgb(var(--border))` }}>
                    <motion.div
                      className="w-12 h-12 bg-[rgb(var(--secondary))] border-4 border-[rgb(var(--foreground))] flex items-center justify-center text-base flex-shrink-0 font-bold group-hover:scale-110 transition-transform"
                      whileHover={{ rotate: 360 }}
                      transition={{ duration: 0.4 }}
                    >
                      A
                    </motion.div>
                    <div className="flex flex-col justify-center flex-grow">
                      <div className="text-base text-[rgb(var(--foreground))] font-bold leading-none mb-2 group-hover:text-[rgb(var(--secondary))] transition-colors" style={{ fontFamily: '"Press Start 2P", cursive' }}>PLAYER ONE</div>
                      <div className="text-xl text-[rgb(var(--muted-foreground))] leading-none group-hover:text-[rgb(var(--accent))] transition-colors" style={{ fontFamily: '"VT323", monospace' }}>⏱ 5 MIN READ</div>
                    </div>
                    {/* Arrow icon that appears on hover */}
                    <motion.div
                      className="text-2xl text-[rgb(var(--accent))] opacity-0 group-hover:opacity-100 transition-opacity"
                      initial={{ x: -10 }}
                      whileHover={{ x: 0 }}
                    >
                      →
                    </motion.div>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
          
          {/* View All Link - Centered */}
          <div className="text-center mt-12">
            <Link href="/posts">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="nes-btn nes-btn-primary text-base inline-block"
              >
                VIEW ALL POSTS →
              </motion.button>
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-[rgb(var(--muted))]">
        <div className="container-retro">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="pixel-card p-12 sm:p-16 text-center"
          >
            <div className="text-6xl mb-6">🎯</div>
            <h2 className="text-2xl sm:text-3xl font-bold text-[rgb(var(--foreground))] mb-6">
              READY TO PRESS START?
            </h2>
            <p className="text-xl text-[rgb(var(--muted-foreground))] mb-10 max-w-2xl mx-auto leading-relaxed" style={{ fontFamily: '"VT323", monospace' }}>
              JOIN OUR COMMUNITY OF RETRO GAMING ENTHUSIASTS
              <br />
              SHARE YOUR MEMORIES AND DISCOVER CLASSICS
            </p>
            <Link href="/register">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="nes-btn nes-btn-primary text-base"
              >
                CREATE FREE ACCOUNT
              </motion.button>
            </Link>
            <p className="text-base text-[rgb(var(--muted-foreground))] mt-6" style={{ fontFamily: '"VT323", monospace' }}>
              NO CREDIT CARD REQUIRED • FREE FOREVER
            </p>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t-4 border-[rgb(var(--border))] bg-[rgb(var(--background))] py-16">
        <div className="container-retro">
          <div className="grid md:grid-cols-4 gap-10 mb-10">
            <div>
              <div className="flex items-center gap-3 mb-6">
                <span className="text-4xl">👾</span>
                <span className="text-xl font-bold text-[rgb(var(--accent))]">RETRO GAMING</span>
              </div>
              <p className="text-lg text-[rgb(var(--muted-foreground))] leading-relaxed" style={{ fontFamily: '"VT323", monospace' }}>
                CELEBRATING THE GOLDEN AGE
                <br />
                OF VIDEO GAMES
              </p>
            </div>
            
            {[
              { title: 'ZONES', links: ['GAMES', 'REVIEWS', 'NEWS'] },
              { title: 'EXTRA', links: ['ABOUT', 'CONTACT', 'RSS'] },
              { title: 'FOLLOW', links: ['TWITTER', 'DISCORD', 'YOUTUBE'] },
            ].map((column) => (
              <div key={column.title}>
                <h4 className="text-base font-bold text-[rgb(var(--foreground))] mb-6">
                  {column.title}
                </h4>
                <ul className="space-y-3">
                  {column.links.map((link) => (
                    <li key={link}>
                      <Link href="#" className="text-lg text-[rgb(var(--muted-foreground))] hover:text-[rgb(var(--accent))] no-underline hover:no-underline transition-colors" style={{ fontFamily: '"VT323", monospace' }}>
                        {link}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          
          <div className="border-t-2 border-[rgb(var(--border))] pt-10 text-center">
            <p className="text-lg text-[rgb(var(--muted-foreground))]" style={{ fontFamily: '"VT323", monospace' }}>
              © RETRO GAMING BLOG. MADE WITH ❤️ FOR RETRO GAMERS.
            </p>
            <p className="text-base text-[rgb(var(--muted-foreground))] mt-4" style={{ fontFamily: '"VT323", monospace' }}>
              PRESS START TO CONTINUE
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}
