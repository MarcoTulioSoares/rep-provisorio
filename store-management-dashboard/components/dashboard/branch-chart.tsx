"use client"

import { Bar, BarChart, ResponsiveContainer, XAxis, YAxis, CartesianGrid, Tooltip } from "recharts"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

const data = [
  { name: "Centro", ferramentas: 245, materiais: 412 },
  { name: "Norte", ferramentas: 189, materiais: 298 },
  { name: "Sul", ferramentas: 167, materiais: 356 },
  { name: "Leste", ferramentas: 203, materiais: 289 },
  { name: "Oeste", ferramentas: 178, materiais: 334 },
]

export function BranchChart() {
  return (
    <Card className="col-span-2">
      <CardHeader>
        <CardTitle>Itens por Filial</CardTitle>
        <CardDescription>Comparação de ferramentas e materiais por filial</CardDescription>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={data}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="name" />
            <YAxis />
            <Tooltip />
            <Bar dataKey="ferramentas" fill="hsl(var(--primary))" name="Ferramentas" />
            <Bar dataKey="materiais" fill="hsl(var(--accent))" name="Materiais" />
          </BarChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  )
}
