import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Check, 
  Star, 
  BookOpen, 
  Download, 
  Award, 
  Clock, 
  ShieldCheck, 
  ChevronDown, 
  Menu,
  Pencil,
  Shapes,
  Library,
  Palette,
  GraduationCap,
  Heart,
  RefreshCw,
  Zap,
  Layout
} from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";

// Import assets
import heroMockup from "@assets/generated_images/mobile_phone_displaying_colorful_educational_worksheets_for_kids.png";
import bonusCalligraphy from "@assets/generated_images/calligraphy_worksheet_preview.png";
import bonusMaze from "@assets/generated_images/maze_activity_worksheet.png";
import bonusReading from "@assets/generated_images/early_reading_worksheet.png";
import bonusDrawings from "@assets/generated_images/coloring_pages_preview.png";
import bonusCertificate from "@assets/generated_images/kids_certificate_of_completion.png";
import teacherPhoto from "@assets/generated_images/professional_teacher_portrait_with_glasses.png";
import testimonial1 from "@assets/generated_images/female_preschool_teacher_portrait.png";
import testimonial2 from "@assets/generated_images/smiling_mother_portrait.png";
import testimonial3 from "@assets/generated_images/smiling_father_portrait.png";

const FloatingBadge = () => (
  <motion.div 
    initial={{ y: -20, opacity: 0 }}
    animate={{ y: 0, opacity: 1 }}
    className="fixed top-4 left-1/2 transform -translate-x-1/2 z-50 w-[90%] md:w-auto"
  >
    <div className="bg-gradient-to-r from-ped-primary to-ped-secondary text-white px-6 py-3 md:px-8 md:py-4 rounded-full shadow-2xl text-sm md:text-base font-black flex items-center justify-center gap-3 animate-pulse border-2 border-white/20 w-full">
      <Zap className="w-5 h-5 fill-yellow-300 text-yellow-300 shrink-0" />
      <span className="truncate">DESCONTO ESPECIAL SÓ HOJE • 01/12/2025</span>
    </div>
  </motion.div>
);

const CountdownTimer = ({ targetDate }: { targetDate: Date }) => {
  const [timeLeft, setTimeLeft] = useState({ hours: 0, minutes: 0, seconds: 0 });

  useEffect(() => {
    const interval = setInterval(() => {
      const now = new Date();
      const difference = targetDate.getTime() - now.getTime();

      if (difference > 0) {
        setTimeLeft({
          hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
          minutes: Math.floor((difference / 1000 / 60) % 60),
          seconds: Math.floor((difference / 1000) % 60),
        });
      }
    }, 1000);

    return () => clearInterval(interval);
  }, [targetDate]);

  const TimeBox = ({ value, label }: { value: number, label: string }) => (
    <div className="flex flex-col items-center mx-2">
      <div className="bg-white text-red-600 font-display font-bold text-2xl md:text-4xl rounded-lg p-2 md:p-4 shadow-md min-w-[60px] md:min-w-[80px] text-center">
        {String(value).padStart(2, '0')}
      </div>
      <span className="text-white text-xs mt-1 font-medium uppercase tracking-wider">{label}</span>
    </div>
  );

  return (
    <div className="flex justify-center items-center py-4">
      <TimeBox value={timeLeft.hours} label="Horas" />
      <span className="text-white text-2xl font-bold mb-6">:</span>
      <TimeBox value={timeLeft.minutes} label="Minutos" />
      <span className="text-white text-2xl font-bold mb-6">:</span>
      <TimeBox value={timeLeft.seconds} label="Segundos" />
    </div>
  );
};

