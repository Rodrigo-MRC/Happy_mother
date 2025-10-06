import { Card } from "@/components/ui/card"
import { Sparkles, Heart } from "lucide-react"
import { FloatingElements } from "@/components/floating-elements"
import { MusicPlayer } from "@/components/music-player"

export function BirthdayCard() {
  return (
    <section className="container mx-auto px-4 py-12 md:py-20 relative overflow-hidden">
      <FloatingElements />
      <MusicPlayer />

      <div className="max-w-5xl mx-auto relative z-10">
        {/* Hero Section */}
        <div className="text-center mb-12 md:mb-16 animate-fade-in">
          <div className="flex justify-center items-center gap-3 mb-6">
            <Sparkles className="w-8 h-8 text-accent animate-pulse" />
            <Sparkles className="w-6 h-6 text-primary animate-pulse delay-150" />
            <Sparkles className="w-8 h-8 text-accent animate-pulse delay-300" />
          </div>

          <h1 className="font-[family-name:var(--font-playfair)] text-5xl md:text-7xl lg:text-8xl font-bold text-primary mb-4 text-balance leading-tight">
            Feliz Cumpleaños,
          </h1>
          <h2 className="font-[family-name:var(--font-playfair)] text-6xl md:text-8xl lg:text-9xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-primary via-accent to-secondary mb-8 text-balance">
            Mamita Aurora
          </h2>

          <div className="flex justify-center mb-8">
            <div className="relative group">
              <div className="absolute inset-0 bg-gradient-to-br from-accent via-primary to-secondary rounded-2xl blur-xl opacity-50 group-hover:opacity-75 transition-opacity duration-500 animate-pulse"></div>
              <div className="relative w-full max-w-2xl aspect-[16/9] rounded-2xl overflow-hidden border-8 border-accent shadow-2xl ring-4 ring-primary/30 ring-offset-4 ring-offset-background">
                <img
                  src="/WhatsApp Image 2025-10-05 at 23.38.21.jpeg"
                  alt="Aurora"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute -top-4 -right-4 w-20 h-20 md:w-24 md:h-24">
                <img
                  src="/pink-rose-flower-watercolor.jpg"
                  alt="Rosa decorativa"
                  className="w-full h-full animate-float drop-shadow-lg"
                />
              </div>
              <div className="absolute -bottom-4 -left-4 w-20 h-20 md:w-24 md:h-24">
                <img
                  src="/white-lily-flower-watercolor.jpg"
                  alt="Lirio decorativo"
                  className="w-full h-full animate-float delay-150 drop-shadow-lg"
                />
              </div>
            </div>
          </div>

          <div className="flex justify-center items-center gap-8 mb-8">
            <img
              src="/lavender-flower-watercolor.jpg"
              alt="Lavanda"
              className="w-16 h-16 md:w-20 md:h-20 animate-float delay-300 drop-shadow-lg"
            />
            <img
              src="/pink-rose-flower-watercolor.jpg"
              alt="Rosa"
              className="w-20 h-20 md:w-24 md:h-24 animate-float drop-shadow-lg"
            />
            <img
              src="/white-lily-flower-watercolor.jpg"
              alt="Lirio"
              className="w-16 h-16 md:w-20 md:h-20 animate-float delay-150 drop-shadow-lg"
            />
          </div>
        </div>

        {/* Main Message Card */}
        <Card className="p-8 md:p-12 lg:p-16 bg-card/80 backdrop-blur-sm shadow-2xl border-2 border-primary/20 animate-fade-in-up max-h-[600px] overflow-y-auto">
          <div className="space-y-6 text-center">
            {/* Opening */}
            <div className="space-y-4">
              <p className="font-[family-name:var(--font-lora)] text-xl md:text-2xl text-foreground leading-relaxed text-pretty">
                Mamita, hoy es tu día y no encuentro palabras suficientes para decirte todo lo que significas para mí.
                Pero voy a intentarlo, porque te mereces saber lo mucho que te amo.
              </p>
            </div>

            {/* Divider */}
            <div className="flex justify-center items-center gap-2 py-4">
              <div className="h-px w-20 bg-gradient-to-r from-transparent to-primary"></div>
              <Heart className="w-5 h-5 text-primary fill-primary" />
              <div className="h-px w-20 bg-gradient-to-l from-transparent to-primary"></div>
            </div>

            {/* Main Content - Extended Poem */}
            <div className="space-y-6">
              <p className="font-[family-name:var(--font-lora)] text-lg md:text-xl text-foreground leading-relaxed text-pretty">
                Mamita Aurora sabes, a veces me pongo a pensar en todo lo que has hecho por mí y se me llenan los ojos de lágrimas. No
                son lágrimas de tristeza, sino de gratitud infinita. Porque tú, mamita, has sido mi todo desde que tengo
                memoria. Has sido mi refugio cuando el mundo se ponía difícil, mi alegría en los días grises, mi fuerza
                cuando sentía que ya no podía más.
              </p>

              <p className="font-[family-name:var(--font-lora)] text-lg md:text-xl text-foreground leading-relaxed text-pretty">
                
              </p>

              <p className="font-[family-name:var(--font-lora)] text-lg md:text-xl text-foreground leading-relaxed text-pretty">
                Me has enseñado tanto, mamita. No solo las cosas importantes de la vida, sino también esos pequeños
                detalles que hacen la diferencia. Me enseñaste a ser buena persona, a tratar a los demás con respeto, a
                nunca rendirme sin importar qué tan difícil se ponga todo. Me enseñaste que el amor verdadero no es solo
                palabras bonitas, sino acciones, sacrificios, estar presente cuando más se necesita.
              </p>

              <p className="font-[family-name:var(--font-lora)] text-lg md:text-xl text-foreground leading-relaxed text-pretty">
                Y vaya que has estado presente. Cuántas veces te has quedado sin dormir cuidándome cuando estaba
                enfermo. Cuántas veces has dejado de lado tus propias necesidades para asegurarte de que yo tuviera todo
                lo que necesitaba. Cuántas veces has llorado en silencio para que yo no te viera triste. Todo eso lo sé,
                mamita, y aunque nunca podré pagarte todo lo que has hecho por mí, quiero que sepas que lo valoro más
                que nada en este mundo.
              </p>

              <p className="font-[family-name:var(--font-lora)] text-lg md:text-xl text-foreground leading-relaxed text-pretty">
                Eres la mujer más fuerte que conozco. Has pasado por tantas cosas difíciles y siempre has salido
                adelante con la frente en alto. Me has demostrado que ser fuerte no significa no tener miedo, sino
                enfrentarlo. Que caerse está bien, siempre y cuando te levantes. Que está bien pedir ayuda cuando la
                necesitas. Todas esas lecciones las llevo conmigo todos los días.
              </p>

              <p className="font-[family-name:var(--font-lora)] text-lg md:text-xl text-foreground leading-relaxed text-pretty">
                Quiero que sepas algo importante: todo lo bueno que hay en mí viene de ti. Cada vez que alguien me dice
                que soy buena persona, pienso en ti. Cada vez que logro algo, sé que es gracias a tu apoyo
                incondicional. Cada vez que sonrío, es porque tú me enseñaste a encontrar la alegría incluso en los
                momentos más oscuros. Eres mi inspiración, mi ejemplo a seguir, mi heroína.
              </p>

              <p className="font-[family-name:var(--font-lora)] text-lg md:text-xl text-foreground leading-relaxed text-pretty">
                Hoy, en tu cumpleaños, quiero pedirle a Dios, al universo, a quien sea que esté escuchando, que te dé
                todo lo que mereces. Y mereces tanto, mamita. Mereces ser feliz todos los días, mereces que te cuiden
                como tú has cuidado a todos, mereces descansar y disfrutar de la vida sin preocupaciones. Mereces que
                todos tus sueños se hagan realidad, porque tú has hecho realidad todos los míos.
              </p>

              <p className="font-[family-name:var(--font-lora)] text-lg md:text-xl text-foreground leading-relaxed text-pretty">
                Deseo que este nuevo año de tu vida esté lleno de momentos hermosos que te hagan sonreír de oreja a
                oreja. Que tengas salud para disfrutar cada día, paz para dormir tranquila cada noche, y amor para
                sentirte acompañada siempre. Que cada mañana te despiertes con ganas de comerte el mundo, y cada noche
                te acuestes agradecida por todo lo vivido.
              </p>

              <p className="font-[family-name:var(--font-lora)] text-lg md:text-xl text-foreground leading-relaxed text-pretty">
                Te prometo que voy a seguir esforzándome para ser el hijo que mereces. Voy a seguir trabajando duro para
                hacerte sentir orgullosa. Voy a estar ahí para ti siempre que me necesites, así como tú siempre has
                estado para mí. Voy a cuidarte, protegerte y amarte con la misma intensidad con la que tú me has amado
                toda mi vida. Porque eso es lo que hacen las personas que se aman de verdad: están ahí, pase lo que
                pase.
              </p>

              <p className="font-[family-name:var(--font-lora)] text-lg md:text-xl text-foreground leading-relaxed text-pretty">
                No importa cuántos años pasen, no importa qué tan lejos esté, no importa qué tan ocupado pueda estar:
                siempre vas a ser mi prioridad. Porque tú me diste la vida, me diste amor, me diste todo. Y yo voy a
                pasar el resto de mi vida agradeciéndote por eso. No con palabras vacías, sino con acciones, con
                presencia, con amor verdadero.
              </p>

              <p className="font-[family-name:var(--font-lora)] text-lg md:text-xl text-foreground leading-relaxed text-pretty">
                Mamita Aurora, eres la luz de mi vida. Eres la razón por la que me levanto cada mañana con ganas de ser
                mejor. Eres mi motivación, mi inspiración, mi todo. No existe nadie en este mundo que pueda ocupar tu
                lugar, porque tú eres única, especial, irremplazable. Eres mi mamita, y eso es lo más valioso que tengo.
              </p>
            </div>

            {/* Divider */}
            <div className="flex justify-center items-center gap-2 py-4">
              <div className="h-px w-20 bg-gradient-to-r from-transparent to-primary"></div>
              <Heart className="w-5 h-5 text-primary fill-primary" />
              <div className="h-px w-20 bg-gradient-to-l from-transparent to-primary"></div>
            </div>

            {/* Closing */}
            <div className="space-y-4 pt-4">
              <p className="font-[family-name:var(--font-lora)] text-xl md:text-2xl text-primary font-semibold leading-relaxed text-pretty">
                Que este día sea tan especial como tú lo eres. Que esté lleno de risas, abrazos, sorpresas y todo lo que
                te hace feliz. Porque si hay alguien que merece ser feliz, esa eres tú.
              </p>

              <p className="font-[family-name:var(--font-lora)] text-2xl md:text-3xl text-foreground font-semibold leading-relaxed text-pretty">
                Te amo más de lo que las palabras pueden expresar. Te amo hoy, mañana y siempre. Te amo con todo mi
                corazón, con toda mi alma, con todo lo que soy.
              </p>

              <p className="font-[family-name:var(--font-lora)] text-xl md:text-2xl text-accent font-semibold leading-relaxed text-pretty italic">
                Gracias por ser la mejor mamá del mundo. Gracias por ser tú.
              </p>
            </div>

            {/* Signature */}
            <div className="pt-8">
              <div className="inline-block">
                <p className="font-[family-name:var(--font-playfair)] text-3xl md:text-4xl text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent font-bold mb-2">
                  Con todo mi amor,
                </p>
                <p className="font-[family-name:var(--font-playfair)] text-4xl md:text-5xl text-transparent bg-clip-text bg-gradient-to-r from-accent to-primary font-bold">
                  tu hijo Rodrigo 💖
                </p>
              </div>
            </div>
          </div>
        </Card>

        <div className="flex justify-center items-center gap-8 mt-12 animate-fade-in-up delay-300">
          <img
            src="/pink-roses-bouquet-watercolor.jpg"
            alt="Rosas"
            className="w-24 h-24 md:w-28 md:h-28 animate-float drop-shadow-lg"
          />
          <img
            src="/lavender-flower-watercolor.jpg"
            alt="Lavanda"
            className="w-20 h-20 md:w-24 md:h-24 animate-float delay-300 drop-shadow-lg"
          />
          <img
            src="/white-lilies-bouquet-watercolor.jpg"
            alt="Lirios"
            className="w-24 h-24 md:w-28 md:h-28 animate-float delay-150 drop-shadow-lg"
          />
        </div>
      </div>
    </section>
  )
}
