import React from "react";
import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";

// Icons
import HomeActive from "../../../public/assets/icons/sidebaricon1.png";
import HomeInactive from "../../../public/assets/icons/home1.png";
import cms1 from "../../../public/assets/icons/cms1.svg";
import cms from "../../../public/assets/icons/cmsicon2.png";
import wallet from "../../../public/assets/icons/payment.png";
import setting from "../../../public/assets/icons/setting.png";
import logout from "../../../public/assets/icons/logout.svg";

// Define types
type SidebarItem = {
  name: string;
  path: string;
  activeIcon?: any;
  inactiveIcon?: any;
};

type SidebarSection = {
  section: string;
  items: SidebarItem[];
};

const Sidebar = () => {
  const pathname = usePathname();
  const router = useRouter();

  const handleLogout = async () => {
    router.push("/dashboard/logout");
  };

  const handleNavigate = (path: string, itemName: string) => {
    if (itemName === "Logout") {
      handleLogout();
    } else {
      router.push(path);
    }
  };

  // Helper to check active state
  const isItemActive = (item: SidebarItem): boolean => {
    if (item.path === "/dashboard") {
      return pathname === "/dashboard";
    }
    return pathname === item.path || pathname.startsWith(item.path + "/");
  };

  const SidebarMenuItems: SidebarSection[] = [
    {
      section: "",
      items: [
        {
          name: "Dashboard",
          path: "/dashboard",
          activeIcon: HomeActive,
          inactiveIcon: HomeInactive,
        },
        {
          name: "CMS",
          path: "/dashboard/CMS",
          activeIcon: cms1,
          inactiveIcon: cms,
        },
        {
          name: "Payment",
          path: "/dashboard/payment",
          activeIcon: wallet,
          inactiveIcon: wallet,
        },
      ],
    },
    {
      section: "PREFERENCE",
      items: [
        {
          name: "Setting",
          path: "/dashboard/setting",
          activeIcon: setting,
          inactiveIcon: setting,
        },
        {
          name: "Logout",
          path: "/dashboard/logout",
          activeIcon: logout,
          inactiveIcon: logout,
        },
      ],
    },
  ];

  return (
    <aside className="fixed left-0 top-0 z-50 h-full w-60 p-5 rgba-col shadow-xl transition-all duration-300 rounded-[20px] ">
      <div className="flex flex-col justify-between h-full">
        {/* Top Section (Logo + Main Menu Items) */}
        <div>
          {/* Logo */}
          <div className="flex flex-col justify-center items-center gap-4 my-6">
            <Image
              src="/assets/dashboard/logo.png"
              priority
              alt="Logo"
              width={197}
              height={64}
            />
            <div className="w-[180px] h-[1px] line bg-white rounded"></div>
          </div>

          {/* Top Menu Items */}
          {SidebarMenuItems.filter((section) => section.section === "").map(
            (section) => (
              <div key={section.section} className="mb-4">
                {section.items.map((item) => {
                  const isActive = isItemActive(item);
                  return (
                    <button
                      key={item.path}
                      onClick={() => handleNavigate(item.path, item.name)}
                      className={`flex items-center gap-2 w-full text-[14px] font-[roboto] py-[10px] px-4 rounded-[12px] transition-all duration-200 mt-3 hover:cursor-pointer ${
                        isActive ? "bg-[#5861C3] text-white" : "text-white"
                      }`}
                    >
                      {item.activeIcon && item.inactiveIcon && (
                        <Image
                          src={isActive ? item.activeIcon : item.inactiveIcon}
                          alt={`${item.name} icon`}
                          width={25}
                          height={25}
                          className="mr-2"
                        />
                      )}
                      {item.name}
                    </button>
                  );
                })}
              </div>
            )
          )}
        </div>

        {/* Bottom Section (Preferences) */}
        <div>
          {SidebarMenuItems.filter(
            (section) => section.section === "PREFERENCE"
          ).map((section) => (
            <div key={section.section}>
              {section.items.map((item) => {
                const isActive = isItemActive(item);
                return (
                  <button
                    key={item.path}
                    onClick={() => handleNavigate(item.path, item.name)}
                    className={`flex items-center gap-2 w-full text-[14px] font-[roboto] py-[10px] px-4 rounded-[12px] transition-all duration-200 mt-3 hover:cursor-pointer ${
                      isActive ? "bg-[#5861C3] text-white" : "text-white"
                    }`}
                  >
                    {item.activeIcon && item.inactiveIcon && (
                      <Image
                        src={isActive ? item.activeIcon : item.inactiveIcon}
                        alt={`${item.name} icon`}
                        width={25}
                        height={25}
                        className="mr-2"
                      />
                    )}
                    {item.name}
                  </button>
                );
              })}
              <div className="w-[180px] h-[1px] line bg-white rounded mt-10"></div>
            </div>
          ))}
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
