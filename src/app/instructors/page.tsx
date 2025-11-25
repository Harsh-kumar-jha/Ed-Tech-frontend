"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardFooter } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Search, Star, Users, BookOpen, Award } from "lucide-react"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { motion } from "motion/react"

const instructors = [
  {
    id: 1,
    name: "Dr. Sarah Johnson",
    avatar: "/woman-professor.png",
    title: "Computer Science Professor",
    expertise: ["Web Development", "AI/ML", "Data Science"],
    rating: 4.9,
    students: 15234,
    courses: 12,
    bio: "20+ years of experience in software engineering and education.",
  },
  {
    id: 2,
    name: "Michael Chen",
    avatar: "/asian-man-teacher.jpg",
    title: "Full-Stack Developer",
    expertise: ["React", "Node.js", "TypeScript"],
    rating: 4.8,
    students: 12450,
    courses: 8,
    bio: "Former tech lead at major tech companies, passionate about teaching.",
  },
  {
    id: 3,
    name: "Emily Rodriguez",
    avatar: "/latina-professional-woman.png",
    title: "UX/UI Design Expert",
    expertise: ["UI Design", "UX Research", "Figma"],
    rating: 4.9,
    students: 9876,
    courses: 6,
    bio: "Award-winning designer with clients from Fortune 500 companies.",
  },
  {
    id: 4,
    name: "James Wilson",
    avatar: "/man-teacher.png",
    title: "Data Science Lead",
    expertise: ["Python", "Machine Learning", "Statistics"],
    rating: 4.7,
    students: 11234,
    courses: 10,
    bio: "PhD in Computer Science, specializing in AI and data analytics.",
  },
  {
    id: 5,
    name: "Aisha Patel",
    avatar: "/indian-woman-professional.png",
    title: "Mobile Development Expert",
    expertise: ["React Native", "Flutter", "iOS"],
    rating: 4.8,
    students: 8765,
    courses: 7,
    bio: "Published mobile apps with millions of downloads worldwide.",
  },
  {
    id: 6,
    name: "David Kim",
    avatar: "/asian-professional-man.png",
    title: "DevOps Architect",
    expertise: ["AWS", "Docker", "Kubernetes"],
    rating: 4.9,
    students: 10123,
    courses: 9,
    bio: "15 years building scalable cloud infrastructure for startups to enterprises.",
  },
]

