"use client"

import * as React from "react"
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
  type CarouselApi,
} from "@/components/ui/carousel"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "./ui/button"

export function CarouselWithApi() {
  const [api, setApi] = React.useState<CarouselApi>()
  const subscribe = React.useCallback(
    (notify: () => void) => {
      api?.on("reInit", notify).on("select", notify)
      return () => {
        api?.off("reInit", notify).off("select", notify)
      }
    },
    [api]
  )
  const current = React.useSyncExternalStore(subscribe, () => api ? api.selectedScrollSnap() + 1 : 0, () => 0)
  const count = React.useSyncExternalStore(subscribe, () => api?.scrollSnapList().length ?? 0, () => 0)

  return (
    <section className="space-y-4">
      <h2 className="text-xl font-semibold">With API (Slide Counter)</h2>
      <div className="mx-auto max-w-sm">
        <Carousel setApi={setApi}>
          <CarouselContent>
            {Array.from({ length: 5 }).map((_, i) => (
              <CarouselItem key={i}>
                <Card>
                  <CardContent className="flex aspect-square items-center justify-center p-6">
                    <span className="text-4xl font-semibold">{i + 1}</span>
                  </CardContent>
                </Card>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious />
          <CarouselNext />
        </Carousel>
        <p className="mt-2 text-center text-sm text-muted-foreground">
          Slide {current} of {count}
        </p>
      </div>
      <Button onClick={() => {
        api?.scrollTo(2);
      }}>
        Go to Slide 3
      </Button>
    </section>
  )
}
