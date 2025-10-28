import { useState } from "react"
import { Button } from "@/components/ui/button"
import { AiOutlineMenu, AiOutlineClose } from "react-icons/ai"
import Link from 'next/link'



function MobileMenu() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen)
  }

  return (
    <div className="lg:hidden">
      <Button variant="outline" onClick={toggleMenu}>
        {isMenuOpen ? <AiOutlineClose size={24} /> : <AiOutlineMenu size={24} />}
      </Button>
      
       {isMenuOpen && (
            <div>
                <div className="absolute top-16 left-0 w-full bg-white shadow-lg border-t border-gray-200">
                    <nav className="flex flex-col text-center py-4 space-y-2">
                        test
                    </nav>
                </div>
            </div>
       )}

    </div>
  )
}

export default MobileMenu