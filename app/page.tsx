

export default function Home() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen py-6 sm:py-8 lg:py-12 px-4 sm:px-6 lg:px-8 bg-neutral-950 bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(120,119,198,0.3),rgba(255,255,255,0))]">
      <div className="mb-6 sm:mb-8 lg:mb-10">
  <div className="w-16 h-16 sm:w-20 sm:h-20 md:w-24 md:h-24 lg:w-28 lg:h-28 rounded-2xl flex items-center justify-center shadow-lg p-2 sm:p-3 motion-safe:animate-spin-slow motion-reduce:animate-none hover:motion-safe:animate-spin-360">
          <img 
            src="/mini-icon.png" 
            alt="Finampy Logo" 
            className="w-full h-full object-contain"
          />
        </div>
      </div>
      
      <div className="text-center w-full max-w-xs sm:max-w-2xl md:max-w-3xl lg:max-w-4xl xl:max-w-5xl">
        <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold text-white leading-tight sm:leading-tight md:leading-tight lg:leading-tight">
          Leve a sua presença digital<br className="hidden sm:block" />
          <span className="sm:hidden"> </span>para o próximo nível.
        </h1>
      </div>
      
      <div className="mt-4 sm:mt-6 lg:mt-8 w-full max-w-xs sm:max-w-lg md:max-w-xl lg:max-w-2xl text-center">
        <p className="text-sm sm:text-base md:text-lg lg:text-xl text-white/90 leading-relaxed px-2 sm:px-0">
          Na Finampy, aceleramos a evolução digital da sua empresa com soluções sob medida. Podemos ser parte do seu time no dia a dia ou o impulso que faltava para inovar com mais velocidade.
        </p>
      </div>
      
      <a
        href="https://cal.com/finampy/30min"
        target="_blank"
        rel="noopener noreferrer"
        className="bg-zinc-800 hover:bg-zinc-700 active:bg-zinc-900 text-white py-3 sm:py-3 lg:py-4 px-6 sm:px-8 lg:px-10 mt-6 sm:mt-8 lg:mt-10 rounded-2xl text-sm sm:text-base lg:text-lg font-medium transition-all duration-200 hover:scale-105 active:scale-95 shadow-lg hover:shadow-xl flex items-center justify-center"
      >
        Comece um projeto
      </a>
    </div>
  );
}
