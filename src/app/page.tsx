"use client";

import NavbarLayoutFloatingInline from '@/components/navbar/NavbarLayoutFloatingInline';
import HeroBillboard from '@/components/sections/hero/HeroBillboard';
import ProductCardTwo from '@/components/sections/product/ProductCardTwo';
import FeatureBorderGlow from '@/components/sections/feature/featureBorderGlow/FeatureBorderGlow';
import MetricSplitMediaAbout from '@/components/sections/about/MetricSplitMediaAbout';
import TestimonialCardFifteen from '@/components/sections/testimonial/TestimonialCardFifteen';
import ContactCTA from '@/components/sections/contact/ContactCTA';
import FooterSimple from '@/components/sections/footer/FooterSimple';
import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import { Film, Clapperboard, Sparkles, Music, Volume2, Palette, Award, MessageSquare } from 'lucide-react';

export default function LandingPage() {
  return (
    <ThemeProvider
      defaultButtonVariant="bounce-effect"
      defaultTextAnimation="entrance-slide"
      borderRadius="soft"
      contentWidth="medium"
      sizing="large"
      background="none"
      cardStyle="subtle-shadow"
      primaryButtonStyle="flat"
      secondaryButtonStyle="glass"
      headingFontWeight="medium"
    >
      <div id="nav" data-section="nav">
        <NavbarLayoutFloatingInline
          brandName="Studio"
          navItems={[
            { name: "Work", id: "work" },
            { name: "Services", id: "services" },
            { name: "About", id: "about" },
            { name: "Contact", id: "contact" }
          ]}
          button={{ text: "Get Started", href: "contact" }}
        />
      </div>

      <div id="hero" data-section="hero">
        <HeroBillboard
          title="Cinematic Stories Brought to Life"
          description="Professional video editing that transforms raw footage into compelling visual narratives. Specializing in commercials, documentaries, music videos, and corporate content."
          background={{ variant: "plain" }}
          tag="Video Editor"
          tagIcon={Film}
          buttons={[
            { text: "View Portfolio", href: "#work" },
            { text: "Get in Touch", href: "#contact" }
          ]}
          imageSrc="http://img.b2bpic.net/free-photo/slide-view-streaming-home-studio-equipped-with-professional-equipment-esport-competition_482257-551.jpg"
          imageAlt="Professional video editing workstation"
          mediaAnimation="blur-reveal"
        />
      </div>

      <div id="work" data-section="work">
        <ProductCardTwo
          title="Featured Work"
          description="A selection of recent projects showcasing diverse editing styles and production quality"
          tag="Portfolio"
          tagIcon={Clapperboard}
          textboxLayout="default"
          useInvertedBackground={false}
          animationType="slide-up"
          gridVariant="uniform-all-items-equal"
          products={[
            {
              id: "1",              brand: "Brand Campaign",              name: "Nike Commercial - Summer Collection",              price: "2:45",              rating: 5,
              reviewCount: "24k views",              imageSrc: "http://img.b2bpic.net/free-photo/young-filmmaker-working-media-post-production-from-agency-office_482257-119708.jpg",              imageAlt: "Nike commercial edit"
            },
            {
              id: "2",              brand: "Music Video",              name: "Indie Artist - 'Neon Dreams'",              price: "4:32",              rating: 5,
              reviewCount: "156k views",              imageSrc: "http://img.b2bpic.net/free-photo/video-maker-editing-montage-clips-coloring-software-home_482257-126243.jpg",              imageAlt: "Music video production"
            },
            {
              id: "3",              brand: "Documentary",              name: "Nature Series - 'Untamed'",              price: "28:15",              rating: 5,
              reviewCount: "89k views",              imageSrc: "http://img.b2bpic.net/free-photo/professional-cameraman-recording-poeple-watching-football-public-place-night_1268-18138.jpg",              imageAlt: "Documentary series edit"
            }
          ]}
        />
      </div>

      <div id="services" data-section="services">
        <FeatureBorderGlow
          title="Services & Expertise"
          description="Comprehensive video editing and post-production solutions tailored to your creative vision"
          tag="What I Offer"
          tagIcon={Sparkles}
          textboxLayout="default"
          useInvertedBackground={false}
          animationType="slide-up"
          features={[
            {
              icon: Film,
              title: "Commercial Editing",              description: "Fast-paced, polished edits for brands and advertising campaigns with color grading and sound design"
            },
            {
              icon: Music,
              title: "Music Video Production",              description: "Creative visual storytelling synchronized with audio, featuring motion graphics and effects"
            },
            {
              icon: Clapperboard,
              title: "Documentary & Narrative",              description: "Thoughtful, narrative-driven edits that preserve authenticity while maintaining visual engagement"
            },
            {
              icon: Sparkles,
              title: "Motion Graphics & VFX",              description: "Dynamic animated graphics, transitions, and visual effects that enhance your story"
            },
            {
              icon: Volume2,
              title: "Sound Design & Mixing",              description: "Professional audio editing, mixing, and sound design for immersive viewing experience"
            },
            {
              icon: Palette,
              title: "Color Grading",              description: "Cinematic color correction and grading to achieve your desired visual aesthetic"
            }
          ]}
        />
      </div>

      <div id="about" data-section="about">
        <MetricSplitMediaAbout
          tag="Background"
          tagIcon={Award}
          title="Crafting Visual Stories for Over 7 Years"
          description="With a passion for visual storytelling and a keen eye for detail, I've worked with brands, filmmakers, and creators to bring their visions to life. My approach combines technical precision with creative innovation, ensuring every frame serves the narrative."
          metrics={[
            { value: "500+", title: "Projects Completed" },
            { value: "8M+", title: "Total Views Across All Work" }
          ]}
          imageSrc="http://img.b2bpic.net/free-photo/creative-team-improving-footage-visuals_482257-121439.jpg"
          imageAlt="Professional video editing studio setup"
          useInvertedBackground={false}
          mediaAnimation="slide-up"
          metricsAnimation="slide-up"
        />
      </div>

      <div id="testimonials" data-section="testimonials">
        <TestimonialCardFifteen
          testimonial="Working with this editor transformed our project. The attention to detail, creative problem-solving, and quick turnaround made all the difference. Highly recommended for any production."
          rating={5}
          author="Sarah Chen, Creative Director"
          avatars={[
            { src: "http://img.b2bpic.net/free-photo/happy-businessman-smiling-camera_1163-4660.jpg", alt: "Sarah Chen" },
            { src: "http://img.b2bpic.net/free-photo/happy-businessman-smiling-camera_1163-4660.jpg", alt: "Client testimonial" },
            { src: "http://img.b2bpic.net/free-photo/happy-businessman-smiling-camera_1163-4660.jpg", alt: "Client testimonial" },
            { src: "http://img.b2bpic.net/free-photo/happy-businessman-smiling-camera_1163-4660.jpg", alt: "Client testimonial" }
          ]}
          ratingAnimation="slide-up"
          avatarsAnimation="slide-up"
          useInvertedBackground={false}
        />
      </div>

      <div id="contact" data-section="contact">
        <ContactCTA
          tag="Let's Collaborate"
          tagIcon={MessageSquare}
          title="Ready to Start Your Project?"
          description="Have a project in mind? I'd love to discuss how I can bring your vision to life with professional editing and creative direction. Let's create something amazing together."
          buttons={[
            { text: "Start a Project", href: "mailto:hello@videostudio.com" },
            { text: "View More Work", href: "#work" }
          ]}
          background={{ variant: "plain" }}
          useInvertedBackground={false}
        />
      </div>

      <div id="footer" data-section="footer">
        <FooterSimple
          columns={[
            {
              title: "Navigate",              items: [
                { label: "Portfolio", href: "#work" },
                { label: "Services", href: "#services" },
                { label: "About", href: "#about" }
              ]
            },
            {
              title: "Connect",              items: [
                { label: "Instagram", href: "https://instagram.com" },
                { label: "Vimeo", href: "https://vimeo.com" },
                { label: "Email", href: "mailto:hello@videostudio.com" }
              ]
            },
            {
              title: "Resources",              items: [
                { label: "Privacy Policy", href: "#" },
                { label: "Terms of Service", href: "#" },
                { label: "Contact", href: "#contact" }
              ]
            }
          ]}
          bottomLeftText="© 2025 Video Studio. All rights reserved."
          bottomRightText="Professional Editing Services"
        />
      </div>
    </ThemeProvider>
  );
}