export default function LandingPage() {
  // Set countdown target to end of day
  const targetDate = new Date();
  targetDate.setHours(23, 59, 59);

  const scrollToPricing = () => {
    document.getElementById('pricing')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-background font-sans overflow-x-hidden selection:bg-ped-primary selection:text-white">
      <FloatingBadge />

      {/* HEADER / HERO */}
      <header className="relative pt-20 pb-12 px-4 md:pt-32 md:pb-20 overflow-hidden bg-gradient-to-b from-ped-light to-background">
        {/* Background decorative blobs */}
        <div className="absolute top-0 left-0 w-64 h-64 bg-ped-secondary/10 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2" />
        <div className="absolute top-1/3 right-0 w-96 h-96 bg-ped-primary/10 rounded-full blur-3xl translate-x-1/3" />

        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-8 items-center relative z-10">
          <motion.div 
            initial={{ x: -50, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.6 }}
            className="text-center md:text-left"
          >
            <Badge variant="secondary" className="bg-ped-light text-ped-primary mb-4 font-bold border-ped-primary/20">
              <Star className="w-3 h-3 mr-1 fill-ped-accent text-ped-accent" />
              OFERTA LIMITADA - ACESSO IMEDIATO
            </Badge>
            
            <h1 className="text-4xl md:text-6xl font-black text-gray-900 leading-tight mb-4">
              <span className="text-ped-primary">+200 Dinâmicas</span> <br/>
              Interativas de Pedagogia
            </h1>
            
            <h2 className="text-xl md:text-2xl font-bold text-ped-secondary mb-6 font-hand rotate-[-2deg] inline-block">
              + BÔNUS EXCLUSIVOS
            </h2>

            <p className="text-lg text-gray-600 mb-8 leading-relaxed">
              Acesse o material de pedagogia mais completo que desenvolve habilidades práticas para a região do cotidiano — alinhadas à BNCC, para professores, pais e educadores.
            </p>

            <Button 
              onClick={scrollToPricing}
              size="lg" 
              className="bg-ped-primary hover:bg-ped-primary/90 text-white font-bold text-lg px-8 py-6 rounded-full shadow-xl shadow-ped-primary/30 transform transition hover:-translate-y-1 w-full md:w-auto"
            >
              QUERO APROVEITAR
            </Button>

            <div className="mt-6 flex items-center justify-center md:justify-start gap-4 text-sm text-gray-500">
              <div className="flex -space-x-2">
                {[1,2,3,4].map(i => (
                  <div key={i} className="w-8 h-8 rounded-full bg-gray-200 border-2 border-white flex items-center justify-center text-xs font-bold overflow-hidden">
                    <img src={`https://i.pravatar.cc/100?img=${10+i}`} alt="User" />
                  </div>
                ))}
              </div>
              <div className="flex flex-col">
                <div className="flex text-yellow-400">
                  {[1,2,3,4,5].map(i => <Star key={i} className="w-3 h-3 fill-current" />)}
                </div>
                <span className="text-xs font-medium">+1.200 professores aprovaram</span>
              </div>
            </div>
          </motion.div>

          <motion.div 
            initial={{ x: 50, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative hidden md:block"
          >
            {/* VSL Video Mockup - Desktop */}
            <div className="relative mx-auto w-full max-w-[500px] aspect-video bg-gray-900 rounded-2xl shadow-2xl overflow-hidden border-4 border-white/50 group cursor-pointer">
              <div className="absolute inset-0 bg-gradient-to-br from-gray-800 to-black flex items-center justify-center">
                 <div className="absolute inset-0 opacity-30 bg-[url('https://images.unsplash.com/photo-1503676260728-1c00da094a0b?q=80&w=2022&auto=format&fit=crop')] bg-cover bg-center mix-blend-overlay"></div>
                 <div className="w-20 h-20 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center group-hover:scale-110 transition-transform duration-300 border-2 border-white/50">
                    <div className="w-0 h-0 border-t-[15px] border-t-transparent border-l-[25px] border-l-white border-b-[15px] border-b-transparent ml-2"></div>
                 </div>
              </div>
              <div className="absolute bottom-4 left-4 right-4">
                 <div className="h-1 bg-white/30 rounded-full overflow-hidden">
                    <div className="h-full w-1/3 bg-ped-accent"></div>
                 </div>
              </div>
            </div>
            
            {/* Floating elements */}
            <motion.div 
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -top-6 -left-10 bg-white p-4 rounded-2xl shadow-lg flex items-center gap-3"
            >
              <div className="bg-green-100 p-2 rounded-full"><Check className="w-5 h-5 text-green-600" /></div>
              <div>
                <p className="font-bold text-gray-900 text-sm">BNCC</p>
                <p className="text-xs text-gray-500">100% Alinhado</p>
              </div>
            </motion.div>
          </motion.div>
          
          {/* Mobile VSL Video Mockup */}
          <div className="md:hidden flex justify-center mt-8 w-full">
             <div className="relative w-full aspect-video bg-gray-900 rounded-xl shadow-xl overflow-hidden border-2 border-white/50 group">
               <div className="absolute inset-0 bg-gradient-to-br from-gray-800 to-black flex items-center justify-center">
                 <div className="absolute inset-0 opacity-30 bg-[url('https://images.unsplash.com/photo-1503676260728-1c00da094a0b?q=80&w=2022&auto=format&fit=crop')] bg-cover bg-center mix-blend-overlay"></div>
                 <div className="w-16 h-16 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center border-2 border-white/50">
                    <div className="w-0 h-0 border-t-[12px] border-t-transparent border-l-[20px] border-l-white border-b-[12px] border-b-transparent ml-1"></div>
                 </div>
               </div>
            </div>
          </div>
        </div>
      </header>

      {/* WHAT YOU RECEIVE */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-5xl font-bold text-gray-900 mb-2">
            O Que Você <span className="text-ped-primary">Vai Receber</span>?
          </h2>
          
          <div className="my-12">
            <span className="text-8xl md:text-9xl font-black text-ped-secondary block mb-4">+400</span>
            <p className="text-xl text-gray-600 font-medium">Atividades, Dinâmicas e Materiais Completos em PDF</p>
          </div>

          <div className="bg-ped-light/30 rounded-3xl p-8 border border-ped-light shadow-sm">
            <div className="grid md:grid-cols-2 gap-6 text-left">
              {[
                "+200 Dinâmicas práticas de pedagogia",
                "+100 Atividades educativas para imprimir",
                "+100 Atividades de traçado e coordenação",
                "Flashcards pedagógicos completos",
                "Alinhado à BNCC",
                "Acesso digital para celular, tablet ou PC"
              ].map((item, i) => (
                <motion.div 
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="flex items-center gap-3"
                >
                  <div className="bg-ped-primary/10 p-1 rounded-full shrink-0">
                    <Check className="w-5 h-5 text-ped-primary" />
                  </div>
                  <span className="text-gray-700 font-medium">{item}</span>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* WHY CHOOSE */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900">Por que escolher as Dinâmicas de Pedagogia?</h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { title: "Fácil adaptação", desc: "Use na escola ou em casa", icon: Shapes, color: "bg-blue-500" },
              { title: "Compatível BNCC", desc: "Material alinhado com a Base Nacional Comum Curricular", icon: Award, color: "bg-green-500" },
              { title: "Atualizações Mensais", desc: "Novas atividades todos os meses, sem custo adicional", icon: Layout, color: "bg-yellow-500" },
              { title: "Atividades certeiras", desc: "Criadas para facilitar a vida de quem ensina", icon: Heart, color: "bg-red-500" }
            ].map((feature, i) => (
              <motion.div 
                key={i}
                whileHover={{ y: -5 }}
                className="bg-white p-6 rounded-2xl shadow-md border border-gray-100 hover:shadow-xl transition-all flex items-start gap-4"
              >
                <div className={`w-14 h-14 shrink-0 ${feature.color} rounded-2xl flex items-center justify-center shadow-lg`}>
                  <feature.icon className="w-8 h-8 text-white" />
                </div>
                <div className="text-left">
                  <h3 className="font-bold text-lg text-gray-900 mb-2 leading-tight">{feature.title}</h3>
                  <p className="text-sm text-gray-500 leading-snug">{feature.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* BONUSES */}
      <section className="py-20 bg-gradient-to-b from-white to-ped-light/50 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <Badge className="bg-ped-secondary hover:bg-ped-secondary mb-4 px-4 py-1 text-sm">LIBERADO HOJE</Badge>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 leading-tight">
              Receba 5 Bônus Incríveis <span className="text-ped-secondary font-black">GRÁTIS!</span>
            </h2>
          </div>

            {/* Mobile: Stacked Vertical */}
            <div className="flex flex-col gap-8 md:hidden">
              {[
                { title: "Caligrafia", price: "R$ 47", img: bonusCalligraphy, items: "+120 Atividades" },
                { title: "Labirintos", price: "R$ 37", img: bonusMaze, items: "+30 Atividades" },
                { title: "Leitura Inicial", price: "R$ 47", img: bonusReading, items: "+50 Atividades" },
                { title: "Desenhos", price: "R$ 37", img: bonusDrawings, items: "+60 Desenhos" },
                { title: "Certificados", price: "R$ 27", img: bonusCertificate, items: "10 Modelos" },
              ].map((bonus, i) => (
                <Card key={i} className="border-0 shadow-xl overflow-hidden rounded-3xl">
                  <div className="flex flex-col">
                    <div className="w-full h-48 bg-gray-100 relative">
                      <img src={bonus.img} alt={bonus.title} className="w-full h-full object-cover" />
                      <div className="absolute top-3 right-3 bg-green-500 text-white text-xs font-bold px-3 py-1.5 rounded-full shadow-md">
                        GRÁTIS
                      </div>
                    </div>
                    <CardContent className="p-6 bg-white">
                      <p className="text-sm font-bold text-ped-primary mb-2 uppercase tracking-wide">{bonus.items}</p>
                      <h3 className="font-black text-gray-900 text-2xl mb-3 leading-tight">{bonus.title}</h3>
                      <div className="flex items-center gap-3">
                         <span className="text-lg text-gray-400 line-through font-medium">De: {bonus.price}</span>
                         <span className="text-lg font-bold text-green-600">Por: R$ 0,00</span>
                      </div>
                    </CardContent>
                  </div>
                </Card>
              ))}
            </div>

          {/* Desktop: Carousel */}
          <div className="hidden md:block">
            <Carousel 
              opts={{ align: "start", loop: true }}
              className="w-full max-w-6xl mx-auto"
            >
              <CarouselContent className="-ml-4">
                {[
                  { title: "Caligrafia", price: "R$ 47", img: bonusCalligraphy, items: "+120 Atividades" },
                  { title: "Labirintos", price: "R$ 37", img: bonusMaze, items: "+30 Atividades" },
                  { title: "Leitura Inicial", price: "R$ 47", img: bonusReading, items: "+50 Atividades" },
                  { title: "Desenhos", price: "R$ 37", img: bonusDrawings, items: "+60 Desenhos" },
                  { title: "Certificados", price: "R$ 27", img: bonusCertificate, items: "10 Modelos" },
                ].map((bonus, i) => (
                  <CarouselItem key={i} className="pl-4 md:basis-1/3 lg:basis-1/4">
                    <Card className="border-0 shadow-md overflow-hidden h-full transform hover:-translate-y-1 transition-transform duration-300">
                      <div className="aspect-square bg-gray-100 relative overflow-hidden group">
                        <img src={bonus.img} alt={bonus.title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
                        <div className="absolute top-2 right-2 bg-black/50 text-white text-xs px-2 py-1 rounded backdrop-blur-sm">
                          GRÁTIS
                        </div>
                      </div>
                      <CardContent className="p-4">
                        <p className="text-xs font-bold text-ped-primary mb-1">{bonus.items}</p>
                        <h3 className="font-bold text-gray-900 mb-2 leading-tight text-lg">{bonus.title}</h3>
                        <p className="text-sm text-gray-400 line-through font-medium">Valor: {bonus.price}</p>
                      </CardContent>
                    </Card>
                  </CarouselItem>
                ))}
              </CarouselContent>
              <CarouselPrevious />
              <CarouselNext />
            </Carousel>
          </div>

          <div className="text-center mt-12">
            <p className="text-xl md:text-2xl font-bold text-gray-600 mb-6">
              Total dos bônus: <span className="text-gray-900 font-black line-through">R$195</span> <span className="text-ped-success bg-green-100 px-2 py-1 rounded">HOJE GRÁTIS!</span>
            </p>
            <Button 
              onClick={scrollToPricing}
              className="bg-gradient-to-r from-purple-600 via-pink-600 to-red-600 hover:from-purple-700 hover:to-red-700 text-white font-black text-lg md:text-2xl rounded-full px-10 py-10 shadow-2xl shadow-pink-500/40 transform hover:scale-105 transition-all w-full md:w-auto animate-pulse border-4 border-white/20"
            >
              QUERO TODOS OS BÔNUS AGORA
            </Button>
          </div>
        </div>
      </section>

      {/* COUNTDOWN SECTION */}
      <section className="py-12 bg-white text-center">
        <div className="max-w-4xl mx-auto px-4">
          <div className="bg-red-500 text-white rounded-[2rem] p-8 md:p-12 shadow-2xl transform rotate-1 hover:rotate-0 transition-transform duration-300">
            <h3 className="text-xl md:text-2xl font-bold mb-6 flex flex-col md:flex-row items-center justify-center gap-2">
              <div className="flex items-center gap-2">
                <Clock className="w-8 h-8 animate-pulse" />
                OFERTA LIMITADA
              </div>
              <span className="hidden md:inline">—</span>
              <span>TERMINA EM:</span>
            </h3>
            <CountdownTimer targetDate={targetDate} />
          </div>
        </div>
      </section>

      {/* PRICING */}
      <section id="pricing" className="py-20 bg-gray-50">
        <div className="max-w-5xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">Escolha Seu Pacote</h2>
            <p className="text-gray-600 text-lg">Acesso imediato e garantia de 7 dias</p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 items-start">
            {/* Basic Plan */}
            <motion.div 
              whileHover={{ y: -5 }}
              className="bg-white rounded-3xl p-8 md:p-10 border-2 border-gray-100 shadow-lg text-center mt-0 md:mt-8"
            >
              <h3 className="text-2xl font-bold text-gray-900 mb-2">Pacote Básico</h3>
              <div className="flex items-end justify-center gap-2 mb-4">
                <span className="text-gray-400 line-through text-xl">R$ 47</span>
                <span className="text-5xl font-black text-green-500">R$ 10</span>
              </div>
              <p className="text-sm text-gray-500 uppercase font-bold tracking-wider mb-8">Pagamento Único</p>

              <ul className="space-y-5 mb-10 text-left inline-block mx-auto">
                <li className="flex items-start gap-3 text-base md:text-lg text-gray-700">
                  <Check className="w-6 h-6 text-green-500 shrink-0" />
                  <span>+200 Dinâmicas Interativas de Pedagogia</span>
                </li>
                <li className="flex items-start gap-3 text-base md:text-lg text-gray-700">
                  <Check className="w-6 h-6 text-green-500 shrink-0" />
                  <span>Acesso imediato</span>
                </li>
                <li className="flex items-start gap-3 text-base md:text-lg text-gray-700">
                  <Check className="w-6 h-6 text-green-500 shrink-0" />
                  <span>Compatível BNCC</span>
                </li>
                <li className="flex items-start gap-3 text-base md:text-lg text-gray-700">
                  <Check className="w-6 h-6 text-green-500 shrink-0" />
                  <span>Garantia de 7 dias</span>
                </li>
              </ul>

              <Button className="w-full bg-green-500 hover:bg-green-600 text-white font-bold text-lg rounded-xl py-7 shadow-lg shadow-green-200">
                QUERO O BÁSICO
              </Button>
            </motion.div>

            {/* Premium Plan */}
            <motion.div 
              initial={{ scale: 0.95 }}
              whileInView={{ scale: 1 }}
              viewport={{ once: true }}
              className="bg-white rounded-3xl p-1 border-4 border-ped-primary shadow-2xl relative z-10"
            >
              <div className="absolute -top-5 left-0 right-0 flex flex-col items-center z-20 pointer-events-none">
                <div className="bg-gradient-to-r from-ped-primary to-ped-secondary text-white px-8 py-2 rounded-full text-base font-black shadow-lg flex items-center gap-2 w-max mb-1 animate-bounce">
                  <Zap className="w-4 h-4 fill-white" /> MAIS VENDIDO
                </div>
                <div className="bg-white text-ped-primary border-2 border-ped-primary px-4 py-1 rounded-full text-xs font-bold shadow-sm uppercase tracking-wide">
                  +2725 pessoas escolheram
                </div>
              </div>

              <div className="bg-gradient-to-b from-ped-light/50 to-white rounded-[20px] p-8 pt-12 md:p-10 md:pt-14">
                <h3 className="text-3xl font-bold text-ped-primary mb-2 leading-tight">Pacote Premium Completo</h3>
                <div className="flex items-end gap-3 mb-4">
                  <span className="text-gray-400 line-through text-2xl">R$ 293</span>
                  <span className="text-6xl font-black text-ped-primary">R$ 27</span>
                </div>
                <p className="text-sm text-gray-500 uppercase font-bold tracking-wider mb-8">Pagamento Único</p>

                <ul className="space-y-4 mb-8">
                  {[
                    "+200 Dinâmicas Interativas de Pedagogia",
                    "+100 Atividades de caligrafia para imprimir",
                    "+100 Atividades de raciocínio e labirinto",
                    "Flashcards dos tópicos",
                    "Acesso imediato",
                    "Compatível com BNCC",
                    "Garantia de 7 dias incondicional",
                    "Atualizações mensais"
                  ].map((item, i) => (
                    <li key={i} className="flex items-start gap-3 text-base md:text-lg font-medium text-gray-800">
                      <div className="bg-ped-primary rounded-full p-0.5 mt-1 shrink-0">
                        <Check className="w-4 h-4 text-white" />
                      </div>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="bg-yellow-50 rounded-2xl p-6 mb-8 border-2 border-yellow-200">
                  <p className="text-sm font-black text-yellow-700 mb-4 uppercase flex items-center gap-2">
                    <Award className="w-5 h-5" />
                    Bônus Incluídos:
                  </p>
                  <ul className="space-y-3">
                    {[
                      "BÔNUS: +120 Atividades de Caligrafia e Coordenação Motora",
                      "BÔNUS: +30 Atividades Lúdicas de Labirinto",
                      "BÔNUS: +50 Atividades de Leitura Inicial – Palavrinhas Simples (CVC adaptado para Pedagogia)",
                      "BÔNUS: +50 Desenhos Temáticos para Colorir",
                      "BÔNUS: 10 Certificados Pedagógicos para Alunos"
                    ].map((bonus, i) => (
                      <li key={i} className="text-sm font-medium text-gray-800 flex gap-2 items-start leading-snug">
                        <span className="text-yellow-500 font-bold text-lg mt-[-2px]">★</span>
                        <span>{bonus.replace("BÔNUS: ", "")}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <Button className="w-full bg-ped-primary hover:bg-ped-primary/90 text-white font-black text-xl rounded-xl py-8 shadow-xl shadow-ped-primary/20 animate-pulse transform hover:scale-[1.02] transition-transform">
                  QUERO O PREMIUM
                </Button>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-center text-gray-900 mb-16">O que nossos clientes dizem:</h2>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              { name: "Marina Souza", role: "Professora Ed. Infantil", img: testimonial1, text: "Estava meio perdida planejando as aulas e esse material salvou minha vida! As crianças adoram as dinâmicas." },
              { name: "Carla Menezes", role: "Mãe Educadora", img: testimonial2, text: "Faço homeschooling com meus filhos e esse material foi perfeito para trazer ludicidade. Super recomendo!" },
              { name: "João Henrique", role: "Pai de aluna de 7 anos", img: testimonial3, text: "Minha filha tinha muita dificuldade e agora pede para fazer as atividades. Valeu cada centavo." }
            ].map((t, i) => (
              <Card key={i} className="border-0 shadow-xl bg-gray-50 transform hover:-translate-y-2 transition-all duration-300">
                <CardContent className="pt-8 pb-10 px-8 text-center">
                  <div className="w-24 h-24 rounded-full overflow-hidden mx-auto mb-6 border-4 border-white shadow-lg">
                    <img src={t.img} alt={t.name} className="w-full h-full object-cover" />
                  </div>
                  <div className="flex justify-center gap-1 mb-6 text-yellow-400">
                    {[1,2,3,4,5].map(star => <Star key={star} className="w-6 h-6 fill-current" />)}
                  </div>
                  <p className="text-gray-700 italic mb-8 text-lg leading-relaxed font-medium">"{t.text}"</p>
                  <h4 className="font-bold text-xl text-gray-900">{t.name}</h4>
                  <p className="text-sm text-gray-500 font-bold uppercase tracking-wide">{t.role}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* TEACHER */}
      <section className="py-20 bg-ped-light/30">
        <div className="max-w-4xl mx-auto px-4">
          <div className="flex flex-col md:flex-row items-center gap-12">
            <div className="shrink-0 relative">
              <div className="w-48 h-48 md:w-64 md:h-64 rounded-full overflow-hidden border-[6px] border-white shadow-2xl">
                <img src={teacherPhoto} alt="Profª Helena Martins" className="w-full h-full object-cover" />
              </div>
              <div className="absolute bottom-4 right-4 bg-white p-2 rounded-full shadow-lg">
                 <Award className="w-8 h-8 text-ped-primary" />
              </div>
            </div>
            <div className="text-center md:text-left">
              <h2 className="text-3xl font-bold text-gray-900 mb-2">Material Desenvolvido pela</h2>
              <h3 className="text-2xl font-display font-black text-ped-primary mb-6">Profª. Helena Martins</h3>
              
              <p className="text-gray-600 mb-6 leading-relaxed">
                A Profª. Helena Martins é especialista em ensino e pedagogia infantil, com mais de 12 anos de experiência em escolas particulares e cursos de idiomas. Formada em Letras e Pós-graduada em Educação Lúdica, ela dedica sua carreira a tornar o aprendizado divertido e eficiente.
              </p>

              <div className="flex flex-wrap justify-center md:justify-start gap-3">
                <Badge variant="secondary" className="bg-blue-100 text-blue-700 hover:bg-blue-200">Pós-graduada em Pedagogia</Badge>
                <Badge variant="secondary" className="bg-purple-100 text-purple-700 hover:bg-purple-200">Especialista em BNCC</Badge>
                <Badge variant="secondary" className="bg-green-100 text-green-700 hover:bg-green-200">+12 Anos de Experiência</Badge>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 bg-white">
        <div className="max-w-3xl mx-auto px-4">
          <h2 className="text-4xl md:text-5xl font-black text-center text-gray-900 mb-16 tracking-tight">Perguntas Frequentes</h2>

          <Accordion type="single" collapsible className="w-full space-y-6">
            {[
              { q: "Como recebo o material?", a: "O acesso é enviado imediatamente para o seu e-mail após a confirmação do pagamento. Todo material é digital em PDF." },
              { q: "Para quais idades serve?", a: "O material é focado na educação infantil e alfabetização, ideal para crianças de 3 a 8 anos de idade." },
              { q: "O material é compatível com BNCC?", a: "Sim! Todo o conteúdo foi desenvolvido seguindo rigorosamente as diretrizes da Base Nacional Comum Curricular." },
              { q: "Tem garantia?", a: "Sim, oferecemos garantia incondicional de 7 dias. Se não gostar, devolvemos 100% do seu dinheiro." },
              { q: "Serve para pais iniciantes?", a: "Com certeza! As atividades são auto-explicativas e qualquer pai ou mãe consegue aplicar em casa." }
            ].map((item, i) => (
              <AccordionItem key={i} value={`item-${i}`} className="border-2 border-gray-100 rounded-2xl px-6 bg-gray-50 data-[state=open]:bg-white data-[state=open]:shadow-xl data-[state=open]:border-ped-primary/20 transition-all">
                <AccordionTrigger className="hover:no-underline text-left font-bold text-gray-900 py-6 text-lg md:text-xl">
                  {item.q}
                </AccordionTrigger>
                <AccordionContent className="text-gray-600 pb-6 text-base md:text-lg leading-relaxed">
                  {item.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>

          <div className="mt-16 text-center">
             <Button 
               onClick={scrollToPricing}
               size="lg" 
               className="bg-ped-secondary hover:bg-ped-secondary/90 text-white font-black text-xl md:text-2xl rounded-full px-12 py-8 shadow-2xl shadow-ped-secondary/40 transform hover:scale-105 transition-all"
             >
               NÃO TENHO DÚVIDAS, QUERO COMPRAR
             </Button>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-gray-900 text-white py-12 border-t border-gray-800">
        <div className="max-w-6xl mx-auto px-4 text-center md:text-left flex flex-col md:flex-row justify-between items-center gap-6">
          <div>
            <h4 className="font-bold text-lg mb-2">Pacote Pedagógico</h4>
            <p className="text-gray-400 text-sm">© 2025. Todos os direitos reservados.</p>
          </div>
          <div className="flex gap-6 text-sm text-gray-400">
            <a href="#" className="hover:text-white transition-colors">Termos de Uso</a>
            <a href="#" className="hover:text-white transition-colors">Privacidade</a>
            <a href="#" className="hover:text-white transition-colors">Contato</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
