"use client";

import { ArrowRight, ArrowUpRight, Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
  navigationMenuTriggerStyle,
} from "@/components/ui/navigation-menu";
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { useSite } from "@/components/LiveContent";
import { mainNav, type NavLink } from "@/content/site";
import { cn } from "@/lib/utils";

/** A link inside a menu. External links open in a new tab and carry an arrow. */
function MenuLink({ link, current, className, ...rest }: { link: NavLink; current: boolean; className?: string }) {
  if (link.external) {
    return (
      <a href={link.href} target="_blank" rel="noopener" className={className} {...rest}>
        {link.label}
        <ArrowUpRight className="ml-auto size-3.5 text-muted-foreground" aria-hidden="true" />
        <span className="sr-only"> (opens in a new tab)</span>
      </a>
    );
  }
  return (
    <Link href={link.href} aria-current={current ? "page" : undefined} className={className} {...rest}>
      {link.label}
    </Link>
  );
}


// A gold underline that marks the current page in the desktop navigation.
const navItem =
  "relative h-[52px] rounded-none bg-transparent px-3.5 text-[0.875rem] font-medium text-foreground/75 no-underline after:absolute after:inset-x-3.5 after:bottom-2.5 after:h-0.5 after:origin-left after:scale-x-0 after:bg-amber after:transition-transform hover:bg-transparent hover:text-foreground hover:after:scale-x-100 focus:bg-transparent data-[state=open]:bg-transparent data-open:bg-transparent data-popup-open:bg-transparent data-active:bg-transparent data-active:hover:bg-transparent data-active:focus:bg-transparent";
const navHere = "text-foreground after:scale-x-100";

