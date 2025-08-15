"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Badge } from "@/components/ui/badge"

// Función para calcular el n-ésimo número de Fibonacci
function calculateFibonacci(n: number): number {
  if (n <= 0) return 0
  if (n === 1) return 1

  let a = 0,
    b = 1
  for (let i = 2; i <= n; i++) {
    const temp = a + b
    a = b
    b = temp
  }
  return b
}

export default function FibonacciCalculator() {
  const [input, setInput] = useState("")
  const [result, setResult] = useState<number | null>(null)
  const [error, setError] = useState("")
  const [isCalculating, setIsCalculating] = useState(false)

  const handleCalculate = async () => {
    setError("")
    setResult(null)

    // Validar entrada vacía
    if (!input.trim()) {
      setError("Por favor, ingresa un número.")
      return
    }

    // Validar que sea un número
    const num = Number.parseInt(input.trim())
    if (isNaN(num)) {
      setError("Por favor, ingresa un número válido.")
      return
    }

    // Validar que no sea negativo
    if (num < 0) {
      setError("Por favor, ingresa un número no negativo.")
      return
    }

    // Validar límite razonable para evitar cálculos muy largos
    if (num > 1000) {
      setError("Por favor, ingresa un número menor a 1000 para evitar cálculos muy largos.")
      return
    }

    setIsCalculating(true)

    // Simular un pequeño delay para mostrar el estado de carga
    await new Promise((resolve) => setTimeout(resolve, 100))

    try {
      const fibResult = calculateFibonacci(num)
      setResult(fibResult)
    } catch (err) {
      setError("Error al calcular el número de Fibonacci.")
    } finally {
      setIsCalculating(false)
    }
  }

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      handleCalculate()
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-gray-900 dark:to-gray-800 flex items-center justify-center p-4">
      <Card className="w-full max-w-md shadow-lg">
        <CardHeader className="text-center">
          <CardTitle className="text-2xl font-bold text-primary">Calculadora de Fibonacci</CardTitle>
          <CardDescription>
            Ingresa un número para calcular el n-ésimo término de la secuencia de Fibonacci
          </CardDescription>
        </CardHeader>

        <CardContent className="space-y-4">
          <div className="space-y-2">
            <label htmlFor="fibonacci-input" className="text-sm font-medium">
              Número (n):
            </label>
            <Input
              id="fibonacci-input"
              type="number"
              placeholder="Ej: 10"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyPress={handleKeyPress}
              className="text-center text-lg"
              min="0"
              max="1000"
            />
          </div>

          <Button onClick={handleCalculate} disabled={isCalculating} className="w-full text-lg py-6" size="lg">
            {isCalculating ? "Calculando..." : "Calcular Fibonacci"}
          </Button>

          {error && (
            <Alert variant="destructive">
              <AlertDescription>{error}</AlertDescription>
            </Alert>
          )}

          {result !== null && !error && (
            <Card className="bg-green-50 dark:bg-green-900/20 border-green-200 dark:border-green-800">
              <CardContent className="pt-6">
                <div className="text-center space-y-2">
                  <p className="text-sm text-muted-foreground">El {input}º número de Fibonacci es:</p>
                  <Badge variant="secondary" className="text-2xl py-2 px-4 font-mono">
                    {result.toLocaleString()}
                  </Badge>
                </div>
              </CardContent>
            </Card>
          )}

          <div className="text-xs text-muted-foreground text-center space-y-1">
            <p>💡 La secuencia de Fibonacci: 0, 1, 1, 2, 3, 5, 8, 13, 21...</p>
            <p>Cada número es la suma de los dos anteriores</p>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
