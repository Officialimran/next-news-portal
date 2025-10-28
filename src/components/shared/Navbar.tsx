"use client"

import Link from 'next/link'
import { usePathname } from 'next/navigation'

import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuIndicator,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
  NavigationMenuViewport,
} from "@/components/ui/navigation-menu"
import { Switch } from "@/components/ui/switch"
import { Button } from "@/components/ui/button"
import MobileMenu from "@/components/shared/MobileMenu"



function Navbar() {
    const pathname = usePathname();

  return (
    <header className='py-4 shadow-md'>
        <nav className='max-w-7xl mx-auto flex justify-between items-center px-4 sm:px-6 lg:px-8'>
            {/* logo */}
            <div className='font-bold text-xl'>
                <Link href="/">Daily News</Link>
            </div>

            {/* desktop menu */}
            <NavigationMenu className="hidden lg:flex">
                <NavigationMenuList className="flex items-center space-x-8">
                    
                    <NavigationMenuItem>
                        <NavigationMenuLink href="/news" className={`hover:text-red-500 ${pathname === '/news' ? 'text-red-500 font-semibold' : ''}`}>
                            News
                        </NavigationMenuLink>
                    </NavigationMenuItem>

                    <NavigationMenuItem>
                        <NavigationMenuTrigger className="hover:text-red-500">
                            <NavigationMenuLink href="/services" className={`hover:text-red-500 ${pathname === '/services' ? 'text-red-500 font-semibold' : ''}`}>Services</NavigationMenuLink>
                        </NavigationMenuTrigger>
                        <NavigationMenuContent>
                            <ul className="space-y-2 p-4">
                                <li>
                                    <NavigationMenuLink href="/services/web-development">
                                    Web Development
                                    </NavigationMenuLink>
                                </li>
                                <li>
                                    <NavigationMenuLink href="/services/mobile-apps">
                                    Mobile Apps
                                    </NavigationMenuLink>
                                </li>
                                <li>
                                    <NavigationMenuLink href="/services/seo">
                                    SEO
                                    </NavigationMenuLink>
                                </li>
                            </ul>
                        </NavigationMenuContent>
                    </NavigationMenuItem>

                    
                    <NavigationMenuItem>
                        <NavigationMenuLink href="/about" className={`hover:text-red-500 ${pathname === '/about' ? 'text-red-500 font-semibold' : ''}`}>
                            About
                        </NavigationMenuLink>
                    </NavigationMenuItem>

                    <NavigationMenuItem>
                        <NavigationMenuLink href="/contact" className={`hover:text-red-500 ${pathname === '/contact' ? 'text-red-500 font-semibold' : ''}`}>
                            Contact
                        </NavigationMenuLink>
                    </NavigationMenuItem>

                </NavigationMenuList>
            </NavigationMenu>


            {/* color swicher and login button */}

            <div className='hidden lg:flex items-center space-x-4'>
                <div className='flex items-center'>
                    <span className='mr-2'>Dark Mode</span>
                    <Switch />
                </div>
                <Button variant="default">Login</Button>
            </div>
            {/* Mobile hambeger menu */}

            <MobileMenu />
            
        </nav>
    </header>
  )
}

export default Navbar