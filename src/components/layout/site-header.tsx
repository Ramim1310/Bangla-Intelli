'use client';

import { useState } from 'react';
import Image from 'next/image';
import { useLocale, useTranslations } from 'next-intl';
import { MenuIcon } from 'lucide-react';
import { Link } from '@/i18n/navigation';
import { LanguageSwitcher } from '@/components/layout/language-switcher';
import { ThemeToggle } from '@/components/layout/theme-toggle';
import { Button, buttonVariants } from '@/components/ui/button';
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet';
import { useScrollSpy } from '@/hooks/use-scroll-spy';
import { useScrolled } from '@/hooks/use-scrolled';
import { NAV_ITEMS, NAV_SECTION_IDS } from '@/lib/nav';
import { cn } from '@/lib/utils';

export function SiteHeader() {
  const t = useTranslations('nav');
  const locale = useLocale();
  const isScrolled = useScrolled(16);
  const activeId = useScrollSpy(NAV_SECTION_IDS, 96);
  const [mobileOpen, setMobileOpen] = useState(false);

  const uiFont = cn('font-ui', locale === 'bn' && 'font-bn-sans');

  return (
    <header
      className={cn(
        'fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow,border-color] duration-300',
        isScrolled
          ? 'border-b border-border bg-background/80 shadow-sm backdrop-blur-md'
          : 'border-b border-transparent bg-transparent',
      )}
    >
      <div className="mx-auto flex h-14 max-w-[1536px] items-center justify-between gap-2 px-4 sm:h-16 sm:gap-4 sm:px-6 lg:px-8 xl:px-10">
        <Link
          href="/#home"
          className="relative shrink-0 rounded-sm focus-visible:ring-3 focus-visible:ring-blue-600/50 focus-visible:ring-offset-2 focus-visible:outline-none"
          aria-label="Bangla Intelligence — Home"
        >
          <Image
            src="/logo-full-transparent.png"
            alt="Bangla Intelligence"
            width={644}
            height={202}
            priority
            className="hidden h-10 w-auto md:block"
          />
          <Image
            src="/logo-icon-transparent.png"
            alt="Bangla Intelligence"
            width={298}
            height={222}
            priority
            className="h-9 w-auto md:hidden dark:brightness-200"
          />
        </Link>

        <nav
          className={cn('hidden items-center gap-1 lg:flex', uiFont)}
          aria-label="Primary"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeId === item.id;
            return (
              <a
                key={item.key}
                href={`#${item.id}`}
                className={cn(
                  'relative rounded-md px-2.5 py-2 text-sm font-medium transition-colors xl:px-3',
                  'focus-visible:ring-3 focus-visible:ring-primary/50 focus-visible:ring-offset-2 focus-visible:outline-none',
                  isActive
                    ? 'text-primary'
                    : 'text-foreground hover:text-primary',
                )}
                aria-current={isActive ? 'true' : undefined}
              >
                {t(item.key)}
                <span
                  className={cn(
                    'absolute inset-x-3 -bottom-0.5 h-0.5 origin-left rounded-full bg-primary transition-transform duration-300',
                    isActive ? 'scale-x-100' : 'scale-x-0',
                  )}
                  aria-hidden="true"
                />
              </a>
            );
          })}
        </nav>

        <div className="hidden items-center gap-4 lg:flex">
          <ThemeToggle />
          <LanguageSwitcher sectionId={activeId} />
          <a
            href="#contact"
            className={cn(
              buttonVariants({ size: 'lg' }),
              'bg-primary px-4 text-primary-foreground hover:bg-primary/90',
              uiFont,
            )}
          >
            {t('cta')}
          </a>
        </div>

        <div className="flex items-center gap-3 lg:hidden">
          <ThemeToggle />
          <LanguageSwitcher sectionId={activeId} />
          <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
            <SheetTrigger
              render={
                <Button
                  variant="ghost"
                  size="icon"
                  className="text-foreground"
                  aria-label="Open menu"
                />
              }
            >
              <MenuIcon className="size-5" />
            </SheetTrigger>
            <SheetContent
              side="right"
              className="w-[min(100%,20rem)] gap-0 bg-slate-50 p-0"
            >
              <SheetHeader className="border-b border-blue-100 px-4 py-4">
                <SheetTitle className="sr-only">Navigation</SheetTitle>
                <Image
                  src="/logo-icon-transparent.png"
                  alt="Bangla Intelligence"
                  width={298}
                  height={222}
                  className="h-10 w-auto"
                />
              </SheetHeader>

              <nav
                className={cn('flex flex-col gap-1 px-3 py-4', uiFont)}
                aria-label="Mobile"
              >
                {NAV_ITEMS.map((item) => {
                  const isActive = activeId === item.id;
                  return (
                    <SheetClose
                      key={item.key}
                      nativeButton={false}
                      render={
                        <a
                          href={`#${item.id}`}
                          className={cn(
                            'rounded-lg px-3 py-3 text-base font-medium transition-colors',
                            isActive
                              ? 'bg-blue-100 text-blue-600'
                              : 'text-navy-900 hover:bg-blue-100/60 hover:text-blue-600',
                          )}
                          aria-current={isActive ? 'true' : undefined}
                        />
                      }
                    >
                      {t(item.key)}
                    </SheetClose>
                  );
                })}
              </nav>

              <div className="mt-auto border-t border-blue-100 p-4">
                <SheetClose
                  nativeButton={false}
                  render={
                    <a
                      href="#contact"
                      className={cn(
                        buttonVariants({ size: 'lg' }),
                        'w-full bg-blue-600 text-white hover:bg-blue-600/90',
                        uiFont,
                      )}
                    />
                  }
                >
                  {t('cta')}
                </SheetClose>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