export default function InstructorsPage() {
  return (
    <>
      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative px-4 py-16 overflow-hidden bg-linear-to-b from-primary/5 to-background">
          {/* Shimmer Background Effect */}
          <div className="absolute inset-0 overflow-hidden pointer-events-none">
            <motion.div
              className="absolute inset-0 bg-linear-to-r from-transparent via-white/10 to-transparent"
              animate={{
                x: ['-100%', '100%'],
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
                ease: "linear",
              }}
              style={{
                width: '200%',
              }}
            />
          </div>

          <div className="container relative z-10 max-w-6xl mx-auto text-center">
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="mb-4 text-4xl font-bold md:text-5xl text-balance"
            >
              Learn from Industry Experts
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="max-w-2xl mx-auto mb-8 text-lg text-muted-foreground text-pretty"
            >
              Our instructors are experienced professionals passionate about sharing their knowledge
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="flex max-w-2xl gap-2 mx-auto"
            >
              <div className="relative flex-1">
                <Search className="absolute w-4 h-4 -translate-y-1/2 left-3 top-1/2 text-muted-foreground" />
                <Input placeholder="Search instructors..." className="pl-10" />
              </div>
              <Button>Search</Button>
            </motion.div>
          </div>
        </section>

        {/* Stats Section */}
        <section className="px-4 py-8 border-y bg-secondary/30">
          <div className="container max-w-6xl mx-auto">
            <div className="grid grid-cols-2 gap-8 text-center md:grid-cols-4">
              {[
                { value: "500+", label: "Expert Instructors" },
                { value: "1M+", label: "Students Taught" },
                { value: "4.8", label: "Average Rating" },
                { value: "50+", label: "Countries" },
              ].map((stat, idx) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: idx * 0.1 }}
                >
                  <div className="text-3xl font-bold text-primary">{stat.value}</div>
                  <div className="text-sm text-muted-foreground">{stat.label}</div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Instructors Grid */}
        <section className="px-4 py-16">
          <div className="container max-w-6xl mx-auto">
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {instructors.map((instructor, idx) => (
                <motion.div
                  key={instructor.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                  whileHover={{ y: -5 }}
                >
                  <Card className="relative overflow-hidden transition-shadow hover:shadow-lg group">
                    {/* Shimmer effect on hover */}
                    <div className="absolute inset-0 overflow-hidden pointer-events-none">
                      <motion.div
                        className="absolute inset-0 bg-linear-to-r from-transparent via-primary/5 to-transparent"
                        initial={{ x: '-100%' }}
                        whileHover={{ x: '100%' }}
                        transition={{
                          duration: 0.6,
                          ease: "easeInOut",
                        }}
                        style={{
                          width: '200%',
                        }}
                      />
                    </div>

                    <CardContent className="relative z-10 pt-6">
                      <div className="flex flex-col items-center text-center">
                        <motion.div
                          whileHover={{ scale: 1.1, rotate: 5 }}
                          transition={{ type: "spring", stiffness: 300 }}
                        >
                          <Avatar className="w-24 h-24 mb-4 ring-2 ring-primary/10">
                            <AvatarImage src={instructor.avatar || "/placeholder.svg"} alt={instructor.name} />
                            <AvatarFallback>
                              {instructor.name
                                .split(" ")
                                .map((n) => n[0])
                                .join("")}
                            </AvatarFallback>
                          </Avatar>
                        </motion.div>
                        <h3 className="mb-1 text-xl font-bold">{instructor.name}</h3>
                        <p className="mb-3 text-sm text-muted-foreground">{instructor.title}</p>

                        <div className="flex flex-wrap justify-center gap-1 mb-4">
                          {instructor.expertise.map((skill, skillIdx) => (
                            <motion.div
                              key={skill}
                              initial={{ opacity: 0, scale: 0.8 }}
                              whileInView={{ opacity: 1, scale: 1 }}
                              viewport={{ once: true }}
                              transition={{ duration: 0.3, delay: 0.3 + skillIdx * 0.05 }}
                            >
                              <Badge variant="secondary" className="text-xs">
                                {skill}
                              </Badge>
                            </motion.div>
                          ))}
                        </div>

                        <p className="mb-4 text-sm text-muted-foreground">{instructor.bio}</p>

                        <div className="grid w-full grid-cols-3 gap-4 pt-4 border-t">
                          <div className="flex flex-col items-center">
                            <div className="flex items-center gap-1 text-sm font-medium">
                              <Star className="w-4 h-4 fill-primary text-primary" />
                              {instructor.rating}
                            </div>
                            <div className="text-xs text-muted-foreground">Rating</div>
                          </div>
                          <div className="flex flex-col items-center">
                            <div className="flex items-center gap-1 text-sm font-medium">
                              <Users className="w-4 h-4" />
                              {(instructor.students / 1000).toFixed(1)}k
                            </div>
                            <div className="text-xs text-muted-foreground">Students</div>
                          </div>
                          <div className="flex flex-col items-center">
                            <div className="flex items-center gap-1 text-sm font-medium">
                              <BookOpen className="w-4 h-4" />
                              {instructor.courses}
                            </div>
                            <div className="text-xs text-muted-foreground">Courses</div>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                    <CardFooter className="relative z-10">
                      <Button variant="outline" className="w-full transition-colors bg-transparent group-hover:bg-primary group-hover:text-primary-foreground">
                        View Profile
                      </Button>
                    </CardFooter>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="relative px-4 py-16 overflow-hidden bg-primary/5">
          {/* Shimmer Background Effect */}
          <div className="absolute inset-0 overflow-hidden opacity-50 pointer-events-none">
            <motion.div
              className="absolute inset-0 bg-linear-to-r from-transparent via-primary/20 to-transparent"
              animate={{
                x: ['-100%', '100%'],
              }}
              transition={{
                duration: 4,
                repeat: Infinity,
                ease: "linear",
              }}
              style={{
                width: '200%',
              }}
            />
          </div>

          <div className="container relative z-10 max-w-4xl mx-auto text-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <Award className="w-12 h-12 mx-auto mb-4 text-primary" />
            </motion.div>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="mb-4 text-3xl font-bold"
            >
              Become an Instructor
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="max-w-2xl mx-auto mb-8 text-muted-foreground text-pretty"
            >
              Share your knowledge with millions of students around the world. Join our community of expert instructors.
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.3 }}
            >
              <Button size="lg" className="relative overflow-hidden group">
                <span className="relative z-10">Apply Now</span>
                <motion.div
                  className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"
                  initial={{ x: '-100%' }}
                  whileHover={{ x: '100%' }}
                  transition={{
                    duration: 0.6,
                    ease: "easeInOut",
                  }}
                  style={{
                    width: '200%',
                  }}
                />
              </Button>
            </motion.div>
          </div>
        </section>
      </main>
    </>
  )
}