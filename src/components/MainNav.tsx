import Link from "next/link"
import { Button } from "@/components/ui/button"
import { BookOpen, Search, Menu } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet"
import { ThemeToggle } from "./ThemeToggle"

export function MainNav() {
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-backdrop-filter:bg-background/60">
      <div className="absolute top-4 right-4">
        <ThemeToggle />
      </div>
      <div className="container flex items-center justify-between h-16 px-4 md:px-6">
        <div className="flex items-center gap-2">
          <Link href="/" className="flex items-center gap-2">
            <BookOpen className="w-6 h-6 text-primary" />
            <span className="text-xl font-bold text-primary">EduPlat</span>
          </Link>
          <nav className="items-center hidden gap-6 ml-6 text-sm font-medium md:flex text-muted-foreground">
            <Link href="/courses" className="transition-colors hover:text-primary">
              Courses
            </Link>
            <Link href="/instructors" className="transition-colors hover:text-primary">
              Mentors
            </Link>
            <Link href="/pricing" className="transition-colors hover:text-primary">
              Pricing
            </Link>
          </nav>
        </div>

        <div className="flex items-center gap-4">
          <div className="relative items-center hidden w-full max-w-sm md:flex">
            <Search className="absolute left-2.5 h-4 w-4 text-muted-foreground" />
            <Input
              type="search"
              placeholder="Search courses..."
              className="w-[200px] lg:w-[300px] pl-9 h-9 bg-secondary/50"
            />
          </div>
          <div className="items-center hidden gap-2 md:flex">
            <Link href="/sign-in">
              <Button variant="ghost" size="sm" className="cursor-pointer">
                Log in
              </Button>
            </Link>
            <Link href="/sign-up">
              <Button size="sm" className="cursor-pointer">Sign up</Button>
            </Link>
          </div>
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="md:hidden">
                <Menu className="w-5 h-5" />
                <span className="sr-only">Toggle menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="right">
              <div className="flex flex-col gap-4 mt-4">
                <Link href="/courses" className="text-lg font-medium">
                  Courses
                </Link>
                <Link href="/instructors" className="text-lg font-medium">
                  Mentors
                </Link>
                <Link href="/pricing" className="text-lg font-medium">
                  Pricing
                </Link>
                <div className="h-px my-2 bg-border" />
                <Link href="/login">
                  <Button variant="ghost" className="justify-start w-full">
                    Log in
                  </Button>
                </Link>
                <Link href="/signup">
                  <Button className="w-full">Sign up</Button>
                </Link>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  )
}
