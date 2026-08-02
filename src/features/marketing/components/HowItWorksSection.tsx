import { ListPlus, Megaphone, HandCoins } from "lucide-react"

const STEPS = [
  {
    icon: ListPlus,
    title: "List your property",
    description:
      "Sellers publish a listing and set the commission percentage they'll pay when it sells through a referral.",
  },
  {
    icon: Megaphone,
    title: "Anyone verified can promote",
    description:
      "Buyers, agents, and everyday partners browse listings and promote the ones they know a buyer for.",
  },
  {
    icon: HandCoins,
    title: "Earn when the sale closes",
    description:
      "Submit the buyer, the seller confirms the sale, and the promoter earns the commission automatically.",
  },
]

export function HowItWorksSection() {
  return (
    <section className="border-t border-border bg-muted/30 py-16">
      <div className="mx-auto max-w-5xl px-4">
        <h2 className="text-center text-2xl font-semibold">How it works</h2>
        <div className="mt-10 grid grid-cols-1 gap-8 sm:grid-cols-3">
          {STEPS.map((step, index) => (
            <div key={step.title} className="text-center">
              <div className="mx-auto flex size-12 items-center justify-center rounded-full bg-primary/10 text-primary">
                <step.icon className="size-6" />
              </div>
              <p className="mt-4 text-sm font-medium text-muted-foreground">
                Step {index + 1}
              </p>
              <h3 className="mt-1 font-medium">{step.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
