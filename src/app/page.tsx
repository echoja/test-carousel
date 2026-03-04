import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel"
import { Card, CardContent } from "@/components/ui/card"
import { CarouselWithApi } from "@/components/carousel-with-api"

export default function Home() {
  return (
    <div className="min-h-screen bg-background py-16 px-4">
      <div className="mx-auto max-w-4xl space-y-16">
        <h1 className="text-center text-3xl font-bold">
          shadcn Carousel Demo
        </h1>

        {/* Basic Carousel */}
        <section className="space-y-4">
          <h2 className="text-xl font-semibold">Basic Carousel</h2>
          <div className="mx-auto max-w-sm">
            <Carousel>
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
          </div>
        </section>

        {/* Multiple Items Per View */}
        <section className="space-y-4">
          <h2 className="text-xl font-semibold">Multiple Items (basis-1/3)</h2>
          <div className="mx-auto max-w-sm">
            <Carousel>
              <CarouselContent>
                {Array.from({ length: 9 }).map((_, i) => (
                  <CarouselItem key={i} className="basis-1/3">
                    <Card>
                      <CardContent className="flex aspect-square items-center justify-center p-2">
                        <span className="text-2xl font-semibold">{i + 1}</span>
                      </CardContent>
                    </Card>
                  </CarouselItem>
                ))}
              </CarouselContent>
              <CarouselPrevious />
              <CarouselNext />
            </Carousel>
          </div>
        </section>

        {/* Vertical Carousel */}
        <section className="space-y-4">
          <h2 className="text-xl font-semibold">Vertical Orientation</h2>
          <div className="mx-auto max-w-sm">
            <Carousel orientation="vertical" className="max-h-[300px]">
              <CarouselContent className="-mt-4 h-[250px]">
                {Array.from({ length: 5 }).map((_, i) => (
                  <CarouselItem key={i} className="basis-1/2">
                    <Card>
                      <CardContent className="flex items-center justify-center p-6">
                        <span className="text-3xl font-semibold">{i + 1}</span>
                      </CardContent>
                    </Card>
                  </CarouselItem>
                ))}
              </CarouselContent>
              <CarouselPrevious />
              <CarouselNext />
            </Carousel>
          </div>
        </section>

        {/* Carousel with API */}
        <CarouselWithApi />

        {/* Loop Carousel */}
        <section className="space-y-4">
          <h2 className="text-xl font-semibold">Loop (Infinite Scroll)</h2>
          <div className="mx-auto max-w-sm">
            <Carousel opts={{ loop: true }}>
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
          </div>
        </section>
      </div>
    </div>
  )
}
