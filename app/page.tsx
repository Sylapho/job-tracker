import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

const stackItems = [
  "Next.js App Router",
  "React",
  "TypeScript",
  "Tailwind CSS",
  "Shadcn-ui",
  "PostgreSQL",
  "Prisma",
  "Zod",
];

const nextSteps = [
  "Configurer Prisma avec PostgreSQL",
  "Créer le modèle Application",
  "Ajouter la liste des candidatures",
  "Ajouter les statuts et priorités",
  "Préparer le dashboard",
];

export default function HomePage() {
  return (
    <main className="min-h-screen bg-background px-6 py-10 text-foreground">
      <div className="mx-auto flex w-full max-w-5xl flex-col gap-8">
        <section className="flex flex-col gap-4">
          <Badge className="w-fit" variant="secondary">
            Setup initial
          </Badge>

          <div className="space-y-3">
            <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
              ApplyFlow
            </h1>

            <p className="max-w-2xl text-lg text-muted-foreground">
              Application web de suivi de candidatures pour organiser ma
              recherche d’emploi de développeur web / fullstack junior.
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <Button>Voir le dashboard</Button>
            <Button variant="outline">Ajouter une candidature</Button>
          </div>
        </section>

        <section className="grid gap-4 md:grid-cols-3">
          <Card>
            <CardHeader>
              <CardTitle>Objectif</CardTitle>
              <CardDescription>
                Centraliser le suivi de ma recherche d’emploi.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">
                Suivre les candidatures, les statuts, les relances, les notes et
                les priorités dans une interface simple et maintenable.
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Statut</CardTitle>
              <CardDescription>Projet en cours d’initialisation.</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">
                Cette page temporaire permet de valider Next.js, Tailwind CSS et
                Shadcn-ui avant de commencer les fonctionnalités métier.
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Portfolio</CardTitle>
              <CardDescription>
                Projet pensé pour être présenté à un recruteur.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">
                L’objectif est de construire une application réaliste, propre,
                utile et sans overengineering.
              </p>
            </CardContent>
          </Card>
        </section>

        <section className="grid gap-4 md:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle>Stack utilisée</CardTitle>
              <CardDescription>
                Base technique prévue pour le projet.
              </CardDescription>
            </CardHeader>
            <CardContent className="flex flex-wrap gap-2">
              {stackItems.map((item) => (
                <Badge key={item} variant="outline">
                  {item}
                </Badge>
              ))}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Prochaines étapes</CardTitle>
              <CardDescription>
                Ce qui viendra après le setup initial.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2 text-sm text-muted-foreground">
                {nextSteps.map((step) => (
                  <li key={step} className="flex gap-2">
                    <span className="text-foreground">•</span>
                    <span>{step}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        </section>
      </div>
    </main>
  );
}