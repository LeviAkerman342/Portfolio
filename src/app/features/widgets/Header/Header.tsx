import Image from 'next/image';

export function Header() {
  return (
    <header className="h-screen flex items-center justify-center px-10">
      <div className="hero w-full max-w-7xl flex flex-col md:flex-row items-center justify-between gap-16">

        {/* ФОТО СЛЕВА */}
        <div className="flex-shrink-0">
          <Image
            src="https://i.pinimg.com/736x/79/8c/26/798c26cdbe2c4bd16440423b0c8056b9.jpg"
            alt="Никита"
            width={400}
            height={400}
            className="
    rounded-2xl
    border-4 border-accent 
    shadow-[0_0_80px_rgba(57,255,20,0.9)]
    object-cover
    ring-8 ring-accent/20
    transition-all duration-700 ease-out
    hover:scale-110 
    hover:shadow-[0_0_140px_rgba(57,255,20,1)]
    hover:ring-accent/50
    hover:rotate-3
  "
            priority
          />
        </div>

        <div className="text-left">
          <h1 className="text-8xl md:text-9xl lg:text-[10rem] font-black leading-none">
            <span className="inline-block bg-gradient-to-r from-white via-[#39ff14] to-[#00ff88] bg-clip-text text-transparent drop-shadow-[0_0_30px_#39ff14]">
              НИКИТА
            </span>
          </h1>

          <p className="text-3xl md:text-4xl mt-6 bg-gradient-to-r from-accent to-accent-dark bg-clip-text text-transparent font-bold">
            C# • Flutter • Node.js • Godot • Dart
          </p>

          <p className="text-xl md:text-2xl mt-8 opacity-90 italic leading-relaxed max-w-2xl">
            Код должен быть не просто рабочим —<br />
            <span className="text-accent font-bold">он должен быть искусством</span>
          </p>
        </div>
      </div>
    </header>
  );
}