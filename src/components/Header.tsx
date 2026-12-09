"use client";

import { ArrowRight, ArrowUpRight, Menu } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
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
import { conference, mainNav, type NavLink } from "@/content/site";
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

export default function Header() {
  const pathname = usePathname() || "/";
  const here = pathname.endsWith("/") ? pathname : pathname + "/";
  const [menu, setMenu] = useState(""); // the open desktop dropdown
  const [sheet, setSheet] = useState(false); // the phone and tablet menu

  // Close everything after navigating.
  useEffect(() => {
    setMenu("");
    setSheet(false);
  }, [pathname]);

  const currentGroup = mainNav.find((e) => "items" in e && e.items.some((i) => i.href === here))?.label;

  return (
    <>
      <div className="strip">
        <div className="wrap">
          <span>
            {conference.dates} <i>·</i> {conference.city} <i className="strip-extra">·</i>{" "}
            <span className="strip-extra">Technically co-sponsored by IEEE</span>
          </span>
          <Link href="/important-dates/">Full papers due 31 May 2027 →</Link>
        </div>
      </div>

      <header className="sticky top-0 z-40 border-b bg-background/85 backdrop-blur-md supports-[backdrop-filter]:bg-background/75">
        <div className="wrap flex h-[72px] items-center justify-between gap-4 max-sm:h-16">
          <Link href="/" className="brand" aria-label="ICONICA 2027 home">
            <img src="/images/christ-logo.png" alt="CHRIST (Deemed to be University)" width={177} height={56} />
            <span className="brand-name">
              <b>
                ICONICA <span>2027</span>
              </b>
              <small>Intelligent Computing and Applications</small>
            </span>
          </Link>

          <NavigationMenu
            viewport={false}
            value={menu}
            onValueChange={setMenu}
            className="hidden min-[1181px]:flex"
            aria-label="Main"
          >
            <NavigationMenuList className="gap-0.5">
              {mainNav.map((entry) =>
                "items" in entry ? (
                  <NavigationMenuItem key={entry.label} value={entry.label}>
                    <NavigationMenuTrigger
                      className={cn("h-9 bg-transparent px-3 text-[0.93rem]", entry.label === currentGroup && "text-primary")}
                    >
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
                                className="flex-row items-center gap-6 px-3 py-2 text-[0.93rem] whitespace-nowrap text-foreground no-underline data-active:bg-accent data-active:font-medium data-active:text-accent-foreground"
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
                      className={cn(
                        navigationMenuTriggerStyle(),
                        "h-9 bg-transparent px-3 text-[0.93rem] text-foreground no-underline data-active:bg-transparent data-active:text-primary",
                      )}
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

          <div className="flex items-center gap-2">
            <Button asChild className="h-10 px-4 text-[0.93rem] text-primary-foreground no-underline max-[480px]:hidden">
              <Link href="/call-for-papers/">
                Submit Paper <ArrowRight aria-hidden="true" />
              </Link>
            </Button>

            <Sheet open={sheet} onOpenChange={setSheet}>
              <SheetTrigger asChild>
                <Button variant="outline" size="icon-lg" className="size-10 min-[1181px]:hidden" aria-label="Open menu">
                  <Menu aria-hidden="true" />
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-[min(92vw,380px)] gap-0 overflow-y-auto sm:max-w-none">
                <SheetHeader className="border-b">
                  <SheetTitle className="font-heading text-xl">ICONICA 2027</SheetTitle>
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
                  <Button asChild className="h-11 w-full text-base text-primary-foreground no-underline">
                    <Link href="/call-for-papers/">
                      Submit Paper <ArrowRight aria-hidden="true" />
                    </Link>
                  </Button>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </header>
    </>
  );
}
