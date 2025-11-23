import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ArrowRight, Star, Clock, Users, PlayCircle, Palette, Code, Briefcase, Megaphone, Camera, MusicIcon } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card"

const categoryIcons: Record<string, React.ReactNode> = {
  Development: <Code className="h-6 w-6" />,
  Design: <Palette className="h-6 w-6" />,
  Business: <Briefcase className="h-6 w-6" />,
  Marketing: <Megaphone className="h-6 w-6" />,
  Photography: <Camera className="h-6 w-6" />,
  Music: <MusicIcon className="h-6 w-6" />,
};

export default function LandingPage() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative py-20 md:py-32 overflow-hidden bg-secondary/30">
        <div className="container px-4 md:px-6 relative z-10">
          <div className="flex flex-col items-center text-center space-y-8 max-w-3xl mx-auto">
            <Badge className="px-3 py-1 text-sm bg-primary/10 text-primary hover:bg-primary/20 border-primary/20">
              🚀 New courses added weekly
            </Badge>
            <h1 className="text-4xl md:text-6xl font-bold tracking-tight text-foreground">
              Unlock Your Potential with <span className="text-primary">Expert-Led</span> Courses
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground max-w-2xl">
              Learn from industry leaders and advance your career with practical, hands-on skills in design, coding,
              business, and more.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 w-full justify-center">
              <Button size="lg" className="h-12 px-8 text-base">
                Get Started
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
              <Button size="lg" variant="outline" className="h-12 px-8 text-base bg-transparent">
                Browse Courses
              </Button>
            </div>
            <div className="pt-8 flex items-center justify-center gap-8 text-muted-foreground">
              <div className="flex items-center gap-2">
                <Users className="h-5 w-5 text-primary" />
                <span className="font-medium">10k+ Students</span>
              </div>
              <div className="flex items-center gap-2">
                <PlayCircle className="h-5 w-5 text-primary" />
                <span className="font-medium">500+ Courses</span>
              </div>
              <div className="flex items-center gap-2">
                <Star className="h-5 w-5 text-primary" />
                <span className="font-medium">4.8/5 Rating</span>
              </div>
            </div>
          </div>
        </div>
        {/* Abstract background pattern */}
        <div className="absolute top-0 left-0 w-full h-full overflow-hidden -z-10 opacity-10 pointer-events-none">
          <div className="absolute -top-[20%] -left-[10%] w-[50%] h-[50%] rounded-full bg-primary blur-[120px]" />
          <div className="absolute top-[40%] -right-[10%] w-[40%] h-[60%] rounded-full bg-accent blur-[100px]" />
        </div>
      </section>

      {/* Categories Section */}
      <section className="py-16 md:py-24">
        <div className="container px-4 md:px-6">
          <div className="flex flex-col md:flex-row items-start md:items-end justify-between mb-12 gap-4">
            <div>
              <h2 className="text-3xl font-bold tracking-tight mb-2">Explore Top Categories</h2>
              <p className="text-muted-foreground">Find the perfect course to upgrade your skills.</p>
            </div>
            <Button variant="ghost" className="group">
              View All Categories
              <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Button>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {["Development", "Design", "Business", "Marketing", "Photography", "Music"].map((category) => (
              <Link
                key={category}
                href={`/courses?category=${ category.toLowerCase() }`}
                className="flex flex-col items-center justify-center p-6 bg-card hover:bg-secondary/50 border rounded-lg transition-colors text-center group"
              >
                <div className="w-12 h-12 rounded-full bg-primary/10 text-primary flex items-center justify-center mb-3 group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                  {categoryIcons[category]}
                </div>
                <span className="font-medium">{category}</span>
              </Link>
            ))}
          </div>

        </div>
      </section>

      {/* Featured Courses */}
      <section className="py-16 md:py-24 bg-secondary/30">
        <div className="container px-4 md:px-6 justify-center">
          <div className="flex flex-col md:flex-row items-start md:items-end justify-between mb-12 gap-4">
            <div>
              <h2 className="text-3xl font-bold tracking-tight mb-2">Featured Courses</h2>
              <p className="text-muted-foreground">Hand-picked courses to help you get started.</p>
            </div>
            <Button variant="ghost" className="group">
              View All Courses
              <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Button>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3].map((i) => (
              <Card key={i} className="overflow-hidden flex flex-col hover:shadow-lg transition-shadow">
                <div className="aspect-video relative bg-muted">
                  <div className="absolute inset-0 flex items-center justify-center text-muted-foreground">
                    <PlayCircle className="h-12 w-12 opacity-50" />
                  </div>
                  <Badge className="absolute top-2 right-2 bg-background/80 backdrop-blur text-foreground hover:bg-background/90">
                    Best Seller
                  </Badge>
                </div>
                <CardHeader className="p-4">
                  <div className="flex items-center justify-between text-xs text-muted-foreground mb-2">
                    <span className="bg-primary/10 text-primary px-2 py-0.5 rounded">Design</span>
                    <div className="flex items-center">
                      <Clock className="h-3 w-3 mr-1" />
                      12h 30m
                    </div>
                  </div>
                  <h3 className="font-bold text-lg line-clamp-2 hover:text-primary cursor-pointer">
                    Complete UI/UX Design Masterclass: From Zero to Hero
                  </h3>
                  <p className="text-sm text-muted-foreground line-clamp-2 mt-2">
                    Learn to design beautiful interfaces and user experiences with practical projects.
                  </p>
                </CardHeader>
                <CardContent className="p-4 pt-0 mt-auto">
                  <div className="flex items-center gap-2 mb-4">
                    <div className="h-8 w-8 rounded-full bg-muted" />
                    <div>
                      <p className="text-sm font-medium">Sarah Johnson</p>
                      <div className="flex items-center text-xs text-amber-500">
                        <Star className="h-3 w-3 fill-current" />
                        <Star className="h-3 w-3 fill-current" />
                        <Star className="h-3 w-3 fill-current" />
                        <Star className="h-3 w-3 fill-current" />
                        <Star className="h-3 w-3 fill-current" />
                        <span className="ml-1 text-muted-foreground">(4.9)</span>
                      </div>
                    </div>
                  </div>
                </CardContent>
                <CardFooter className="p-4 pt-0 flex items-center justify-between border-t bg-secondary/10 py-3">
                  <span className="font-bold text-lg">$49.99</span>
                  <Button size="sm">Enroll Now</Button>
                </CardFooter>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-16 md:py-24">
        <div className="container px-4 md:px-6">
          <h2 className="text-3xl font-bold tracking-tight text-center mb-12">What Our Students Say</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[1, 2, 3].map((i) => (
              <Card key={i} className="p-6 bg-card border-none shadow-sm">
                <div className="flex gap-1 text-amber-500 mb-4">
                  <Star className="h-4 w-4 fill-current" />
                  <Star className="h-4 w-4 fill-current" />
                  <Star className="h-4 w-4 fill-current" />
                  <Star className="h-4 w-4 fill-current" />
                  <Star className="h-4 w-4 fill-current" />
                </div>
                <p className="text-muted-foreground mb-6 italic">
                  "This platform completely changed my career path. The instructors are world-class and the projects
                  helped me build a solid portfolio."
                </p>
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 rounded-full bg-muted" />
                  <div>
                    <p className="font-semibold text-sm">Alex Chen</p>
                    <p className="text-xs text-muted-foreground">Frontend Developer</p>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="py-16 md:py-24 bg-primary">
        <div className="container px-4 md:px-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-8 bg-primary-foreground/5 p-8 md:p-12 rounded-2xl backdrop-blur-sm border border-white/10">
            <div className="text-primary-foreground max-w-xl">
              <h2 className="text-3xl font-bold mb-4">Ready to Start Learning?</h2>
              <p className="text-primary-foreground/80 text-lg">
                Join thousands of students and start your journey to mastering new skills today.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button size="lg" variant="secondary" className="h-12 px-8 text-base">
                Get Started for Free
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="h-12 px-8 text-base border-white/20 text-white hover:bg-white/10 hover:text-white bg-transparent"
              >
                Become an Instructor
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
