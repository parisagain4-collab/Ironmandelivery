const base = import.meta.env.BASE_URL

export function asset(path: string): string {
  return `${base}${path.replace(/^\//, '')}`
}

export const IMAGES = {
  hero: asset('images/hero.jpg'),
  dogs: asset('images/dogs.jpg'),
  cats: asset('images/cats.jpg'),
  smallPets: asset('images/small-pets.jpg'),
  kennels: asset('images/kennels.jpg'),
  packages: asset('images/packages.jpg'),
  freight: asset('images/freight.jpg'),
  about: asset('images/about.jpg'),
  journey: asset('images/journey.jpg'),
  van: asset('images/van.jpg'),
} as const
