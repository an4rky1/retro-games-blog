"use client"

import Link from "next/link"
import { motion } from "framer-motion"
import { Header } from "@/widgets/header"

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col bg-[rgb(var(--background))]">
      <Header />
      
      {/* Hero Section - Retro Style */}
      <section className="relative py-20 scanline overflow-hidden">
        {/* Pixel stars background */}
        <div className="absolute inset-0 overflow-hidden">
          {[...Array(50)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-1 h-1 bg-[rgb(var(--foreground))]"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
              }}
              animate={{
                opacity: [0.2, 1, 0.2],
              }}
              transition={{
                duration: 2 + Math.random() * 2,
                repeat: Infinity,
                delay: Math.random() * 2,
              }}
            />
          ))}
        </div>
        
        <div className="container-retro relative z-10">
          <div className="text-center">
            {/* Animated pixel art logo */}
            <motion.div
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5 }}
              className="mb-8"
            >
              <div className="text-6xl mb-4">🕹️</div>
              <h1 className="text-3xl sm:text-4xl font-bold text-[rgb(var(--accent))] text-glow mb-4">
                RETRO GAMING BLOG
              </h1>
              <p className="text-[rgb(var(--muted-foreground))] text-sm mb-8 max-w-2xl mx-auto leading-loose">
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
                <button className="nes-btn nes-btn-primary text-sm">
                  ▶️ BROWSE GAMES
                </button>
              </Link>
              <Link href="/register">
                <button className="nes-btn nes-btn-success text-sm">
                  🎮 JOIN THE QUEST
                </button>
              </Link>
            </motion.div>
            
            {/* Stats */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="grid grid-cols-3 gap-8 max-w-2xl mx-auto pt-12"
            >
              <div>
                <div className="text-2xl font-bold text-[rgb(var(--primary))] text-glow mb-2">100+</div>
                <div className="text-[8px] text-[rgb(var(--muted-foreground))]">GAMES REVIEWED</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-[rgb(var(--secondary))] text-glow mb-2">500+</div>
                <div className="text-[8px] text-[rgb(var(--muted-foreground))]">ARTICLES</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-[rgb(var(--accent))] text-glow mb-2">1000+</div>
                <div className="text-[8px] text-[rgb(var(--muted-foreground))]">PLAYERS</div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Pixel Divider */}
      <div className="pixel-divider"></div>

      {/* Features Section */}
      <section className="py-16 bg-[rgb(var(--muted))]">
        <div className="container-retro">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-xl font-bold text-[rgb(var(--foreground))] mb-4">
              CHOOSE YOUR QUEST
            </h2>
            <p className="text-[rgb(var(--muted-foreground))] text-xs">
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
              <Link href="/posts" className="pixel-card p-6 block hover:scale-105 transition-transform no-underline hover:no-underline h-full">
                <div className="text-4xl mb-4 text-center">📖</div>
                <h3 className="text-sm font-bold text-[rgb(var(--accent))] mb-3 text-center">
                  READ REVIEWS
                </h3>
                <p className="text-[8px] text-[rgb(var(--muted-foreground))] text-center leading-loose">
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
              <Link href="/register" className="pixel-card p-6 block hover:scale-105 transition-transform no-underline hover:no-underline h-full">
                <div className="text-4xl mb-4 text-center">✍️</div>
                <h3 className="text-sm font-bold text-[rgb(var(--secondary))] mb-3 text-center">
                  WRITE ARTICLES
                </h3>
                <p className="text-[8px] text-[rgb(var(--muted-foreground))] text-center leading-loose">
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
              <Link href="/about" className="pixel-card p-6 block hover:scale-105 transition-transform no-underline hover:no-underline h-full">
                <div className="text-4xl mb-4 text-center">👥</div>
                <h3 className="text-sm font-bold text-[rgb(var(--primary))] mb-3 text-center">
                  JOIN COMMUNITY
                </h3>
                <p className="text-[8px] text-[rgb(var(--muted-foreground))] text-center leading-loose">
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

      {/* Recent Posts Preview - Aligned Cards */}
      <section className="py-16">
        <div className="container-retro">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-xl font-bold text-[rgb(var(--accent))] text-glow mb-2">
              LATEST DROPS
            </h2>
            <p className="text-[8px] text-[rgb(var(--muted-foreground))]">
              FRESH FROM THE ARCADE
            </p>
          </motion.div>
          
          <div className="grid md:grid-cols-3 gap-6">
            {[1, 2, 3].map((i) => (
              <motion.article
                key={i}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="pixel-card flex flex-col h-full no-underline hover:no-underline"
              >
                {/* Image Section - Fixed Height */}
                <div className={`h-48 ${
                  i % 3 === 0 ? 'bg-[rgb(var(--primary))]' : 
                  i % 3 === 1 ? 'bg-[rgb(var(--secondary))]' : 
                  'bg-[rgb(var(--accent))]'
                } flex items-center justify-center flex-shrink-0`}>
                  <span className="text-5xl">{i % 3 === 0 ? '🎮' : i % 3 === 1 ? '🕹️' : '👾'}</span>
                </div>
                
                {/* Content Section - Flex Grow */}
                <div className="p-5 flex flex-col flex-grow">
                  {/* Tag and Date - Aligned */}
                  <div className="flex items-center gap-2 text-[8px] text-[rgb(var(--muted-foreground))] mb-4">
                    <span className="px-2 py-1 bg-[rgb(var(--primary))] text-[rgb(var(--primary-foreground))] whitespace-nowrap">
                      REVIEW
                    </span>
                    <span className="whitespace-nowrap">DEC 198{i}</span>
                  </div>
                  
                  {/* Title - Fixed Height */}
                  <h3 className="text-xs font-bold text-[rgb(var(--foreground))] mb-3 leading-snug flex-grow">
                    THE LEGEND OF ZELDA: A LINK TO THE PAST
                  </h3>
                  
                  {/* Excerpt - Fixed Lines */}
                  <p className="text-[8px] text-[rgb(var(--muted-foreground))] mb-4 leading-loose line-clamp-2">
                    WHY THIS SNES CLASSIC STILL HOLDS UP TODAY...
                  </p>
                  
                  {/* Author Section - Border Top - Fixed Alignment */}
                  <div className="flex items-center gap-3 pt-4 mt-auto" style={{ borderTop: `4px solid rgb(var(--border))` }}>
                    <div className="w-10 h-10 bg-[rgb(var(--secondary))] border-4 border-[rgb(var(--foreground))] flex items-center justify-center text-xs flex-shrink-0 font-bold">
                      A
                    </div>
                    <div className="flex flex-col justify-center flex-grow">
                      <div className="text-[8px] text-[rgb(var(--foreground))] font-bold leading-none mb-1">PLAYER ONE</div>
                      <div className="text-[6px] text-[rgb(var(--muted-foreground))] leading-none">⏱ 5 MIN READ</div>
                    </div>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
          
          {/* View All Link - Centered */}
          <div className="text-center mt-8">
            <Link href="/posts" className="nes-btn nes-btn-primary text-xs inline-block">
              VIEW ALL POSTS →
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-[rgb(var(--muted))]">
        <div className="container-retro">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="pixel-card p-8 sm:p-12 text-center"
          >
            <div className="text-4xl mb-4">🎯</div>
            <h2 className="text-xl sm:text-2xl font-bold text-[rgb(var(--foreground))] mb-4">
              READY TO PRESS START?
            </h2>
            <p className="text-[rgb(var(--muted-foreground))] text-xs mb-8 max-w-xl mx-auto leading-loose">
              JOIN OUR COMMUNITY OF RETRO GAMING ENTHUSIASTS
              <br />
              SHARE YOUR MEMORIES AND DISCOVER CLASSICS
            </p>
            <Link href="/register">
              <button className="nes-btn nes-btn-primary text-sm">
                CREATE FREE ACCOUNT
              </button>
            </Link>
            <p className="text-[8px] text-[rgb(var(--muted-foreground))] mt-4">
              NO CREDIT CARD REQUIRED • FREE FOREVER
            </p>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t-4 border-[rgb(var(--border))] bg-[rgb(var(--background))] py-12">
        <div className="container-retro">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <span className="text-2xl">👾</span>
                <span className="text-sm font-bold text-[rgb(var(--accent))]">RETRO GAMING</span>
              </div>
              <p className="text-[8px] text-[rgb(var(--muted-foreground))] leading-loose">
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
                <h4 className="text-xs font-bold text-[rgb(var(--foreground))] mb-4">
                  {column.title}
                </h4>
                <ul className="space-y-2">
                  {column.links.map((link) => (
                    <li key={link}>
                      <Link href="#" className="text-[8px] text-[rgb(var(--muted-foreground))] hover:text-[rgb(var(--accent))] no-underline hover:no-underline">
                        {link}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          
          <div className="border-t-2 border-[rgb(var(--border))] pt-8 text-center">
            <p className="text-[8px] text-[rgb(var(--muted-foreground))]">
              © 2026 RETRO GAMING BLOG. MADE WITH ❤️ FOR RETRO GAMERS.
            </p>
            <p className="text-[6px] text-[rgb(var(--muted-foreground))] mt-2">
              PRESS START TO CONTINUE
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}
