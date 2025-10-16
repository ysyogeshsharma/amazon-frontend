"use client";
import React, { useEffect, useRef, useState, useCallback } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useSidebar } from "../context/SidebarContext";
import DashboardCustomizeIcon from '@mui/icons-material/DashboardCustomize';
import ManageAccountsIcon from '@mui/icons-material/ManageAccounts';
import TuneIcon from '@mui/icons-material/Tune';
import SettingsIcon from '@mui/icons-material/Settings';
import SupportAgentIcon from '@mui/icons-material/SupportAgent';
import ManageSearchIcon from '@mui/icons-material/ManageSearch';
import CategoryIcon from '@mui/icons-material/Category';
import {
  ChevronDownIcon,
  HorizontaLDots,
} from "../icons/index";
import Cookies from "js-cookie";
import {jwtDecode} from "jwt-decode"


type NavItem = {
  name: string;
  icon: React.ReactNode;
  path?: string;
  subItems?: { name: string; path: string; pro?: boolean; new?: boolean;roles?: string[]  }[];
  roles?: string[];
};

type DecodedToken = {
  role: string;
};

 
const navItems: NavItem[] = [
  {
    icon: <DashboardCustomizeIcon className="text-black dark:text-white" />,
    name: "Dashboard",
    subItems: [{ name: "Ecommerce", path: "/", pro: false }],
  },
  // {
  //   icon: <ManageAccountsIcon className="text-black dark:text-white"/>,
  //   name: "Role Management",
  //   subItems: [
  //     { name: "Role Management", path: "/rolemanagement", pro: false },
  //     { name: "Permission Management", path: "/rolemanagement", pro: false }
  //     ,],
  // },
  {
    icon: <ManageAccountsIcon className="text-black dark:text-white"/>,
    name: "Staff Management",
    subItems: [
      { name: "Role", path: "/role", pro: false },
      { name: "Add Staff", path: "/addstaff", pro: false },
     { name: "Staff List", path: "/stafflist", pro: false },
    ],
      // roles: ["superadmin"],
  },
  {
    icon: <CategoryIcon className="text-black dark:text-white"/>,
    name: "Products",
    subItems: [
      { name: "Category", path: "/category", pro: false },
      { name: "Brand", path: "/brand", pro: false },
      { name: "Product Type", path: "/producttype", pro: false }],
      // roles: ["superadmin","seller"],
  },
  {
    icon: <TuneIcon className="text-black dark:text-white"/>,
    name: "Manage Home Page",
    subItems: [
      { name: "Section Category", path: "/sectioncategory", pro: false },
      { name: "Home Page Design", path: "/homepagedesign", pro: false },
      { name: "Banner", path: "/banner", pro: false }],
//  roles: ["superadmin"],
  },
  {
    icon: <SettingsIcon className="text-black dark:text-white"/>,
    name: "Setting",
    subItems: [{ name: "Header/Footer Seting", path: "/headerfootersetting", pro: false }],
    // roles: ["superadmin"],
  },
  {
    icon: <ManageSearchIcon className="text-black dark:text-white" />,
    name: "Sellers Management",
    subItems: [{ name: "Add seller", path: "/AddSeller", pro: false },
      { name: "Seller List", path: "/Sellerlist", pro: false },
      { name: "Tax", path: "/Tax", pro: false }
    ],
    // roles: ["superadmin"],
  },
  {
    icon: <SupportAgentIcon className="text-black dark:text-white"/>,
    name: "Profile",
    path: "/profile",
  },
];
 
const othersItems: NavItem[] = [
  // {
  //   icon: <SecurityIcon className="text-black dark:text-white"/>,
  //   name: "Authentication",
  //   subItems: [
  //     { name: "Sign In", path: "/signin", pro: false },
  //     { name: "Sign Up", path: "/signup", pro: false },
  //   ],
  // },
];
 
