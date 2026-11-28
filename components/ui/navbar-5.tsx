"use client";

import { Menu } from "lucide-react";

import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Button, buttonVariants } from "@/components/ui/button";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
  navigationMenuTriggerStyle,
} from "@/components/ui/navigation-menu";
import { Sheet, SheetClose, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { cn } from "@/lib/utils";

const services = [
  { title: "Ship Agency", description: "Port calls, clearances, and local attendance", href: "/#services" },
  { title: "Ship Recycling", description: "Alang delivery and recycling coordination", href: "/#recycling" },
  { title: "Marine Spares", description: "New, reusable, and reconditioned machinery", href: "/#services" },
  { title: "Ship Chandling", description: "Provisions, stores, and urgent supplies", href: "/#services" },
  { title: "Cargo & Tank", description: "Cargo handling and tank service support", href: "/#services" },
  { title: "Brokerage", description: "Cash buying and commercial coordination", href: "/#services" },
];

const navigationLinks = [
  { label: "About us", href: "/about" },
  { label: "Certifications", href: "/#certifications" },
  { label: "Ship Recycling", href: "/#recycling" },
  { label: "Coverage", href: "/#coverage" },
  { label: "Contact", href: "/#contact" },
];

export function Navbar5() {
  return (
    <header className="site-header">
      <div className="site-header-inner">
        <a className="brand" href="/" aria-label="R V Maritime home">
          <img src="/assets/rv-maritime-logo.jpeg" alt="R V Maritime Private Limited logo" />
        </a>

        <NavigationMenu className="hidden justify-self-center xl:flex">
          <NavigationMenuList>
            <NavigationMenuItem>
              <NavigationMenuTrigger>Services</NavigationMenuTrigger>
              <NavigationMenuContent>
                <div className="grid w-[620px] grid-cols-2 gap-1 p-3">
                  {services.map((service) => (
                    <NavigationMenuLink
                      href={service.href}
                      key={service.title}
                      className="rounded-lg p-3 transition duration-200 hover:bg-soft focus:bg-soft focus:outline-none"
                    >
                      <span className="block font-bold text-ink">{service.title}</span>
                      <span className="mt-1 block text-sm leading-relaxed text-muted">{service.description}</span>
                    </NavigationMenuLink>
                  ))}
                </div>
              </NavigationMenuContent>
            </NavigationMenuItem>
            {navigationLinks.map((link) => (
              <NavigationMenuItem key={link.label}>
                <NavigationMenuLink href={link.href} className={navigationMenuTriggerStyle()}>
                  {link.label}
                </NavigationMenuLink>
              </NavigationMenuItem>
            ))}
          </NavigationMenuList>
        </NavigationMenu>

        <div className="hidden items-center justify-self-end gap-2 xl:flex">
          <a
            href="/rv-maritime-company-brochure.pdf"
            download="RV Maritime — Company Brochure.pdf"
            className={buttonVariants({ variant: "outline" })}
          >
            Download Brochure
          </a>
          <a href="/#contact" className={buttonVariants()}>Enquire Now</a>
        </div>

        <Sheet>
          <SheetTrigger asChild>
            <Button className="justify-self-end xl:hidden" variant="outline" size="icon" aria-label="Open navigation menu">
              <Menu aria-hidden="true" />
            </Button>
          </SheetTrigger>
          <SheetContent>
            <SheetHeader>
              <SheetTitle>
                <a className="block w-fit" href="/" aria-label="R V Maritime home">
                  <img className="h-16 w-auto rounded-md object-contain" src="/assets/rv-maritime-logo-cropped.png" alt="" />
                </a>
              </SheetTitle>
            </SheetHeader>

            <nav className="mt-6" aria-label="Mobile navigation">
              <Accordion type="single" collapsible>
                <AccordionItem value="services">
                  <AccordionTrigger>Services</AccordionTrigger>
                  <AccordionContent>
                    <div className="grid gap-1 sm:grid-cols-2">
                      {services.map((service) => (
                        <SheetClose asChild key={service.title}>
                          <a className="rounded-lg p-3 transition hover:bg-soft" href={service.href}>
                            <span className="block font-bold text-ink">{service.title}</span>
                            <span className="mt-1 block text-sm leading-relaxed text-muted">{service.description}</span>
                          </a>
                        </SheetClose>
                      ))}
                    </div>
                  </AccordionContent>
                </AccordionItem>
              </Accordion>

              <div className="flex flex-col py-2">
                {navigationLinks.map((link) => (
                  <SheetClose asChild key={link.label}>
                    <a className="flex min-h-12 items-center border-b border-line font-semibold text-ink" href={link.href}>
                      {link.label}
                    </a>
                  </SheetClose>
                ))}
              </div>

              <div className="mt-5 grid gap-2">
                <SheetClose asChild>
                  <a
                    href="/rv-maritime-company-brochure.pdf"
                    download="RV Maritime — Company Brochure.pdf"
                    className={cn(buttonVariants({ variant: "outline" }), "w-full")}
                  >
                    Download Brochure
                  </a>
                </SheetClose>
                <SheetClose asChild>
                  <a href="/#contact" className={cn(buttonVariants(), "w-full")}>Enquire Now</a>
                </SheetClose>
              </div>
            </nav>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  );
}
