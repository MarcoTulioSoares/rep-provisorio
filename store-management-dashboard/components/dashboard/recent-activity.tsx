import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Clock, Plus, Edit, Trash2 } from "lucide-react"

const activities = [
  {
    id: 1,
    action: "Criou",
    item: "Furadeira Bosch GSB 550",
    filial: "Filial Centro",
    time: "2 min atrás",
    type: "create",
  },
  {
    id: 2,
    action: "Editou",
    item: "Cimento Portland CP-II",
    filial: "Filial Norte",
    time: "15 min atrás",
    type: "edit",
  },
  {
    id: 3,
    action: "Removeu",
    item: "Martelo Stanley 16oz",
    filial: "Filial Sul",
    time: "1h atrás",
    type: "delete",
  },
  {
    id: 4,
    action: "Criou",
    item: "Tinta Acrílica Branca 18L",
    filial: "Filial Leste",
    time: "2h atrás",
    type: "create",
  },
]

const getActionIcon = (type: string) => {
  switch (type) {
    case "create":
      return <Plus className="h-3 w-3" />
    case "edit":
      return <Edit className="h-3 w-3" />
    case "delete":
      return <Trash2 className="h-3 w-3" />
    default:
      return <Clock className="h-3 w-3" />
  }
}

const getActionColor = (type: string) => {
  switch (type) {
    case "create":
      return "bg-green-100 text-green-800"
    case "edit":
      return "bg-blue-100 text-blue-800"
    case "delete":
      return "bg-red-100 text-red-800"
    default:
      return "bg-gray-100 text-gray-800"
  }
}

export function RecentActivity() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Atividade Recente</CardTitle>
        <CardDescription>Últimas alterações no sistema</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {activities.map((activity) => (
            <div key={activity.id} className="flex items-start gap-3">
              <Badge variant="secondary" className={`${getActionColor(activity.type)} flex items-center gap-1`}>
                {getActionIcon(activity.type)}
                {activity.action}
              </Badge>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-foreground truncate">{activity.item}</p>
                <p className="text-xs text-muted-foreground">{activity.filial}</p>
              </div>
              <p className="text-xs text-muted-foreground">{activity.time}</p>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