const AppSidebar: React.FC = () => {
  const { isExpanded, isMobileOpen, isHovered, setIsHovered } = useSidebar();
  const pathname = usePathname();
 const token= typeof window !== 'undefined' ? Cookies.get("token"):null;
//  console.log("token",token)
 const decode=token ? jwtDecode<DecodedToken>(token):null;

//  console.log("decode",decode)
 const userRole = decode?.role

 const filteredNavItems = navItems
  .filter((item) => !item.roles || item.roles.includes(userRole ?? ""))
  .map((item) => ({
    ...item,
    subItems: item.subItems?.filter(
      (sub) => !sub.roles || sub.roles.includes(userRole ?? "")
    ),
  }));

const filteredOtherItems = othersItems
  .filter((item) => !item.roles || item.roles.includes(userRole ?? ""))
  .map((item) => ({
    ...item,
    subItems: item.subItems?.filter(
      (sub) => !sub.roles || sub.roles.includes(userRole ?? "")
    ),
  }));

  const renderMenuItems = (
    navItems: NavItem[],
    menuType: "main" | "others"
  ) => (
    <ul className="flex flex-col">
      {navItems.map((nav, index) => (
        <li key={nav.name} className="mb-2">
          {nav.subItems ? (
            <button
              onClick={() => handleSubmenuToggle(index, menuType)}
              className={`menu-item group  ${openSubmenu?.type === menuType && openSubmenu?.index === index
                ? "menu-item-active rounded"
                : "menu-item-inactive"
                } cursor-pointer ${!isExpanded && !isHovered
                  ? "lg:justify-center"
                  : "lg:justify-start"
                }`} 
            >
              <span
                className={` ${openSubmenu?.type === menuType && openSubmenu?.index === index
                  ? "menu-item-icon-active"
                  : "menu-item-icon-inactive"
                  }`}
              >
                {nav.icon}
              </span>
              {(isExpanded || isHovered || isMobileOpen) && (
                <span className={`menu-item-text`}>{nav.name}</span>
              )}
              {(isExpanded || isHovered || isMobileOpen) && (
                <ChevronDownIcon
                  className={`ml-auto w-5 h-5 transition-transform duration-200  ${openSubmenu?.type === menuType &&
                    openSubmenu?.index === index
                    ? "rotate-180 text-gray-400"
                    : ""
                    }`}
                />
              )}
            </button>
          ) : (
            nav.path && (
              <Link
                href={nav.path}
                className={`menu-item group ${isActive(nav.path) ? "menu-item-active" : "menu-item-inactive"
                  }`}
              >
                <span
                  className={`${isActive(nav.path)
                    ? "menu-item-icon-active"
                    : "menu-item-icon-inactive"
                    }`}
                >
                  {nav.icon}
                </span>
                {(isExpanded || isHovered || isMobileOpen) && (
                  <span className={`menu-item-text`}>{nav.name}</span>
                )}
              </Link>
            )
          )}
          {nav.subItems && (isExpanded || isHovered || isMobileOpen) && (
            <div
              ref={(el) => {
                subMenuRefs.current[`${menuType}-${index}`] = el;
              }}
              className="overflow-hidden transition-all duration-300"
              style={{
                height:
                  openSubmenu?.type === menuType && openSubmenu?.index === index
                    ? `${subMenuHeight[`${menuType}-${index}`]}px`
                    : "0px",
              }}
            >
              <ul className="mt-2 space-y-1 ml-9">
                {nav.subItems.map((subItem) => (
                  <li key={subItem.name}>
                    <Link
                      href={subItem.path}
                      className={`menu-dropdown-item rounded ${isActive(subItem.path)
                        ? "menu-dropdown-item-active rounded"
                        : "menu-dropdown-item-inactive"
                        }`}
                    >
                      {subItem.name}
                      <span className="flex items-center gap-1 ml-auto">
                        {subItem.new && (
                          <span
                            className={`ml-auto ${isActive(subItem.path)
                              ? "menu-dropdown-badge-active"
                              : "menu-dropdown-badge-inactive"
                              } menu-dropdown-badge `}
                          >
                            new
                          </span>
                        )}
                        {subItem.pro && (
                          <span
                            className={`ml-auto ${isActive(subItem.path)
                              ? "menu-dropdown-badge-active"
                              : "menu-dropdown-badge-inactive"
                              } menu-dropdown-badge `}
                          >
                            pro
                          </span>
                        )}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </li>
      ))}
    </ul>
  );
 
  const [openSubmenu, setOpenSubmenu] = useState<{
    type: "main" | "others";
    index: number;
  } | null>(null);
  const [subMenuHeight, setSubMenuHeight] = useState<Record<string, number>>(
    {}
  );
  const subMenuRefs = useRef<Record<string, HTMLDivElement | null>>({});
 
  const isActive = useCallback((path: string) => path === pathname, [pathname]);
 
  useEffect(() => {
    let submenuMatched = false;
    ["main", "others"].forEach((menuType) => {
      const items = menuType === "main" ? navItems : othersItems;
      items.forEach((nav, index) => {
        if (nav.subItems) {
          nav.subItems.forEach((subItem) => {
            if (isActive(subItem.path)) {
              setOpenSubmenu({
                type: menuType as "main" | "others",
                index,
              });
              submenuMatched = true;
            }
          });
        }
      });
    });

    if (!submenuMatched) {
      setOpenSubmenu(null);
    }
  }, [pathname, isActive]);
 
  useEffect(() => {
    if (openSubmenu !== null) {
      const key = `${openSubmenu.type}-${openSubmenu.index}`;
      if (subMenuRefs.current[key]) {
        setSubMenuHeight((prevHeights) => ({
          ...prevHeights,
          [key]: subMenuRefs.current[key]?.scrollHeight || 0,
        }));
      }
    }
  }, [openSubmenu]);
 
  const handleSubmenuToggle = (index: number, menuType: "main" | "others") => {
    setOpenSubmenu((prevOpenSubmenu) => {
      if (
        prevOpenSubmenu &&
        prevOpenSubmenu.type === menuType &&
        prevOpenSubmenu.index === index
      ) {
        return null;
      }
      return { type: menuType, index };
    });
  };
 
  return (
    <aside
      className={`fixed mt-16 flex flex-col lg:mt-0 top-0 left-0 bg-[#d9d9d9] dark:bg-gray-900 dark:border-gray-800 text-gray-900 h-screen transition-all duration-300 ease-in-out z-50  border-gray-200
        ${isExpanded || isMobileOpen
          ? "w-[260px]"
          : isHovered
            ? "w-[260px]"
            : "w-[80px]"
        }
        ${isMobileOpen ? "translate-x-0" : "-translate-x-full"}
        lg:translate-x-0`}
      onMouseEnter={() => !isExpanded && setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div
        className={`pt-[17px] pb-[16px] pl-5 flex bg-black ${!isExpanded && !isHovered ? "lg:justify-center" : "justify-start"
          }`}
      >
        <Link href="/">
          {isExpanded || isHovered || isMobileOpen ? (
            <>
              <Image
                className="dark:hidden max-h-[31px] px-4"
                src={userRole==="superadmin"? "/images/logo/logo-dark.png" : "/images/logo/logo-seller.png"}
                alt="Logo"
                width={150}
                height={40}
              />
              <Image
                className="hidden max-h-[31px] dark:block px-4"
                 src={userRole==="superadmin"? "/images/logo/logo-dark.png" : "/images/logo/logo-seller.png"}
                alt="Logo"
                width={150}
                height={40}
              />
            </>
          ) : (
            <Image
              src="/images/logo/logo-icon.svg"
              alt="Logo"
              width={32}
              height={32}
            />
          )}
        </Link>
      </div>
      <div className="flex flex-col overflow-y-auto duration-300 ease-linear no-scrollbar px-5">
        <nav className="mb-6">
          <div className="flex flex-col gap-4 mt-4">
            {/* <div>
               {renderMenuItems(navItems, "main")}
              {renderMenuItems(filteredNavItems, "main")}
            </div> */}
            <div>
              {renderMenuItems(filteredNavItems, "main")}
            </div>
 
            <div className="">
              <h2
                className={`text-xs uppercase flex leading-[20px] text-gray-400 ${!isExpanded && !isHovered
                  ? "lg:justify-center"
                  : "justify-start"
                  }`}
              >
                {isExpanded || isHovered || isMobileOpen ? (
                  ""
                ) : (
                  <HorizontaLDots />
                )}
              </h2>
              {/* {renderMenuItems(othersItems, "others")} */}
              {renderMenuItems(filteredOtherItems, "others")}
            </div>
          </div>
        </nav>
      </div>
    </aside>
  );
};
 
export default AppSidebar;
 
 
 