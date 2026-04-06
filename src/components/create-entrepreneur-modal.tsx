import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import { useToast } from "@/hooks/use-toast";
import { Store, CheckCircle2 } from "lucide-react";
import type { ENTREPRENEUR } from "@/data/entrepreneurs";

const formSchema = z.object({
  nome: z.string().min(2, "O nome deve ter pelo menos 2 caracteres."),
  categoria: z.string().min(2, "A categoria é obrigatória."),
  cidade: z.string().min(2, "A cidade é obrigatória."),
  descricao: z
    .string()
    .min(10, "A descrição deve ter pelo menos 10 caracteres.")
    .max(120, "Descrição muito longa (máx 120 char)."),
  whatsapp: z.string().optional(),
  instagram: z.string().optional(),
  tags: z.string().optional(),
  imagem: z
    .string()
    .url("Deve ser uma URL válida para a imagem.")
    .optional()
    .or(z.literal("")),
  destaque: z.boolean().default(false),
});

type FormValues = z.infer<typeof formSchema>;

interface CreateEntrepreneurModalProps {
  onAdd: (data: Omit<ENTREPRENEUR, "id" | "createdAt">) => void;
  trigger?: React.ReactNode;
}

export function CreateEntrepreneurModal({
  onAdd,
  trigger,
}: CreateEntrepreneurModalProps) {
  const [open, setOpen] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const { toast } = useToast();

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      nome: "",
      categoria: "",
      cidade: "",
      descricao: "",
      whatsapp: "",
      instagram: "",
      tags: "",
      imagem: "https://picsum.photos/seed/new/600/400",
      destaque: false,
    },
  });

  function onSubmit(values: FormValues) {
    const formattedData: Omit<ENTREPRENEUR, "id" | "createdAt"> = {
      name: values.nome,
      category: values.categoria,
      city: values.cidade,
      description: values.descricao,
      contact: {
        ...(values.whatsapp && { whatsapp: values.whatsapp }),
        ...(values.instagram && { instagram: values.instagram }),
      },
      tags: values.tags
        ? values.tags
            .split(",")
            .map((t) => t.trim())
            .filter(Boolean)
        : [],
      image:
        values.imagem || `https://picsum.photos/seed/${Math.random()}/600/400`,
      isFeatured: values.destaque,
      urlLogo: `https://api.dicebear.com/7.x/initials/svg?seed=${values.nome}&backgroundColor=ea580c`,
    };

    // Simulate API call
    setTimeout(() => {
      onAdd(formattedData);
      setIsSuccess(true);
      toast({
        title: "Sucesso!",
        description: "Seu negócio foi cadastrado no diretório.",
      });

      setTimeout(() => {
        setOpen(false);
        setTimeout(() => {
          setIsSuccess(false);
          form.reset();
        }, 300);
      }, 2000);
    }, 600);
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        {trigger || (
          <Button
            size="lg"
            className="rounded-xl shadow-lg shadow-primary/25 hover:shadow-xl hover:-translate-y-0.5 transition-all"
          >
            <Store className="w-5 h-5 mr-2" />
            Cadastrar Negócio
          </Button>
        )}
      </DialogTrigger>
      <DialogContent className="sm:max-w-[550px] p-0 overflow-hidden border-border bg-card">
        {isSuccess ? (
          <div className="flex flex-col items-center justify-center p-12 text-center h-[400px]">
            <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mb-6">
              <CheckCircle2 className="w-10 h-10 text-green-600" />
            </div>
            <h2 className="text-2xl font-display font-bold text-foreground mb-2">
              Tudo Certo!
            </h2>
            <p className="text-muted-foreground">
              O negócio foi adicionado com sucesso.
            </p>
          </div>
        ) : (
          <>
            <div className="bg-primary/5 px-6 py-6 border-b border-border">
              <DialogHeader>
                <DialogTitle className="text-2xl font-display flex items-center gap-2">
                  <Store className="w-6 h-6 text-primary" />
                  Divulgue seu Negócio
                </DialogTitle>
                <DialogDescription className="text-base mt-1">
                  Preencha os dados abaixo para aparecer no diretório. É rápido
                  e gratuito!
                </DialogDescription>
              </DialogHeader>
            </div>
            <div className="p-6 max-h-[70vh] overflow-y-auto">
              <Form {...form}>
                <form
                  onSubmit={form.handleSubmit(onSubmit)}
                  className="space-y-5"
                >
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    <FormField
                      control={form.control}
                      name="nome"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Nome do Negócio *</FormLabel>
                          <FormControl>
                            <Input
                              placeholder="Ex: Doce Sabor"
                              className="bg-background"
                              {...field}
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="categoria"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Categoria *</FormLabel>
                          <FormControl>
                            <Input
                              placeholder="Ex: Gastronomia"
                              className="bg-background"
                              {...field}
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>

                  <FormField
                    control={form.control}
                    name="cidade"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Cidade *</FormLabel>
                        <FormControl>
                          <Input
                            placeholder="Sua cidade de atuação"
                            className="bg-background"
                            {...field}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="descricao"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Descrição Curta *</FormLabel>
                        <FormControl>
                          <Textarea
                            placeholder="O que você faz de melhor? (Máx 120 caracteres)"
                            className="resize-none bg-background"
                            {...field}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    <FormField
                      control={form.control}
                      name="whatsapp"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>WhatsApp (apenas números)</FormLabel>
                          <FormControl>
                            <Input
                              placeholder="5511999999999"
                              className="bg-background"
                              {...field}
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="instagram"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Instagram (sem @)</FormLabel>
                          <FormControl>
                            <Input
                              placeholder="seunegocio"
                              className="bg-background"
                              {...field}
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>

                  <FormField
                    control={form.control}
                    name="tags"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Tags (separadas por vírgula)</FormLabel>
                        <FormControl>
                          <Input
                            placeholder="Ex: delivery, vegano, sem glúten"
                            className="bg-background"
                            {...field}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="destaque"
                    render={({ field }) => (
                      <FormItem className="flex flex-row items-center justify-between rounded-xl border border-border p-4 bg-muted/30">
                        <div className="space-y-0.5">
                          <FormLabel className="text-base font-semibold">
                            Exibir nos Destaques
                          </FormLabel>
                          <FormDescription>
                            Apareça na primeira seção do diretório (Apenas para
                            fins de demonstração).
                          </FormDescription>
                        </div>
                        <FormControl>
                          <Switch
                            checked={field.value}
                            onCheckedChange={field.onChange}
                          />
                        </FormControl>
                      </FormItem>
                    )}
                  />

                  <div className="pt-4 flex justify-end gap-3 border-t border-border mt-6">
                    <Button
                      type="button"
                      variant="outline"
                      onClick={() => setOpen(false)}
                    >
                      Cancelar
                    </Button>
                    <Button
                      type="submit"
                      disabled={form.formState.isSubmitting}
                    >
                      {form.formState.isSubmitting
                        ? "Salvando..."
                        : "Finalizar Cadastro"}
                    </Button>
                  </div>
                </form>
              </Form>
            </div>
          </>
        )}
      </DialogContent>
    </Dialog>
  );
}
