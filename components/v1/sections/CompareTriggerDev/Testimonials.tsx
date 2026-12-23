import FeaturedSocialQuote from "@/components/v1/sections/Community/FeaturedSocialQuote";
import { getSocialQuotes } from "@/data/socialQuotes";
import { cn } from "@/utils/v1/cn";

const QUOTES = [
  {
    id: "taj-inngest-infra",
    pose: "lg:top-[-6%] lg:left-[10%] xl:left-[4%] min-[1900px]:left-[-10%] lg:z-20 lg:w-[38%] lg:[--tilt:7deg]",
  },
  {
    id: "felipe-resend",
    pose: "lg:top-[58%] lg:right-[1%] lg:left-auto lg:z-30 lg:w-[32%] lg:[--tilt:-5deg]",
  },
  {
    id: "marco-trigger-dev",
    pose: "lg:bottom-[-6%] lg:left-[6%] lg:z-10 lg:w-[42%] lg:[--tilt:3deg]",
  },
] as const;

/**
 * Third-party quotes floated over the hero dashboard. Placement is
 * deliberately different from /compare-to-temporal, which fans three
 * cards along the bottom of the same image.
 */
export default function CompareTriggerDevTestimonials() {
  const byId = new Map(
    getSocialQuotes(QUOTES.map((q) => q.id)).map((q) => [q.id, q])
  );

  return (
    <ul
      aria-label="Developers comparing Inngest and Trigger.dev"
      className="mt-4 grid grid-cols-1 gap-3 lg:pointer-events-none lg:absolute lg:inset-0 lg:mt-0 lg:block"
    >
      {QUOTES.map((item) => {
        const quote = byId.get(item.id);
        if (!quote) return null;
        return (
          <li
            key={quote.id}
            className={cn(
              "list-none lg:pointer-events-auto lg:absolute lg:hover:z-40",
              item.pose
            )}
          >
            <FeaturedSocialQuote
              quote={quote}
              refTag="compare-to-trigger-dev"
              compact
            />
          </li>
        );
      })}
    </ul>
  );
}
