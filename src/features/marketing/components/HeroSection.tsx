import { Link } from "react-router-dom"
import { motion } from "motion/react"
import { ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"

export function HeroSection() {
  return (
    <section className="mx-auto max-w-4xl px-4 py-20 text-center">
      <motion.h1
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="text-4xl font-semibold tracking-tight sm:text-5xl"
      >
        Sell your property.
        <br />
        Pay commission only when it works.
      </motion.h1>
      <motion.p
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.1, ease: "easeOut" }}
        className="mx-auto mt-5 max-w-2xl text-lg text-muted-foreground"
      >
        RR Estate is a referral marketplace: sellers set the commission
        they'll pay, and anyone verified can promote the listing and earn it
        by bringing the buyer who closes the deal.
      </motion.p>
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.2, ease: "easeOut" }}
        className="mt-8 flex items-center justify-center gap-3"
      >
        <Button asChild size="lg">
          <Link to="/register">
            Get started
            <ArrowRight />
          </Link>
        </Button>
        <Button asChild size="lg" variant="outline">
          <Link to="/login">Sign in</Link>
        </Button>
      </motion.div>
    </section>
  )
}
