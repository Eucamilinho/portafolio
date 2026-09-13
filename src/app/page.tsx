import NavPill from "@/components/NavPill";
import AvatarShowcase from "@/components/AvatarShowcase";
import ProjectGallery from "@/components/ProjectGallery";
import Preloader from "@/components/Preloader";

export default function Home() {
  return (
    <div className="min-h-dvh w-full flex flex-col bg-[var(--bg-canvas)] text-[var(--text-primary)] transition-colors duration-200">
      {/* Vertical Split Curtain Preloader */}
      <Preloader />

      {/* Floating Navigation Pill (16px border-radius) */}
      <NavPill brandName="Jerson" />

      {/* Main Exhibition Space */}
      <main className="flex flex-col flex-1 w-full pt-24 sm:pt-28 pb-20">
        {/* Centered Avatar Showcase (1:1 white card, zero text) */}
        <section className="flex flex-col items-center justify-center px-4">
          <AvatarShowcase />

          {/* Hero Description */}
          <div className="mt-5 sm:mt-6 flex flex-col items-center max-w-[500px] text-center px-4">
            <p className="text-[16px] sm:text-[17px] leading-[1.4] text-[var(--text-secondary)] font-normal tracking-[-0.15px]">
              Diseño de producto y arquitectura frontend. Creando experiencias digitales
              enfocadas en la simplicidad, la interacción y el detalle visual.
            </p>
          </div>
        </section>

        {/* Project Showcase Section */}
        <div className="mt-10 sm:mt-12">
          <ProjectGallery />
        </div>
      </main>
    </div>
  );
}


