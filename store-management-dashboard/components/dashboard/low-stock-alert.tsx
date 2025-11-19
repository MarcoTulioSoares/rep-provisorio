import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { AlertTriangle, Package } from "lucide-react"

const lowStockItems = [
  {
    id: 1,
    name: "Parafuso Phillips 3x25mm",
    filial: "Centro",
    quantidade: 2,
    minimo: 10,
    tipo: "ferramenta",
  },
  {
    id: 2,
    name: "Tinta Latex Branca 3.6L",
    filial: "Norte",
    quantidade: 1,
    minimo: 5,
    tipo: "material",
  },
  {
    id: 3,
    name: "Broca HSS 8mm",
    filial: "Sul",
    quantidade: 3,
    minimo: 15,
    tipo: "ferramenta",
  },
]

export function LowStockAlert() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <AlertTriangle className="h-5 w-5 text-destructive" />
          Estoque Baixo
        </CardTitle>
        <CardDescription>Itens que precisam de reposição</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          {lowStockItems.map((item) => (
            <div key={item.id} className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
              <div className="flex items-center gap-3">
                <Package className="h-4 w-4 text-muted-foreground" />
                <div>
                  <p className="text-sm font-medium text-foreground">{item.name}</p>
                  <p className="text-xs text-muted-foreground">{item.filial}</p>
                </div>
              </div>
              <div className="text-right">
                <Badge variant="destructive" className="text-xs">
                  {item.quantidade}/{item.minimo}
                </Badge>
              </div>
            </div>
          ))}
          <Button variant="outline" size="sm" className="w-full mt-3 bg-transparent">
            Ver todos os alertas
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}
