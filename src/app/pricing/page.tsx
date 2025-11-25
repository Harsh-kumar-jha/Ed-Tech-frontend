"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Check } from "lucide-react"
import { motion } from "motion/react"

export default function PricingPage() {
  return (
    <>
      <main className="flex-1">
        {/* Hero Section */}
        <section className="px-4 py-16 bg-linear-to-b from-primary/5 to-background">
          <div className="container max-w-6xl mx-auto text-center">
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="mb-4 text-4xl font-bold md:text-5xl text-balance"
            >
              Choose Your Learning Path
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="max-w-2xl mx-auto text-lg text-muted-foreground text-pretty"
            >
              Start learning for free or unlock unlimited access with our premium plans.
            </motion.p>
          </div>
        </section>

        {/* Pricing Cards */}
        <section className="px-4 py-16">
          <div className="container max-w-6xl mx-auto">
            <div className="grid gap-8 md:grid-cols-3">
              {/* Free Plan */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                whileHover={{ scale: 1.02 }}
              >
                <Card className="relative h-full">
                  <CardHeader>
                    <CardTitle>Free</CardTitle>
                    <CardDescription>Perfect for getting started</CardDescription>
                    <div className="mt-4">
                      <span className="text-4xl font-bold">$0</span>
                      <span className="text-muted-foreground">/month</span>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <ul className="space-y-3">
                      {[
                        "Access to free courses",
                        "Basic course materials",
                        "Community forum access",
                        "Certificate of completion",
                        "Email support",
                      ].map((feature, idx) => (
                        <motion.li
                          key={feature}
                          initial={{ opacity: 0, x: -10 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ duration: 0.3, delay: 0.3 + idx * 0.05 }}
                          className="flex items-center gap-2"
                        >
                          <Check className="w-4 h-4 text-primary shrink-0" />
                          <span className="text-sm">{feature}</span>
                        </motion.li>
                      ))}
                    </ul>
                  </CardContent>
                  <CardFooter>
                    <Button variant="outline" className="w-full bg-transparent">
                      Get Started
                    </Button>
                  </CardFooter>
                </Card>
              </motion.div>

              {/* Pro Plan */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.3 }}
                whileHover={{ scale: 1.02 }}
              >
                <Card className="relative h-full shadow-lg border-primary">
                  <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.4, delay: 0.5 }}
                    className="absolute left-0 right-0 flex justify-center -top-4"
                  >
                    <span className="px-4 py-1 text-sm font-medium rounded-full bg-primary text-primary-foreground">
                      Most Popular
                    </span>
                  </motion.div>
                  <CardHeader>
                    <CardTitle>Pro</CardTitle>
                    <CardDescription>For serious learners</CardDescription>
                    <div className="mt-4">
                      <span className="text-4xl font-bold">$29</span>
                      <span className="text-muted-foreground">/month</span>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <ul className="space-y-3">
                      {[
                        "Access to all courses",
                        "Downloadable resources",
                        "Priority support",
                        "Verified certificates",
                        "Ad-free experience",
                        "Offline access",
                        "1-on-1 mentorship (monthly)",
                      ].map((feature, idx) => (
                        <motion.li
                          key={feature}
                          initial={{ opacity: 0, x: -10 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ duration: 0.3, delay: 0.4 + idx * 0.05 }}
                          className="flex items-center gap-2"
                        >
                          <Check className="w-4 h-4 text-primary shrink-0" />
                          <span className="text-sm">{feature}</span>
                        </motion.li>
                      ))}
                    </ul>
                  </CardContent>
                  <CardFooter>
                    <Button className="w-full">Start Pro Trial</Button>
                  </CardFooter>
                </Card>
              </motion.div>

              {/* Enterprise Plan */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.4 }}
                whileHover={{ scale: 1.02 }}
              >
                <Card className="relative h-full">
                  <CardHeader>
                    <CardTitle>Enterprise</CardTitle>
                    <CardDescription>For teams and organizations</CardDescription>
                    <div className="mt-4">
                      <span className="text-4xl font-bold">$99</span>
                      <span className="text-muted-foreground">/month</span>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <ul className="space-y-3">
                      {[
                        "Everything in Pro",
                        "Unlimited team members",
                        "Custom learning paths",
                        "Advanced analytics",
                        "Dedicated account manager",
                        "API access",
                        "Custom integrations",
                        "Priority content requests",
                      ].map((feature, idx) => (
                        <motion.li
                          key={feature}
                          initial={{ opacity: 0, x: -10 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ duration: 0.3, delay: 0.5 + idx * 0.05 }}
                          className="flex items-center gap-2"
                        >
                          <Check className="w-4 h-4 text-primary shrink-0" />
                          <span className="text-sm">{feature}</span>
                        </motion.li>
                      ))}
                    </ul>
                  </CardContent>
                  <CardFooter>
                    <Button variant="outline" className="w-full bg-transparent">
                      Contact Sales
                    </Button>
                  </CardFooter>
                </Card>
              </motion.div>
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="px-4 py-16 bg-secondary/30">
          <div className="container max-w-4xl mx-auto">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="mb-12 text-3xl font-bold text-center"
            >
              Frequently Asked Questions
            </motion.h2>
            <div className="grid gap-6">
              {[
                {
                  q: "Can I switch plans anytime?",
                  a: "Yes, you can upgrade or downgrade your plan at any time. Changes will be reflected in your next billing cycle.",
                },
                {
                  q: "What payment methods do you accept?",
                  a: "We accept all major credit cards, PayPal, and bank transfers for enterprise plans.",
                },
                {
                  q: "Is there a refund policy?",
                  a: "Yes, we offer a 30-day money-back guarantee if you're not satisfied with our service.",
                },
                {
                  q: "Do you offer student discounts?",
                  a: "Yes! Students with a valid .edu email address can get 50% off on Pro plans.",
                },
              ].map((faq, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.1 }}
                >
                  <Card>
                    <CardHeader>
                      <CardTitle className="text-lg">{faq.q}</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-muted-foreground">{faq.a}</p>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      </main>
    </>
  )
}