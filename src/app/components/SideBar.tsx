'use client'

import Logo from '@/public/images/logo.png'
import { HomeIcon, HomeActiveIcon, ClientIcon, ClientActiveIcon, UsersIcon, UsersActiveIcon, ShopIcon, ShopActiveIcon, PlugIcon, PlugActiveIcon, WorldIcon, WorldActiveIcon, BitcoinIcon, BitcoinActiveIcon, FolderIcon, FolderActiveIcon, AppStoreIcon, AppStoreActiveIcon, SettingIcon, AddTokenIcon, LanguageIcon, LogoutIcon } from '@/app/components/Icon'
import { cn, Image } from '@heroui/react'
import { usePathname } from 'next/navigation'
import Link from 'next/link'
import { useState, useEffect, useRef } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import SettingsModal from './SettingsModal';

export default function SideBar() {
  const pathname = usePathname()
  const [openMenu, setOpenMenu] = useState(false);
  const [openLanguageMenu, setOpenLanguageMenu] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isSettingsModalOpen, setIsSettingsModalOpen] = useState(false);
  const languageMenuRef = useRef<HTMLDivElement>(null);
  const { user, loading, logout } = useAuth();

  // Close language menu when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (languageMenuRef.current && !languageMenuRef.current.contains(event.target as Node)) {
        setOpenLanguageMenu(false);
      }
    };

    if (openLanguageMenu) {
      document.addEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [openLanguageMenu]);

  // Close mobile menu when route changes
  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [pathname]);

  // Prevent body scroll when mobile menu is open
  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }

    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isMobileMenuOpen]);

  const navigationItems = [ 
    { href: '/', icon: HomeIcon, activeIcon: HomeActiveIcon, alt: 'Home', label: 'Home' },
    { href: '/client-management', icon: ClientIcon, activeIcon: ClientActiveIcon, alt: 'Client Management', label: 'Client Management' },
    { href: '/project-management', icon: FolderIcon, activeIcon: FolderActiveIcon, alt: 'Project Management', label: 'Project Management' },
    { href: '/users', icon: UsersIcon, activeIcon: UsersActiveIcon, alt: 'Users', label: 'Users' },
    { href: '/shop', icon: ShopIcon, activeIcon: ShopActiveIcon, alt: 'Shop', label: 'Shop' },
    { href: '/bitcoin', icon: BitcoinIcon, activeIcon: BitcoinActiveIcon, alt: 'Bitcoin', label: 'Bitcoin' },
    { href: '/world', icon: WorldIcon, activeIcon: WorldActiveIcon, alt: 'World', label: 'World' },
    { href: '/appstore', icon: AppStoreIcon, activeIcon: AppStoreActiveIcon, alt: 'App Store', label: 'App Store' },
    { href: '/plug', icon: PlugIcon, activeIcon: PlugActiveIcon, alt: 'Plug', label: 'Plug' },
  ];

  return (
    <>
      {/* Mobile Hamburger Button */}
      <button
        className="fixed top-4 left-4 z-50 md:hidden bg-white p-2 rounded-lg shadow-lg border border-gray-200"
        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        aria-label="Toggle mobile menu"
      >
        <div className="w-6 h-6 flex flex-col justify-center items-center">
          <span className={`block w-5 h-0.5 bg-gray-600 transition-all duration-300 ${isMobileMenuOpen ? 'rotate-45 translate-y-1' : '-translate-y-1'}`}></span>
          <span className={`block w-5 h-0.5 bg-gray-600 transition-all duration-300 ${isMobileMenuOpen ? 'opacity-0' : 'opacity-100'}`}></span>
          <span className={`block w-5 h-0.5 bg-gray-600 transition-all duration-300 ${isMobileMenuOpen ? '-rotate-45 -translate-y-1' : 'translate-y-1'}`}></span>
        </div>
      </button>

      {/* Mobile Menu Overlay */}
      {isMobileMenuOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-40 md:hidden"
          onClick={() => setIsMobileMenuOpen(false)}
        />
      )}

      {/* Desktop Sidebar */}
      <div className='fixed h-svh left-0 top-0 w-[80px] shadow-sm z-20 bg-sidebar hidden md:block'>
        <div className={cn('flex w-full h-full items-center justify-start flex-col gap-5 py-5', {
          'justify-between': user && !loading,
        })}>

          <div className='flex flex-col gap-1 w-full px-2'>
            <div className='flex items-center justify-center w-full mb-5'>
              <Link href='/'>
                <Image
                  src={Logo.src}
                  alt='Logo'
                  width={45}
                  height={45}
                  radius='none'
                />
              </Link>
            </div>

            {navigationItems.map((item) => (
              <div
                key={item.href}
                className={cn(
                  'flex items-center justify-center w-full py-3',
                  {
                    'bg-white-blue': pathname === item.href,
                  }
                )}
              >
                <Link href={item.href}>
                  {pathname === item.href ? <item.activeIcon width={25} height={25} /> : <item.icon width={25} height={25} />}
                </Link>
              </div>
            ))}
          </div>
          {user && !loading && (
            <div className="relative">
              {/* User Menu Button */}
              <button
                type="button"
                className="w-9 h-9 rounded-full bg-blue-600 text-white flex items-center justify-center cursor-pointer focus:outline-none overflow-hidden"
                tabIndex={0}
                aria-label="Open user menu"
                onClick={() => setOpenMenu((prev) => !prev)}
              >
                {user.photo_url ? (
                  <Image
                    src={user.photo_url}
                    alt={user.display_name || user.email || 'User'}
                    width={36}
                    height={36}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  user.display_name?.charAt(0)?.toUpperCase() ||
                  user.email?.charAt(0)?.toUpperCase() ||
                  'A'
                )}
              </button>

              {/* User Menu Dropdown */}
              {openMenu && (
                <div className="absolute bottom-full left-0 mb-2 w-52 bg-white shadow-lg rounded-lg border border-gray-200 z-50">
                  <ul className="list-none p-0 m-0">
                    {/* Profile Section */}
                    <li className="p-3 border-b border-[#DEE1E6]">
                      <div className="font-medium flex items-center gap-2">
                        <div className="w-9 h-9 rounded-full bg-blue-600 text-white flex items-center justify-center cursor-pointer overflow-hidden">
                          {user.photo_url ? (
                            <Image
                              src={user.photo_url}
                              alt={user.display_name || 'User'}
                              width={36}
                              height={36}
                              className="w-full h-full object-cover"
                            />
                          ) : (
                            user.display_name?.charAt(0)?.toUpperCase() ||
                            user.email?.charAt(0)?.toUpperCase() ||
                            'A'
                          )}
                        </div>
                        <p className='text-sm font-bold text-[var(--color-text-lg)] leading-[22px]'>
                          {user.display_name || 'Guest User'}
                        </p>
                      </div>
                      <div className="text-xs text-gray-500 mt-2">
                        <p className='text-sm font-normal text-[var(--color-text-lg)] leading-[22px]'>
                          Credits: 0 USDT
                        </p>
                      </div>
                    </li>

                    {/* Settings */}
                    <li>
                      <button
                        className="w-full cursor-pointer px-3 py-2 text-left text-sm hover:bg-gray-100 transition-colors flex items-center gap-2"
                        onClick={() => {
                          setOpenMenu(false);
                          setIsSettingsModalOpen(true);
                        }}
                      >
                        <SettingIcon width={20} height={20} />
                        <span className='text-sm font-normal text-[var(--color-gray)] leading-[22px]'>Settings</span>
                      </button>
                    </li>

                    {/* Add Tokens */}
                    <li>
                      <button
                        className="w-full cursor-pointer px-3 py-2 text-left text-sm hover:bg-gray-100 transition-colors flex items-center gap-2"
                        onClick={() => setOpenMenu(false)}
                      >
                        <AddTokenIcon width={20} height={20} />
                        <span className='text-sm font-normal text-[var(--color-gray)] leading-[22px]'>Add tokens</span>
                      </button>
                    </li>

                    {/* Languages */}
                    <li className="relative">
                      <button
                        className="w-full px-3 py-2 text-left text-sm hover:bg-gray-100 transition-colors flex items-center justify-between"
                        onClick={() => setOpenLanguageMenu((prev) => !prev)}
                      >
                        <div className='flex items-center gap-2'>
                          <LanguageIcon width={20} height={20} />
                          <span className=' cursor-pointer text-sm font-normal text-[var(--color-gray)] leading-[22px]'>Languages</span>
                        </div>
                        <svg
                          className={`w-3 h-3 ml-1 transition-transform ${openLanguageMenu ? 'rotate-180' : ''}`}
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          viewBox="0 0 24 24"
                        >
                          <path strokeLinecap="round" strokeLinejoin="round" d="M6 9l6 6 6-6" />
                        </svg>
                      </button>

                      {/* Language Submenu */}
                      {openLanguageMenu && (
                        <div ref={languageMenuRef} className="absolute left-full top-0 ml-2 z-50">
                          <ul className="bg-white shadow-lg rounded-lg border border-gray-200 min-w-[120px] py-1 list-none  cursor-pointer">
                            <li className='cursor-pointer'>
                              <button
                                className="w-full px-3 py-2 text-left text-sm hover:bg-gray-100 transition-colors"
                                onClick={() => {
                                  setOpenLanguageMenu(false);
                                  setOpenMenu(false);
                                }}
                              >
                                English
                              </button>
                            </li>
                            <li className='cursor-pointer'>
                              <button
                                className="w-full px-3 py-2 text-left text-sm hover:bg-gray-100 transition-colors"
                                onClick={() => {
                                  setOpenLanguageMenu(false);
                                  setOpenMenu(false);
                                }}
                              >
                                Español
                              </button>
                            </li>
                            <li className='cursor-pointer'>
                              <button
                                className="w-full px-3 py-2 text-left text-sm hover:bg-gray-100 transition-colors"
                                onClick={() => {
                                  setOpenLanguageMenu(false);
                                  setOpenMenu(false);
                                }}
                              >
                                Français
                              </button>
                            </li>
                            <li className='cursor-pointer'>
                              <button
                                className="w-full px-3 py-2 text-left text-sm hover:bg-gray-100 transition-colors"
                                onClick={() => {
                                  setOpenLanguageMenu(false);
                                  setOpenMenu(false);
                                }}
                              >
                                Deutsch
                              </button>
                            </li>
                          </ul>
                        </div>
                      )}
                    </li>

                    {/* Logout */}
                    <li className="border-t border-[#DEE1E6] ">
                      <button
                        className="w-full cursor-pointer px-3 py-4 text-left text-sm hover:bg-gray-100 transition-colors flex items-center gap-2 text-red-600"
                        onClick={async () => {
                          try {
                            await logout();
                            setOpenMenu(false);
                          } catch (error) {
                            console.error('Error signing out:', error);
                          }
                        }}
                      >
                        <LogoutIcon width={20} height={20} />
                        <span className='text-sm font-normal text-[var(--color-gray)] leading-[22px]'>Log out</span>
                      </button>
                    </li>
                  </ul>
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Mobile Sidebar */}
      <div className={`fixed h-svh left-0 top-0 w-80 shadow-lg z-40 bg-sidebar transform transition-transform duration-300 ease-in-out md:hidden ${isMobileMenuOpen ? 'translate-x-0' : '-translate-x-full'}`}>
        <div className='flex w-full h-full items-start justify-start overflow-y-auto flex-col gap-5 py-5 px-6'>
          {/* Logo and Close Button */}
          <div className='flex w-full items-center justify-between'>
            <button
              onClick={() => setIsMobileMenuOpen(false)}
              className="p-2 rounded-lg hover:bg-gray-100 transition-colors"
              aria-label="Close mobile menu"
            >
              <svg className="w-6 h-6 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          {/* Navigation Items */}
          <div className='flex flex-col gap-2 w-full'>
            {navigationItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  'flex items-center gap-4 w-full py-3 px-4 transition-colors',
                  {
                    'bg-white-blue': pathname === item.href,
                    'hover:bg-gray-50': pathname !== item.href,
                  }
                )}
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {pathname === item.href ? <item.activeIcon width={24} height={24} /> : <item.icon width={24} height={24} />}
                <span className={`text-sm font-medium ${pathname === item.href ? 'text-[var(--color-active-text)]' : 'text-[var(--color-text-lg)]'}`}>
                  {item.label}
                </span>
              </Link>
            ))}
          </div>

        </div>
      </div>

      {/* Settings Modal */}
      <SettingsModal
        isOpen={isSettingsModalOpen}
        onClose={() => setIsSettingsModalOpen(false)}
        user={user}
      />
    </>
  )
}
