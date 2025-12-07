import Image from 'next/image';
import { cn } from '@/app/shared/lib/cn';

interface Props {
  name: string;
  description: string | null;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
  html_url: string;
  homepage: string | null;
  owner: string;
}

export function ProjectCard({
  name,
  description,
  language,
  stargazers_count,
  forks_count,
  html_url,
  homepage,
  owner,
}: Props) {
  return (
    <div className="w-full max-w-md mx-auto group relative overflow-hidden rounded-3xl bg-gradient-to-br from-black/40 via-black/20 to-black/40 border border-accent/20 backdrop-blur-2xl transition-all duration-700 hover:border-accent hover:shadow-2xl hover:shadow-accent/50 hover:-translate-y-6 hover:rotate-1"
    style={{ maxWidth: "420px" }}>
      {/* НЕОНОВАЯ ЛИНИЯ ПО ВЕРХУ */}
      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-accent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-1000" />
      
      {/* ПРЕВЬЮ С ГЛУБИНОЙ */}
      <div className="relative h-56 md:h-64 overflow-hidden bg-black/50">
        <Image
          src={`https://opengraph.githubassets.com/1/${owner}/${name}`}
          alt={name}
          width={1200}
          height={600}
          className="w-full h-full object-cover transition-all duration-1000 group-hover:scale-110 group-hover:brightness-150"
          unoptimized
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />
        
        {/* ГЛИТЧ-ТЕКСТ НА ХОВЕРЕ */}
        <div className="absolute top-4 left-4 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
          <div className="glitch text-accent text-4xl font-black tracking-wider" data-text={name}>
            {name}
          </div>
        </div>
      </div>

      {/* КОНТЕНТ */}
      <div className="relative p-8">
        {/* НАЗВАНИЕ */}
        <h3 className="text-3xl font-black text-transparent bg-clip-text bg-gradient-to-r from-white via-accent to-accent-dark mb-4 tracking-wider">
          {name}
        </h3>

        {/* ОПИСАНИЕ */}
        <p className="text-gray-300 text-sm leading-relaxed mb-6 line-clamp-3 opacity-90">
          {description || 'Кибернетический проект высшего уровня...'}
        </p>

        {/* ТЕГИ */}
        <div className="flex flex-wrap gap-3 mb-8">
          {language && (
            <span className="px-5 py-2 bg-accent/20 border border-accent text-accent rounded-full text-xs font-bold tracking-widest 
                             shadow-[0_0_20px_rgba(57,255,20,0.5)] hover:bg-accent hover:text-black transition-all">
              {language}
            </span>
          )}
          <span className="px-4 py-2 bg-white/5 border border-accent/40 text-accent rounded-full text-xs flex items-center gap-1">
            Stars {stargazers_count}
          </span>
          <span className="px-4 py-2 bg-white/5 border border-accent/40 text-accent rounded-full text-xs flex items-center gap-1">
            Forks {forks_count}
          </span>
        </div>

        {/* ССЫЛКИ */}
        <div className="flex gap-8">
          <a
            href={html_url}
            target="_blank"
            rel="noreferrer"
            className="relative inline-block text-accent font-black tracking-wider text-lg after:absolute after:bottom-0 after:left-0 after:w-0 after:h-0.5 after:bg-accent after:transition-all after:duration-300 hover:after:w-full"
          >
            GitHub →
          </a>
          {homepage && (
            <a
              href={homepage}
              target="_blank"
              rel="noreferrer"
              className="relative inline-block text-accent font-black tracking-wider text-lg after:absolute after:bottom-0 after:left-0 after:w-0 after:h-0.5 after:bg-accent after:transition-all after:duration-300 hover:after:w-full"
            >
              Live →
            </a>
          )}
        </div>
      </div>

      {/* УГЛОВЫЕ НЕОНОВЫЕ ЛИНИИ ПРИ ХОВЕРЕ */}
      <div className="absolute inset-0 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-700">
        <div className="absolute top-4 left-4 w-16 h-16 border-t-4 border-l-4 border-accent rounded-tl-3xl" />
        <div className="absolute top-4 right-4 w-16 h-16 border-t-4 border-r-4 border-accent rounded-tr-3xl" />
        <div className="absolute bottom-4 left-4 w-16 h-16 border-b-4 border-l-4 border-accent rounded-bl-3xl" />
        <div className="absolute bottom-4 right-4 w-16 h-16 border-b-4 border-r-4 border-accent rounded-br-3xl" />
      </div>
    </div>
  );
}