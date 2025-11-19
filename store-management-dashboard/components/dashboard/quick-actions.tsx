import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Building2, Wrench, Package, BarChart3 } from "lucide-react"
import Link from "next/link"

const actions = [
  {
    title: "Cadastrar Filial",
    description: "Adicionar nova filial ao sistema",
    icon: Building2,
    href: "/filiais/nova",
    variant: "default" as const,
  },
  {
    title: "Nova Ferramenta",
    description: "Cadastrar ferramenta no estoque",
    icon: Wrench,
    href: "/ferramentas/nova",
    variant: "outline" as const,
  },
  {
    title: "Novo Material",
    description: "Adicionar material de construção",
    icon: Package,
    href: "/materiais/novo",
    variant: "outline" as const,
  },
  {
    title: "Relatórios",
    description: "Gerar relatórios do sistema",
    icon: BarChart3,
    href: "/relatorios",
    variant: "outline" as const,
  },
]

export function QuickActions() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Ações Rápidas</CardTitle>
        <CardDescription>Acesso rápido às principais funcionalidades</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 gap-3">
          {actions.map((action) => (
            <Link key={action.title} href={action.href}>
              <Button variant={action.variant} className="w-full justify-start gap-3 h-auto p-4">
                <action.icon className="h-5 w-5" />
                <div className="text-left">
                  <div className="font-medium">{action.title}</div>
                  <div className="text-xs text-muted-foreground">{action.description}</div>
                </div>
              </Button>
            </Link>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
