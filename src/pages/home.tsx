import { useDirectory } from "@/hooks/use-directory";
import { EntrepreneurCard } from "@/components/entrepreneurs-card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Search, MapPin, Sparkles, Clock, LayoutGrid, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import useEmblaCarousel from "embla-carousel-react";

export default function Home() {
  const {
    items,
    filtered,
    destaques,
    recentes,
    search,
    setSearch,
    category,
    setCategory,
    city,
    setCity,
    categories,
    cities,
    isFiltering,
  } = useDirectory();

  const [emblaRef] = useEmblaCarousel({
    dragFree: true,
    containScroll: "trimSnaps",
  });

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Header / Hero Section */}
      <header className="relative pt-6 pb-24 md:pb-32 px-4 overflow-hidden">
        {/* Background Image generated from requirements */}
        <div className="absolute inset-0 z-0">
          <img
            src={`${import.meta.env.BASE_URL}images/hero-bg.png`}
            alt="Hero Background"
            className="w-full h-full object-cover opacity-90"
            onError={(e) => {
              // Fallback if AI generation failed or wasn't ready
              (e.target as HTMLImageElement).src =
                "https://primeimg2.nyc3.cdn.digitaloceanspaces.com/arquivos/1/12335120220418879174643197.jpg";
            }}
          />
          <div className="absolute inset-0 bg-background/80 backdrop-blur-[2px] z-10" />
          <div className="absolute inset-0 bg-gradient-to-b from-transparent to-background z-20" />
        </div>

        <div className="max-w-7xl mx-auto relative z-30">
          <div className="flex justify-between items-center mb-12 md:mb-20">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-accent flex items-center justify-center text-white font-display font-bold text-xl shadow-lg">
                P
              </div>
              <span className="font-display font-bold text-xl hidden sm:inline-block">
                Seu Pedacinho
              </span>
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center max-w-3xl mx-auto"
          >
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-display font-extrabold text-foreground mb-6 leading-[1.1]">
              Descubra os melhores{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">
                negócios locais
              </span>
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground mb-10 max-w-2xl mx-auto">
              Apoie quem faz a diferença na sua região. Encontre serviços,
              produtos e profissionais incríveis perto de você.
            </p>

            {/* Main Search Bar */}
            <div className="relative max-w-2xl mx-auto group">
              <div className="absolute inset-0 bg-primary/20 blur-xl rounded-full opacity-0 group-focus-within:opacity-100 transition-opacity duration-500" />
              <div className="relative flex items-center bg-card rounded-full p-2 pl-6 shadow-xl border border-border/50 focus-within:border-primary/50 focus-within:ring-4 focus-within:ring-primary/10 transition-all">
                <Search className="w-6 h-6 text-muted-foreground mr-3" />
                <Input
                  type="text"
                  placeholder="Busque por nome, categoria, serviço..."
                  className="flex-1 border-none shadow-none text-lg h-12 bg-transparent focus-visible:ring-0 px-0 placeholder:text-muted-foreground/60"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                />
                {search && (
                  <Button
                    variant="ghost"
                    size="icon"
                    className="rounded-full hover:bg-muted mr-1"
                    onClick={() => setSearch("")}
                  >
                    <X className="w-5 h-5" />
                  </Button>
                )}
                <Button className="rounded-full h-12 px-8 font-semibold text-base shadow-md">
                  Buscar
                </Button>
              </div>
            </div>
          </motion.div>
        </div>
      </header>

      <main className="flex-1 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 -mt-8 relative z-40 pb-20">
        {/* Filters Bar */}
        <div className="bg-card rounded-2xl p-4 md:p-2 shadow-lg border border-border flex flex-col md:flex-row gap-4 items-center mb-12">
          <div className="flex-1 w-full overflow-hidden">
            <div className="flex gap-2 overflow-x-auto hide-scrollbar pb-2 md:pb-0 px-2">
              <Badge
                variant={category === null ? "default" : "outline"}
                className={`cursor-pointer px-4 py-2 text-sm whitespace-nowrap rounded-xl transition-all ${category === null ? "shadow-md" : "hover:bg-muted"}`}
                onClick={() => setCategory(null)}
              >
                Todas
              </Badge>
              {categories.map((c) => (
                <Badge
                  key={c}
                  variant={category === c ? "default" : "outline"}
                  className={`cursor-pointer px-4 py-2 text-sm whitespace-nowrap rounded-xl transition-all ${category === c ? "shadow-md" : "hover:bg-muted"}`}
                  onClick={() => setCategory(c === category ? null : c)}
                >
                  {c}
                </Badge>
              ))}
            </div>
          </div>

          <div className="w-full md:w-auto flex items-center gap-3 px-2 md:border-l border-border md:pl-4">
            <MapPin className="w-5 h-5 text-muted-foreground hidden md:block" />
            <Select value={city} onValueChange={setCity}>
              <SelectTrigger className="w-full md:w-[200px] h-11 bg-muted/50 rounded-xl border-none focus:ring-primary/20 font-medium">
                <SelectValue placeholder="Todas as cidades" />
              </SelectTrigger>
              <SelectContent className="rounded-xl border-border">
                <SelectItem value="all">Todas as Cidades</SelectItem>
                {cities.map((c) => (
                  <SelectItem key={c} value={c}>
                    {c}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>

        {/* Content Area */}
        <AnimatePresence mode="wait">
          {filtered.length === 0 ? (
            <motion.div
              key="empty"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              className="py-20 text-center flex flex-col items-center justify-center"
            >
              <div className="w-24 h-24 bg-muted rounded-full flex items-center justify-center mb-6">
                <Search className="w-10 h-10 text-muted-foreground" />
              </div>
              <h2 className="text-2xl font-display font-bold text-foreground mb-2">
                Nenhum resultado encontrado
              </h2>
              <p className="text-muted-foreground max-w-md">
                Não encontramos nenhum negócio com os filtros atuais. Tente
                ajustar a busca ou os filtros selecionados.
              </p>
            </motion.div>
          ) : (
            <motion.div
              key="content"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="space-y-16"
            >
              {/* If filtering, show simple grid */}
              {isFiltering ? (
                <section>
                  <div className="flex items-center justify-between mb-8">
                    <h2 className="text-3xl font-display font-bold flex items-center gap-3">
                      <Search className="text-primary w-8 h-8" />
                      Resultados da Busca
                    </h2>
                    <Badge
                      variant="secondary"
                      className="text-sm px-3 py-1 bg-primary/10 text-primary hover:bg-primary/20"
                    >
                      {filtered.length}{" "}
                      {filtered.length === 1 ? "negócio" : "negócios"}
                    </Badge>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
                    {filtered.map((item, idx) => (
                      <EntrepreneurCard key={item.id} data={item} index={idx} />
                    ))}
                  </div>
                </section>
              ) : (
                /* Default View (No filters) */
                <>
                  {/* Destaques Section */}
                  {destaques.length > 0 && (
                    <section>
                      <h2 className="text-3xl font-display font-bold mb-8 flex items-center gap-3">
                        <Sparkles className="text-accent w-8 h-8 fill-accent/20" />
                        Destaques da Região
                      </h2>

                      <div
                        className="overflow-hidden -mx-4 px-4 sm:mx-0 sm:px-0"
                        ref={emblaRef}
                      >
                        <div className="flex gap-6 lg:gap-8 pb-8 pt-2 cursor-grab active:cursor-grabbing">
                          {destaques.map((item, idx) => (
                            <div
                              className="flex-[0_0_85%] sm:flex-[0_0_45%] lg:flex-[0_0_31%] min-w-0"
                              key={item.id}
                            >
                              <EntrepreneurCard data={item} index={idx} />
                            </div>
                          ))}
                        </div>
                      </div>
                    </section>
                  )}

                  {/* Recentes Section */}
                  <section>
                    <h2 className="text-3xl font-display font-bold mb-8 flex items-center gap-3">
                      <Clock className="text-secondary w-8 h-8" />
                      Novidades
                    </h2>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                      {recentes.map((item, idx) => (
                        <EntrepreneurCard
                          key={`recent-${item.id}`}
                          data={item}
                          index={idx}
                        />
                      ))}
                    </div>
                  </section>

                  {/* Todos Section */}
                  <section>
                    <div className="flex items-center justify-between mb-8 border-t border-border pt-16">
                      <h2 className="text-3xl font-display font-bold flex items-center gap-3">
                        <LayoutGrid className="text-primary w-8 h-8" />
                        Todos os Negócios
                      </h2>
                      <span className="text-muted-foreground font-medium">
                        {items.length} cadastrados
                      </span>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
                      {items.map((item, idx) => (
                        <EntrepreneurCard
                          key={`all-${item.id}`}
                          data={item}
                          index={idx % 10}
                        />
                      ))}
                    </div>
                  </section>
                </>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Footer */}
      <footer className="bg-card border-t border-border py-12 mt-auto">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center text-white font-display font-bold text-sm">
              P
            </div>
            <span className="font-display font-bold text-lg">
              Seu Pedacinho
            </span>
          </div>
          <p className="text-muted-foreground text-sm text-center">
            Apoiando o empreendedorismo local. Criado por Jayneanderson.
          </p>
        </div>
      </footer>
    </div>
  );
}
