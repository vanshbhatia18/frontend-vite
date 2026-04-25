import { Button } from "@/components/ui/button";
import shirtIcon from "../../assets/icons/shirt-icon.png"
import womenIcon from "../../assets/icons/women.png"
import kidIcon from "../../assets/icons/kid.png"
import nikeIcon from "../../assets/icons/nike.png"
import accessoriesIcon from "../../assets/icons/accessories.png"
import footwearIcon from "../../assets/icons/footwear.png"
import addidasIcon from "../../assets/icons/addidas.png"
import levisIcon from "../../assets/icons/levis.png"
import pumaIcon from "../../assets/icons/puma.png"
import zaraIcon from "../../assets/icons/zara.png"
import hmIcon from "../../assets/icons/h&m.png"
import banner1 from "../../assets/banner1.jpg";
import banner2 from "../../assets/banner2.jpg";
import banner3 from "../../assets/banner3.jpg";

import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination, Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";
import { ArrowRightIcon, ChevronLeftIcon, ChevronRightIcon, SparklesIcon } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  fetchAllFilteredProducts,
  fetchProductDetails,
} from "@/store/shop/products-slice";
import ShoppingProductTile from "@/components/shopping-view/product-tile";
import { useNavigate } from "react-router-dom";
import { addToCart, fetchCartItems } from "@/store/shop/cart-slice";
import { useToast } from "@/components/ui/use-toast";
import ProductDetailsDialog from "@/components/shopping-view/product-details";
import { getFeatureImages } from "@/store/common-slice";

const categories = [
  { id: "men", label: "Men", icon: shirtIcon },
  { id: "women", label: "Women", icon: womenIcon },
  { id: "kids", label: "Kids", icon: kidIcon },
  { id: "accessories", label: "Accessories", icon: accessoriesIcon },
  { id: "footwear", label: "Footwear", icon: footwearIcon },
];

const brandsWithIcon = [
  { id: "nike", label: "Nike", icon: nikeIcon },
  { id: "adidas", label: "Adidas", icon: addidasIcon },
  { id: "puma", label: "Puma", icon: pumaIcon },
  { id: "levi", label: "Levi's", icon: levisIcon },
  { id: "zara", label: "Zara", icon: zaraIcon },
  { id: "h&m", label: "H&M", icon: hmIcon },
];

