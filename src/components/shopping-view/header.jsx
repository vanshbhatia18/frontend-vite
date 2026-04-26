import { ChevronRight, LogOut, Menu, Search, ShoppingBag, ShoppingCart, Sparkles, UserCog } from "lucide-react";
import {
  Link,
  useLocation,
  useNavigate,
  useSearchParams,
} from "react-router-dom";
import { Sheet, SheetContent, SheetTrigger } from "../ui/sheet";
import { Button } from "../ui/button";
import { useDispatch, useSelector } from "react-redux";
import {
  shoppingViewCategoryMenuItems,
  shoppingViewHeaderMenuItems,
} from "@/config";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "../ui/dropdown-menu";
import { Avatar, AvatarFallback } from "../ui/avatar";
import { logoutUser } from "@/store/auth-slice";
import UserCartWrapper from "./cart-wrapper";
import { useEffect, useState } from "react";
import { fetchCartItems } from "@/store/shop/cart-slice";
import { Label } from "../ui/label";

function buildSearchParams(filters) {
  return new URLSearchParams(
    Object.entries(filters)
      .map(([key, value]) => `${key}=${encodeURIComponent(value.join(","))}`)
      .join("&")
  );
}

function MenuItems({ isMobile = false }) {
  const navigate = useNavigate();
  const location = useLocation();
  const [, setSearchParams] = useSearchParams();

  function handleNavigate(getCurrentMenuItem, filters = null) {
    sessionStorage.removeItem("filters");
    const currentFilter = filters
      ? Object.entries(filters).reduce((acc, [key, value]) => {
        acc[key] = Array.isArray(value) ? value : [value];
        return acc;
      }, {})
      : getCurrentMenuItem.id !== "home" &&
          getCurrentMenuItem.id !== "products" &&
          getCurrentMenuItem.id !== "search"
        ? {
            category: [getCurrentMenuItem.id],
          }
        : null;

    if (currentFilter) {
      sessionStorage.setItem("filters", JSON.stringify(currentFilter));
    }

    if (location.pathname.includes("listing")) {
      if (currentFilter || getCurrentMenuItem.id === "products") {
        setSearchParams(currentFilter ? buildSearchParams(currentFilter) : new URLSearchParams());
        return;
      }

      navigate(getCurrentMenuItem.path);
      return;
    }

    navigate(
      currentFilter
        ? `${getCurrentMenuItem.path}?${buildSearchParams(currentFilter).toString()}`
        : getCurrentMenuItem.path
    );
  }

  function handleSubcategoryNavigate(menuItem, link) {
    handleNavigate(menuItem, link.filters);
  }

  if (isMobile) {
    return (
      <nav className="flex flex-col gap-2 lg:mb-0 lg:flex-row lg:items-center lg:gap-1">
        {shoppingViewHeaderMenuItems.map((menuItem) => {
          const categoryMenu = shoppingViewCategoryMenuItems[menuItem.id];

          return (
            <div key={menuItem.id} className="rounded-2xl border border-slate-100 bg-white/70">
              <Label
                onClick={() => handleNavigate(menuItem)}
                className="flex cursor-pointer items-center justify-between px-4 py-3 text-sm font-bold capitalize text-slate-800"
              >
                {menuItem.label}
                {categoryMenu ? <ChevronRight className="h-4 w-4 text-slate-400" /> : null}
              </Label>
              {categoryMenu ? (
                <div className="grid gap-4 border-t border-slate-100 px-4 py-3">
                  {categoryMenu.sections.map((section) => (
                    <div key={section.title}>
                      <p className="text-xs font-black uppercase tracking-[0.2em] text-slate-400">
                        {section.title}
                      </p>
                      <div className="mt-2 grid gap-2">
                        {section.links.map((link) => (
                          <button
                            key={link.label}
                            type="button"
                            onClick={() => handleSubcategoryNavigate(menuItem, link)}
                            className="text-left text-sm font-semibold text-slate-600"
                          >
                            {link.label}
                          </button>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              ) : null}
            </div>
          );
        })}
      </nav>
    );
  }

  return (
    <nav className="flex flex-col gap-2 lg:mb-0 lg:flex-row lg:items-center lg:gap-1">
      {shoppingViewHeaderMenuItems.map((menuItem) => {
        const categoryMenu = shoppingViewCategoryMenuItems[menuItem.id];
        const flyoutAlignment =
          categoryMenu?.align === "right"
            ? "right-0"
            : "left-1/2 -translate-x-1/2";

        return (
          <div
            key={menuItem.id}
            className="group relative"
          >
            <Label
              onClick={() => handleNavigate(menuItem)}
              className="cursor-pointer rounded-full px-4 py-2 text-sm font-semibold capitalize text-slate-700 transition hover:bg-slate-100 hover:text-slate-950"
            >
              {menuItem.label}
            </Label>
            {categoryMenu ? (
              <div
                className={`invisible absolute ${flyoutAlignment} top-full z-50 w-[680px] pt-3 opacity-0 transition-all duration-200 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100`}
              >
                <div className="rounded-[2rem] border border-white/80 bg-white p-6 shadow-2xl shadow-slate-900/15">
                  <div className="grid grid-cols-[0.8fr_1.2fr] gap-6">
                    <button
                      type="button"
                      onClick={() => handleNavigate(menuItem)}
                      className="rounded-3xl bg-slate-950 p-5 text-left text-white transition hover:-translate-y-0.5 hover:shadow-xl hover:shadow-slate-900/20"
                    >
                      <span className="text-xs font-bold uppercase tracking-[0.25em] text-blue-200">
                        Shop by category
                      </span>
                      <span className="mt-3 block text-3xl font-black">{menuItem.label}</span>
                      <span className="mt-3 block text-sm font-medium text-slate-300">
                        {categoryMenu.highlight}
                      </span>
                    </button>
                    <div className="grid grid-cols-2 gap-5">
                      {categoryMenu.sections.map((section) => (
                        <div key={section.title}>
                          <p className="px-2 text-xs font-black uppercase tracking-[0.25em] text-slate-400">
                            {section.title}
                          </p>
                          <div className="mt-3 grid gap-1">
                            {section.links.map((link) => (
                              <button
                                key={link.label}
                                type="button"
                                onClick={() => handleSubcategoryNavigate(menuItem, link)}
                                className="rounded-2xl px-3 py-2 text-left text-sm font-bold text-slate-700 transition hover:bg-blue-50 hover:text-blue-700"
                              >
                                {link.label}
                              </button>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ) : null}
          </div>
        );
      })}
    </nav>
  );
}

function HeaderRightContent() {
  const { user } = useSelector((state) => state.auth);

  const { cartItems } = useSelector((state) => state.shopCart);
  const [openCartSheet, setOpenCartSheet] = useState(false);
  const navigate = useNavigate();
  const dispatch = useDispatch();

  function handleLogout() {
    dispatch(logoutUser());
  }

  useEffect(() => {
    if (user?._id) {
      dispatch(fetchCartItems(user._id));
    }
  }, [dispatch, user?._id]);



  return (
    <div className="flex flex-col gap-3 lg:flex-row lg:items-center">
      <Button
        onClick={() => navigate("/shop/search")}
        variant="outline"
        className="justify-start gap-2 rounded-full border-slate-200 bg-white/80 px-4 text-slate-700 shadow-sm backdrop-blur hover:bg-slate-100 lg:w-auto"
      >
        <Search className="h-4 w-4" />
        Search
      </Button>
      <Sheet open={openCartSheet} onOpenChange={() => setOpenCartSheet(false)}>
        <Button
          onClick={() => setOpenCartSheet(true)}
          variant="outline"
          size="icon"
          className="relative rounded-full border-slate-200 bg-white/80 text-slate-800 shadow-sm backdrop-blur hover:bg-slate-100"
        >
          <ShoppingCart className="h-5 w-5" />
          <span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-slate-950 px-1 text-xs font-bold text-white">
            {cartItems?.items?.length || 0}
          </span>
          <span className="sr-only text-white">User cart</span>
        </Button>
        <UserCartWrapper
          setOpenCartSheet={setOpenCartSheet}
          cartItems={
            cartItems && cartItems.items && cartItems.items.length > 0
              ? cartItems.items
              : []
          }
        />
      </Sheet>

      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Avatar className="cursor-pointer border border-slate-200 bg-white shadow-sm">
            <AvatarFallback className="bg-gradient-to-br from-slate-950 to-slate-700 text-white font-extrabold">
              {user?.username?.[0]?.toUpperCase()}
            </AvatarFallback>
          </Avatar>
        </DropdownMenuTrigger>
        <DropdownMenuContent side="right" className="w-56">
          <DropdownMenuLabel>Logged in as {user?.username}</DropdownMenuLabel>
          <DropdownMenuSeparator />
          <DropdownMenuItem onClick={() => navigate("/shop/account")}>
            <UserCog className="mr-2 h-4 w-4" />
            Account
          </DropdownMenuItem>
          <DropdownMenuSeparator />
          <DropdownMenuItem onClick={handleLogout}>
            <LogOut className="mr-2 h-4 w-4" />
            Logout
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  );
}

function ShoppingHeader() {
  return (
    <header className="sticky top-0 z-40 w-full border-b border-white/60 bg-white/85 shadow-sm backdrop-blur-xl">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 md:px-6">
        <Link to="/shop/home" className="flex items-center gap-3">
          <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-slate-950 text-white shadow-lg shadow-slate-900/20">
            <ShoppingBag className="h-5 w-5" />
          </span>
          <span className="flex flex-col leading-none">
            <span className="text-lg font-black tracking-tight text-slate-950">Shop Now</span>
            <span className="mt-1 flex items-center gap-1 text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">
              <Sparkles className="h-3 w-3" />
              Premium
            </span>
          </span>
        </Link>
        <Sheet>
          <SheetTrigger asChild>
            <Button variant="outline" size="icon" className="rounded-full lg:hidden">
              <Menu className="h-6 w-6" />
              <span className="sr-only">Toggle header menu</span>
            </Button>
          </SheetTrigger>
          <SheetContent side="left" className="w-full max-w-xs bg-white/95">
            <MenuItems isMobile />
            <HeaderRightContent />
          </SheetContent>
        </Sheet>
        <div className="hidden lg:block">
          <MenuItems />
        </div>

        <div className="hidden lg:block">
          <HeaderRightContent />
        </div>
      </div>
    </header>
  );
}

export default ShoppingHeader;
