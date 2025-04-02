"use client"

import Link from "next/link"
import { motion } from "framer-motion"
import { Header } from "@/widgets/header"
import { SearchBar } from "@/features/search"
import { 
  PageTransition, 
  FadeIn, 
  SlideUp, 
  StaggerContainer,
  staggerContainer,
  listItemVariants 
} from "@/shared/ui/page-transition"

export default function HomePage() {
  return (
    <PageTransition className="min-h-screen flex flex-col">
      <Header />
      
      {/* Hero Section - Perfectly Symmetric */}
      <section className="relative overflow-hidden py-24 sm:py-32 lg:py-40">
        {/* Symmetric background gradient */}
        <div className="absolute inset-0 bg-gradient-to-b from-indigo-50 via-white to-white"></div>
        
        {/* Symmetric decorative orbs */}
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-indigo-200/30 rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-float"></div>
        <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-purple-200/30 rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-float-delayed"></div>
        <div className="absolute bottom-1/4 left-1/2 -translate-x-1/2 w-96 h-96 bg-pink-200/30 rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-float"></div>
        
        <div className="container-symmetric relative z-10">
          <div className="max-w-6xl mx-auto text-center">
            {/* Badge - Centered */}
            <FadeIn delay={0.1}>
              <div className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-primary/10 text-primary text-sm font-semibold mb-10 mx-auto">
                <span className="relative flex h-2.5 w-2.5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-primary"></span>
                </span>
                Welcome to the future of blogging
              </div>
            </FadeIn>
            
            {/* Main heading - Symmetric typography */}
            <SlideUp delay={0.2}>
              <h1 className="text-5xl sm:text-6xl lg:text-7xl xl:text-8xl font-black tracking-tight mb-8 leading-[1.1]">
                <span className="gradient-text">Share Your Story</span>
                <br className="hidden sm:block" />
                <span className="text-foreground">With The World</span>
              </h1>
            </SlideUp>
            
            {/* Subtitle - Centered, balanced */}
            <SlideUp delay={0.3}>
              <p className="text-lg sm:text-xl text-muted-foreground mb-12 max-w-3xl mx-auto leading-relaxed">
                A beautifully crafted platform for thinkers, creators, and storytellers. 
                Join a community of passionate writers sharing ideas that matter.
              </p>
            </SlideUp>
            
            {/* CTA Buttons - Symmetric layout */}
            <SlideUp delay={0.4}>
              <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-16">
                <Link
                  href="/register"
                  className="group inline-flex items-center justify-center px-10 py-4.5 text-base font-semibold text-primary-foreground bg-primary rounded-2xl hover:bg-primary/90 transition-all duration-300 shadow-glow hover:shadow-glow-lg hover:scale-105 button-press min-w-[200px]"
                >
                  Start Writing Free
                  <svg className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                  </svg>
                </Link>
                <Link
                  href="/posts"
                  className="group inline-flex items-center justify-center px-10 py-4.5 text-base font-semibold text-foreground bg-white rounded-2xl hover:bg-gray-50 transition-all duration-300 border-2 border-border hover:border-primary/50 hover:scale-105 button-press min-w-[200px] shadow-sm"
                >
                  Explore Posts
                  <svg className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </Link>
              </div>
            </SlideUp>
            
            {/* Search - Centered */}
            <SlideUp delay={0.5}>
              <div className="max-w-2xl mx-auto">
                <SearchBar />
              </div>
            </SlideUp>
            
            {/* Stats - Symmetric grid */}
            <FadeIn delay={0.6}>
              <div className="grid grid-cols-3 gap-8 max-w-2xl mx-auto mt-24 pt-12 border-t border-border/50">
                <div className="text-center">
                  <div className="text-4xl sm:text-5xl font-black gradient-text mb-2">10K+</div>
                  <div className="text-sm text-muted-foreground font-medium">Active Writers</div>
                </div>
                <div className="text-center">
                  <div className="text-4xl sm:text-5xl font-black gradient-text mb-2">50K+</div>
                  <div className="text-sm text-muted-foreground font-medium">Articles</div>
                </div>
                <div className="text-center">
                  <div className="text-4xl sm:text-5xl font-black gradient-text mb-2">100K+</div>
                  <div className="text-sm text-muted-foreground font-medium">Readers</div>
                </div>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* Features Section - Symmetric 3-column grid */}
      <section className="py-24 bg-gradient-to-b from-white via-indigo-50/50 to-white">
        <div className="container-symmetric">
          <FadeIn>
            <div className="text-center mb-16 max-w-3xl mx-auto">
              <h2 className="text-4xl sm:text-5xl font-bold mb-4">
                Everything You Need to{" "}
                <span className="gradient-text">Create & Share</span>
              </h2>
              <p className="text-lg text-muted-foreground">
                Powerful features wrapped in a beautiful, intuitive interface
              </p>
            </div>
          </FadeIn>
          
          <StaggerContainer>
            <motion.div variants={staggerContainer} className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
              {/* Feature 1 */}
              <motion.div variants={listItemVariants}>
                <Link href="/posts" className="group relative p-8 rounded-3xl bg-white border border-border/50 hover:border-primary/50 transition-all duration-500 card-hover overflow-hidden h-full flex flex-col">
                  <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/5 to-purple-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                  <div className="relative flex-1 flex flex-col">
                    <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 shadow-lg shadow-indigo-500/30">
                      <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3H9M7 16h6M7 8h6v4H7V8z" />
                      </svg>
                    </div>
                    <h3 className="text-2xl font-bold mb-3">Read Articles</h3>
                    <p className="text-muted-foreground leading-relaxed flex-1">
                      Discover thousands of thoughtfully crafted articles on diverse topics from our global community.
                    </p>
                  </div>
                </Link>
              </motion.div>
              
              {/* Feature 2 */}
              <motion.div variants={listItemVariants}>
                <Link href="/register" className="group relative p-8 rounded-3xl bg-white border border-border/50 hover:border-primary/50 transition-all duration-500 card-hover overflow-hidden h-full flex flex-col">
                  <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/5 to-purple-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                  <div className="relative flex-1 flex flex-col">
                    <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-pink-500 to-rose-600 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 shadow-lg shadow-pink-500/30">
                      <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                      </svg>
                    </div>
                    <h3 className="text-2xl font-bold mb-3">Write Stories</h3>
                    <p className="text-muted-foreground leading-relaxed flex-1">
                      Share your knowledge, experiences, and unique perspective with readers who appreciate your voice.
                    </p>
                  </div>
                </Link>
              </motion.div>
              
              {/* Feature 3 */}
              <motion.div variants={listItemVariants}>
                <Link href="/about" className="group relative p-8 rounded-3xl bg-white border border-border/50 hover:border-primary/50 transition-all duration-500 card-hover overflow-hidden h-full flex flex-col">
                  <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/5 to-purple-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                  <div className="relative flex-1 flex flex-col">
                    <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-amber-500 to-orange-600 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 shadow-lg shadow-amber-500/30">
                      <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                      </svg>
                    </div>
                    <h3 className="text-2xl font-bold mb-3">Join Community</h3>
                    <p className="text-muted-foreground leading-relaxed flex-1">
                      Connect with like-minded creators, get feedback, and grow your audience organically.
                    </p>
                  </div>
                </Link>
              </motion.div>
            </motion.div>
          </StaggerContainer>
        </div>
      </section>

      {/* Recent Posts - Symmetric grid */}
      <section className="py-24">
        <div className="container-symmetric">
          <FadeIn>
            <div className="flex flex-col sm:flex-row justify-between items-end mb-12 gap-4">
              <div>
                <h2 className="text-4xl font-bold mb-2">Latest Stories</h2>
                <p className="text-muted-foreground">Fresh perspectives from our community</p>
              </div>
              <Link href="/posts" className="group inline-flex items-center text-primary font-semibold hover:gap-2 transition-all">
                View all posts
                <svg className="w-5 h-5 ml-1 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </Link>
            </div>
          </FadeIn>
          
          <StaggerContainer>
            <motion.div variants={staggerContainer} className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[1, 2, 3, 4, 5, 6].map((i) => (
                <motion.article 
                  key={i} 
                  variants={listItemVariants}
                  className="group rounded-3xl overflow-hidden bg-white border border-border/50 card-hover flex flex-col h-full"
                >
                  <div className={`h-52 bg-gradient-to-br relative overflow-hidden ${
                    i % 6 === 0 ? 'from-indigo-400 via-purple-400 to-pink-400' : 
                    i % 6 === 1 ? 'from-cyan-400 via-blue-400 to-indigo-400' : 
                    i % 6 === 2 ? 'from-amber-400 via-orange-400 to-pink-400' :
                    i % 6 === 3 ? 'from-emerald-400 via-teal-400 to-cyan-400' :
                    i % 6 === 4 ? 'from-rose-400 via-pink-400 to-purple-400' :
                    'from-violet-400 via-purple-400 to-indigo-400'
                  }`}>
                    <div className="absolute inset-0 bg-black/10 group-hover:bg-black/0 transition-colors duration-500"></div>
                  </div>
                  <div className="p-6 flex-1 flex flex-col">
                    <div className="flex items-center gap-3 text-xs text-muted-foreground mb-4">
                      <span className="px-3 py-1 rounded-full bg-primary/10 text-primary font-medium">Technology</span>
                      <span>·</span>
                      <span>Feb 28, 2026</span>
                    </div>
                    <h3 className="text-xl font-bold mb-3 line-clamp-2 group-hover:text-primary transition-colors">
                      Sample Post Title That Shows The Beauty Of Typography
                    </h3>
                    <p className="text-muted-foreground text-sm line-clamp-3 mb-4 leading-relaxed flex-1">
                      This is a preview of the post content. Discover insights, tutorials, and thought-provoking ideas...
                    </p>
                    <div className="flex items-center gap-3 pt-4 border-t border-border/50">
                      <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-purple-600 flex items-center justify-center text-primary-foreground font-bold text-sm flex-shrink-0">
                        A
                      </div>
                      <div>
                        <div className="text-sm font-medium">Author Name</div>
                        <div className="text-xs text-muted-foreground">5 min read</div>
                      </div>
                    </div>
                  </div>
                </motion.article>
              ))}
            </motion.div>
          </StaggerContainer>
        </div>
      </section>

      {/* CTA Section - Symmetric */}
      <section className="py-24">
        <div className="container-symmetric">
          <FadeIn>
            <div className="relative rounded-[2.5rem] overflow-hidden">
              {/* Background gradient */}
              <div className="absolute inset-0 bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-600 animate-gradient"></div>
              
              {/* Symmetric decorative elements */}
              <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-white/10 rounded-full blur-3xl"></div>
              <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-black/10 rounded-full blur-3xl"></div>
              
              <div className="relative z-10 px-8 py-20 sm:px-16 sm:py-28 text-center max-w-4xl mx-auto">
                <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight">
                  Ready to Start Writing?
                </h2>
                <p className="text-xl text-white/80 mb-10 max-w-2xl mx-auto leading-relaxed">
                  Join thousands of writers who share their stories every day. 
                  Create your free account and start publishing in minutes.
                </p>
                <Link
                  href="/register"
                  className="group inline-flex items-center justify-center px-12 py-5 text-lg font-semibold text-primary bg-white rounded-2xl hover:bg-white/90 transition-all duration-300 shadow-2xl hover:scale-105 button-press"
                >
                  Create Free Account
                  <svg className="w-6 h-6 ml-2 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                  </svg>
                </Link>
                
                <p className="text-white/60 text-sm mt-6">
                  No credit card required · Free forever · Cancel anytime
                </p>
              </div>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Footer - Symmetric */}
      <footer className="border-t bg-muted/30">
        <div className="container-symmetric py-16">
          <div className="grid md:grid-cols-5 gap-12 mb-12">
            <div className="md:col-span-2">
              <Link href="/" className="inline-flex items-center gap-3 mb-6">
                <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-primary to-purple-600 flex items-center justify-center shadow-lg">
                  <svg className="w-6 h-6 text-primary-foreground" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/>
                  </svg>
                </div>
                <span className="text-xl font-bold">Blog Platform</span>
              </Link>
              <p className="text-muted-foreground mb-6 max-w-xs">
                A modern platform for writers and readers to connect, share, and discover amazing stories.
              </p>
              <div className="flex gap-3">
                {['twitter', 'github', 'linkedin'].map((social) => (
                  <a key={social} href="#" className="w-10 h-10 rounded-xl bg-secondary flex items-center justify-center hover:bg-primary hover:text-primary-foreground transition-all duration-300 hover:scale-110">
                    <span className="sr-only">{social}</span>
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                      <circle cx="12" cy="12" r="4"/>
                    </svg>
                  </a>
                ))}
              </div>
            </div>
            
            {[
              { title: 'Product', links: ['Posts', 'About', 'Pricing'] },
              { title: 'Company', links: ['Privacy', 'Terms', 'Contact'] },
              { title: 'Resources', links: ['Blog', 'Help Center', 'Guidelines'] },
            ].map((column) => (
              <div key={column.title}>
                <h4 className="font-semibold mb-4">{column.title}</h4>
                <ul className="space-y-3 text-sm text-muted-foreground">
                  {column.links.map((link) => (
                    <li key={link}>
                      <Link href={`/${link.toLowerCase()}`} className="hover:text-primary transition-colors">
                        {link}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          
          <div className="border-t pt-8 flex flex-col sm:flex-row justify-between items-center gap-4">
            <p className="text-sm text-muted-foreground">
              © 2026 Blog Platform. Crafted with ❤️ using Next.js & Drizzle.
            </p>
            <div className="flex gap-6 text-sm text-muted-foreground">
              <Link href="/privacy" className="hover:text-primary transition-colors">Privacy</Link>
              <Link href="/terms" className="hover:text-primary transition-colors">Terms</Link>
              <Link href="/cookies" className="hover:text-primary transition-colors">Cookies</Link>
            </div>
          </div>
        </div>
      </footer>
    </PageTransition>
  )
}