function ShoppingHome() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const { productList, productDetails } = useSelector((state) => state.shopProducts);
  const { featureImageList } = useSelector((state) => state.commonFeature);

  const [openDetailsDialog, setOpenDetailsDialog] = useState(false);

  const { user } = useSelector((state) => state.auth);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { toast } = useToast();

  function handleNavigateToListingPage(getCurrentItem, section) {
    sessionStorage.removeItem("filters");
    const currentFilter = {
      [section]: [getCurrentItem.id],
    };

    sessionStorage.setItem("filters", JSON.stringify(currentFilter));
    navigate(`/shop/listing`);
  }

  function handleGetProductDetails(getCurrentProductId) {
    dispatch(fetchProductDetails(getCurrentProductId));
  }

  function handleAddtoCart(getCurrentProductId) {
    dispatch(
      addToCart({
        userId: user?._id,
        productId: getCurrentProductId,
        quantity: 1,
      })
    ).then((data) => {
      if (data?.payload?.success) {
        dispatch(fetchCartItems(user?._id));
        toast({
          title: "Product is added to cart",
        });
      }
    });
  }

  useEffect(() => {
    if (productDetails !== null) setOpenDetailsDialog(true);
  }, [productDetails]);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prevSlide) =>
        (prevSlide + 1) % featureImageList.length
      );
    }, 15000);
    return () => clearInterval(timer);
  }, [featureImageList]);

  useEffect(() => {
    dispatch(
      fetchAllFilteredProducts({
        filterParams: {},
        sortParams: "price-lowtohigh",
      })
    );
  }, [dispatch]);

  useEffect(() => {
    dispatch(getFeatureImages());
  }, [dispatch]);

  return (
    <div className="flex min-h-screen flex-col">
      <section className="relative overflow-hidden px-4 py-6 sm:px-6 lg:px-8">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top_left,_rgba(15,23,42,0.12),_transparent_32%),radial-gradient(circle_at_bottom_right,_rgba(244,63,94,0.12),_transparent_28%)]" />
        <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          <div className="space-y-7 py-8 lg:py-16">
            <div className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white/80 px-4 py-2 text-sm font-semibold text-slate-700 shadow-sm backdrop-blur">
              <SparklesIcon className="h-4 w-4 text-rose-500" />
              New season essentials are live
            </div>
            <div className="space-y-4">
              <h1 className="text-4xl font-black tracking-tight text-slate-950 sm:text-5xl lg:text-6xl">
                Build a sharper wardrobe with everyday premium picks.
              </h1>
              <p className="max-w-xl text-base leading-8 text-slate-600 sm:text-lg">
                Discover curated fashion, clean silhouettes, and best-selling brands in one polished shopping experience.
              </p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row">
              <Button
                onClick={() => navigate("/shop/listing")}
                className="h-12 rounded-full bg-slate-950 px-7 text-base font-semibold text-white shadow-xl shadow-slate-900/20 hover:bg-slate-800"
              >
                Shop collection
                <ArrowRightIcon className="ml-2 h-4 w-4" />
              </Button>
              <Button
                variant="outline"
                onClick={() => navigate("/shop/search")}
                className="h-12 rounded-full border-slate-300 bg-white/80 px-7 text-base font-semibold text-slate-900 backdrop-blur hover:bg-white"
              >
                Search products
              </Button>
            </div>
            <div className="grid max-w-lg grid-cols-3 gap-3">
              {[
                ["50+", "Curated styles"],
                ["24h", "Fast checkout"],
                ["Top", "Brand edits"],
              ].map(([value, label]) => (
                <div key={label} className="rounded-2xl border border-white/70 bg-white/70 p-4 shadow-sm backdrop-blur">
                  <p className="text-2xl font-black text-slate-950">{value}</p>
                  <p className="text-xs font-medium text-slate-500">{label}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="relative h-[360px] overflow-hidden rounded-[2rem] border border-white/70 bg-white shadow-2xl shadow-slate-900/15 sm:h-[460px] lg:h-[560px]">
        <Swiper
          modules={[Autoplay, Pagination, Navigation]}
          spaceBetween={30}
          centeredSlides={true}
          autoplay={{ delay: 3000, disableOnInteraction: false }}
          pagination={{ clickable: true }}
          navigation={true}
          loop={true}
        >
          <SwiperSlide><img src={banner1} alt="Seasonal fashion banner" className="h-[360px] w-full object-cover sm:h-[460px] lg:h-[560px]" /></SwiperSlide>
          <SwiperSlide><img src={banner2} alt="Curated style banner" className="h-[360px] w-full object-cover sm:h-[460px] lg:h-[560px]" /></SwiperSlide>
          <SwiperSlide><img src={banner3} alt="Premium shopping banner" className="h-[360px] w-full object-cover sm:h-[460px] lg:h-[560px]" /></SwiperSlide>
        </Swiper>
        {featureImageList && featureImageList.length > 0
          ? featureImageList.map((slide, index) => (
            <img
              src={slide?.image}
              key={index}
              className={`${index === currentSlide ? "opacity-100" : "opacity-0"
                } absolute left-0 top-0 h-full w-full object-cover transition-opacity duration-1000`}
              alt={`Featured Slide ${index + 1}`}
            />
          ))
          : null}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/80 to-transparent p-8">
          <p className="max-w-md text-2xl font-black text-white">Elevated looks for every plan on your calendar.</p>
        </div>
        <Button
          variant="outline"
          size="icon"
          onClick={() =>
            setCurrentSlide(
              (prevSlide) =>
              featureImageList.length > 0
                ? (prevSlide - 1 + featureImageList.length) %
                  featureImageList.length
                : prevSlide
            )
          }
          className="absolute left-4 top-1/2 -translate-y-1/2 rounded-full border-white/40 bg-white/80 shadow-lg backdrop-blur hover:bg-white"
        >
          <ChevronLeftIcon className="w-4 h-4" />
        </Button>
        <Button
          variant="outline"
          size="icon"
          onClick={() =>
            setCurrentSlide(
              (prevSlide) =>
                featureImageList.length > 0
                  ? (prevSlide + 1) % featureImageList.length
                  : prevSlide
            )
          }
          className="absolute right-4 top-1/2 -translate-y-1/2 rounded-full border-white/40 bg-white/80 shadow-lg backdrop-blur hover:bg-white"
        >
          <ChevronRightIcon className="w-4 h-4" />
        </Button>
          </div>
        </div>
      </section>

      <section className="px-4 py-12 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="mb-8 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <div>
              <p className="text-sm font-bold uppercase tracking-[0.24em] text-rose-500">Explore edits</p>
              <h2 className="mt-2 text-3xl font-black tracking-tight text-slate-950">Shop by category</h2>
            </div>
            <p className="max-w-lg text-sm text-slate-500">Jump into the collections customers browse most often.</p>
          </div>

          <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-5">
            {categories.map((categoryItem) => (
              <Card
                key={categoryItem.id}
                onClick={() =>
                  handleNavigateToListingPage(categoryItem, "category")
                }
                className="group cursor-pointer overflow-hidden rounded-3xl border-white/70 bg-white/85 shadow-sm backdrop-blur transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl hover:shadow-slate-900/10"
              >
                <CardContent className="flex min-h-40 flex-col items-center justify-center p-6">
                  <div className="mb-4 rounded-2xl bg-slate-100 p-4 transition-transform duration-300 group-hover:scale-110">
                    <img src={categoryItem.icon} alt={categoryItem.label} className="h-14 w-14 object-contain" />
                  </div>
                  <span className="font-bold text-slate-950">{categoryItem.label}</span>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="px-4 py-12 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl rounded-[2rem] border border-white/70 bg-slate-950 p-6 shadow-2xl shadow-slate-900/10 sm:p-8">
          <div className="mb-8 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <div>
              <p className="text-sm font-bold uppercase tracking-[0.24em] text-rose-300">Designer lane</p>
              <h2 className="mt-2 text-3xl font-black tracking-tight text-white">Shop by brand</h2>
            </div>
            <p className="max-w-lg text-sm text-slate-300">Your favorite labels, organized for faster browsing.</p>
          </div>

          <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-6">
            {brandsWithIcon.map((brandItem) => (
              <Card
                key={brandItem.id}
                onClick={() => handleNavigateToListingPage(brandItem, "brand")}
                className="group cursor-pointer border-white/10 bg-white/10 text-white shadow-none backdrop-blur transition-all duration-300 hover:-translate-y-1 hover:bg-white hover:text-slate-950"
              >
                <CardContent className="flex min-h-36 flex-col items-center justify-center p-6">
                  <img src={brandItem.icon} alt={brandItem.label} className="mb-4 h-12 w-12 object-contain transition-transform duration-300 group-hover:scale-110" />
                  <span className="font-bold">{brandItem.label}</span>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="px-4 py-12 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="mb-8 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <div>
              <p className="text-sm font-bold uppercase tracking-[0.24em] text-rose-500">Best picks</p>
              <h2 className="mt-2 text-3xl font-black tracking-tight text-slate-950">Featured products</h2>
            </div>
            <Button variant="outline" className="rounded-full bg-white" onClick={() => navigate("/shop/listing")}>
              View all products
              <ArrowRightIcon className="ml-2 h-4 w-4" />
            </Button>
          </div>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
            {productList && productList.length > 0
              ? productList.map((productItem) => (
                <ShoppingProductTile
                  key={productItem._id}
                  handleGetProductDetails={handleGetProductDetails}
                  product={productItem}
                  handleAddtoCart={handleAddtoCart}
                />
              ))
              : null}
          </div>
        </div>
      </section>
      <ProductDetailsDialog
        open={openDetailsDialog}
        setOpen={setOpenDetailsDialog}
        productDetails={productDetails}
      />
    </div>
  );
}

export default ShoppingHome;