export default function Header() {
  const { conference, updates, media } = useSite();
  const [bar, setBar] = useState(true); // the updates bar, until it is closed
  const pathname = usePathname() || "/";
  const here = pathname.endsWith("/") ? pathname : pathname + "/";
  const [menu, setMenu] = useState(""); // the open desktop dropdown
  const [sheet, setSheet] = useState(false); // the phone and tablet menu

  // Close everything after navigating.
  // A link to the page you are already on scrolls back to the top.
  useEffect(() => {
    const same = (a: string, b: string) => a.replace(/\/$/, "") === b.replace(/\/$/, "");
    const onClick = (e: MouseEvent) => {
      if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const link = (e.target as Element | null)?.closest?.("a[href]") as HTMLAnchorElement | null;
      if (!link || link.target === "_blank" || link.origin !== location.origin || link.hash) return;
      if (!same(link.pathname, location.pathname)) return;
      const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
      window.scrollTo({ top: 0, behavior: calm ? "auto" : "smooth" });
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  useEffect(() => {
    setMenu("");
    setSheet(false);
  }, [pathname]);

  const currentGroup = mainNav.find((e) => "items" in e && e.items.some((i) => i.href === here))?.label;

  return (
    <>
      {bar && updates.length ? (
        <div className="bg-deep text-[0.78rem] text-white print:hidden">
          <div className="wrap flex h-9 items-center gap-4">
            <Badge variant="outline" className="h-auto shrink-0 gap-1.5 border-gold/35 bg-amber/20 px-2.5 py-[3px] text-[0.62rem] font-medium tracking-[0.08em] text-gold uppercase">
              <span className="size-1.5 animate-pulse rounded-full bg-gold" aria-hidden="true" />
              Updates
            </Badge>
            <div className="min-w-0 flex-1 overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_24px,#000_calc(100%-24px),transparent)]">
              {/* The list is written twice so that the loop has no gap; the copy is hidden from screen readers. */}
              <div className="ticker flex w-max whitespace-nowrap hover:[animation-play-state:paused] motion-reduce:w-auto">
                {[0, 1].map((copy) => (
                  <ul key={copy} className={cn("flex shrink-0", copy === 1 && "motion-reduce:hidden")} aria-hidden={copy === 1}>
                    {updates.map((u, i) => (
                      <li key={i} className="flex items-center after:mx-10 after:size-1 after:rounded-full after:bg-gold [&_b]:mr-1 [&_b]:font-normal">
                        {/* Notices come from the Updates Bar tab and the dates marked for it in the sheet. */}
                        {u.link ? (
                          <Link href={u.link} tabIndex={copy === 1 ? -1 : undefined} className="text-white no-underline hover:text-gold">
                            <b>{u.lead}</b> {u.text}
                          </Link>
                        ) : (
                          <span>
                            <b>{u.lead}</b> {u.text}
                          </span>
                        )}
                      </li>
                    ))}
                  </ul>
                ))}
              </div>
            </div>
            <Button
              variant="ghost"
              size="icon-xs"
              onClick={() => setBar(false)}
              className="shrink-0 rounded-full text-white/70 hover:bg-white/15 hover:text-white"
              aria-label="Close the updates bar"
            >
              <X aria-hidden="true" />
            </Button>
          </div>
        </div>
      ) : null}

      {/* Logos: the university, the conference, and the technical co-sponsor. */}
      <div className="border-b bg-white [view-transition-name:site-band] max-[1023px]:sticky max-[1023px]:top-0 max-[1023px]:z-40 print:static">
        <div className="wrap grid h-[108px] grid-cols-[1fr_auto_1fr] items-center gap-4 max-[1023px]:flex max-[1023px]:h-[68px] max-[1023px]:justify-between">
          <a href="https://christuniversity.in/" target="_blank" rel="noopener" className="justify-self-start">
            <img
              src={media("/images/christ-logo.png")}
              alt="CHRIST (Deemed to be University)"
              width={202}
              height={64}
              className="h-16 w-auto transition-transform duration-300 hover:scale-[1.03] max-[1023px]:h-10"
            />
          </a>
          <Link href="/" className="flex flex-col items-center text-foreground no-underline max-[1023px]:mr-auto max-[1023px]:items-start max-[1023px]:border-l max-[1023px]:pl-3" aria-label="ICONICA 2027 home">
            <span className="font-heading text-[2.35rem] leading-none tracking-[0.14em] max-[1023px]:text-[1.2rem] max-[1023px]:font-medium max-[1023px]:tracking-[0.06em]">
              ICONICA <span className="text-amber">2027</span>
            </span>
            <span className="mt-2 flex items-center gap-2.5 text-[0.56rem] font-medium tracking-[0.2em] text-primary uppercase before:h-px before:w-6 before:bg-primary/40 after:h-px after:w-6 after:bg-primary/40 max-[1023px]:hidden">
              Next-Gen Intelligent Computing and Applications
            </span>
          </Link>
          <Link href="/ieee/" className="flex flex-col items-end gap-1.5 justify-self-end no-underline max-[1023px]:hidden">
            <span className="text-[0.62rem] font-medium tracking-[0.12em] text-brass uppercase">Technical co-sponsor</span>
            <img src={media("/images/ieee-logo.svg")} alt="IEEE" width={92} height={52} className="h-[52px] w-auto" />
          </Link>

          <div className="flex items-center gap-2 min-[1024px]:hidden">
            <Button asChild variant="gold" size="cta" className="h-9 px-3.5 no-underline max-[520px]:hidden">
              <Link href="/call-for-papers/">Submit Paper</Link>
            </Button>
            <Sheet open={sheet} onOpenChange={setSheet}>
              <SheetTrigger asChild>
                <Button variant="outline" size="icon-lg" className="size-10" aria-label="Open menu">
                  <Menu aria-hidden="true" />
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-[min(92vw,380px)] gap-0 overflow-y-auto sm:max-w-none">
                <SheetHeader className="border-b">
                  <SheetTitle className="font-heading text-xl font-medium">ICONICA 2027</SheetTitle>
                  <SheetDescription>
                    {conference.dates} · {conference.city}
                  </SheetDescription>
                </SheetHeader>
                <nav aria-label="Main" className="px-4 py-2">
                  <Accordion type="single" collapsible defaultValue={currentGroup}>
                    {mainNav.map((entry) =>
                      "items" in entry ? (
                        <AccordionItem key={entry.label} value={entry.label}>
                          <AccordionTrigger className="py-3.5 text-base font-medium hover:no-underline">
                            {entry.label}
                          </AccordionTrigger>
                          <AccordionContent className="pb-3">
                            <ul className="grid gap-0.5">
                              {entry.items.map((i) => (
                                <li key={i.href}>
                                  <MenuLink
                                    link={i}
                                    current={i.href === here}
                                    className="flex items-center gap-3 rounded-md px-3 py-2.5 text-[0.95rem] text-foreground no-underline! hover:bg-muted aria-[current=page]:bg-accent aria-[current=page]:font-medium aria-[current=page]:text-accent-foreground"
                                  />
                                </li>
                              ))}
                            </ul>
                          </AccordionContent>
                        </AccordionItem>
                      ) : (
                        <Link
                          key={entry.label}
                          href={entry.href}
                          aria-current={entry.href === here ? "page" : undefined}
                          className="flex border-b py-3.5 text-base font-medium text-foreground no-underline aria-[current=page]:text-primary"
                        >
                          {entry.label}
                        </Link>
                      ),
                    )}
                  </Accordion>
                </nav>
                <div className="mt-auto border-t p-4">
                  <Button asChild variant="gold" size="cta" className="w-full text-base no-underline">
                    <Link href="/call-for-papers/">
                      Submit Paper <ArrowRight aria-hidden="true" />
                    </Link>
                  </Button>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>

      {/* Navigation: stays at the top of the window while the page scrolls. */}
      <header className="sticky top-0 z-40 border-b bg-[#f1f2f5]/95 backdrop-blur-md [view-transition-name:site-nav] max-[1023px]:hidden print:hidden">
        <div className="wrap grid grid-cols-[1fr_auto_1fr] items-center">
          <span />
          <NavigationMenu viewport={false} value={menu} onValueChange={setMenu} aria-label="Main">
            <NavigationMenuList className="gap-0">
              {mainNav.map((entry) =>
                "items" in entry ? (
                  <NavigationMenuItem key={entry.label} value={entry.label}>
                    <NavigationMenuTrigger className={cn(navItem, entry.label === currentGroup && navHere)}>
                      {entry.label}
                    </NavigationMenuTrigger>
                    <NavigationMenuContent className="p-1.5">
                      <ul className="grid w-max min-w-56 gap-0.5">
                        {entry.items.map((i) => (
                          <li key={i.href}>
                            <NavigationMenuLink asChild active={i.href === here}>
                              <MenuLink
                                link={i}
                                current={i.href === here}
                                className="flex-row items-center gap-6 px-3 py-2 text-[0.9rem] whitespace-nowrap text-foreground no-underline data-active:bg-accent data-active:font-medium data-active:text-accent-foreground"
                              />
                            </NavigationMenuLink>
                          </li>
                        ))}
                      </ul>
                    </NavigationMenuContent>
                  </NavigationMenuItem>
                ) : (
                  <NavigationMenuItem key={entry.label}>
                    <NavigationMenuLink
                      asChild
                      active={entry.href === here}
                      className={cn(navigationMenuTriggerStyle(), navItem, entry.href === here && navHere)}
                    >
                      <Link href={entry.href} aria-current={entry.href === here ? "page" : undefined}>
                        {entry.label}
                      </Link>
                    </NavigationMenuLink>
                  </NavigationMenuItem>
                ),
              )}
            </NavigationMenuList>
          </NavigationMenu>
          <Button asChild variant="gold" size="cta" className="h-10 justify-self-end no-underline">
            <Link href="/call-for-papers/">
              Submit Paper <ArrowRight aria-hidden="true" />
            </Link>
          </Button>
        </div>
      </header>
    </>
  );
}
