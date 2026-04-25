import ProductImageUpload from "@/components/admin-view/image-upload";
import { Button } from "@/components/ui/button";
import { addFeatureImage, getFeatureImages } from "@/store/common-slice";
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";

function AdminDashboard() {
  const [imageFile, setImageFile] = useState(null);
  const [uploadedImageUrl, setUploadedImageUrl] = useState("");
  const [imageLoadingState, setImageLoadingState] = useState(false);
  const dispatch = useDispatch();
  const { featureImageList } = useSelector((state) => state.commonFeature);

  

  function handleUploadFeatureImage() {
    dispatch(addFeatureImage(uploadedImageUrl)).then((data) => {
      if (data?.payload?.success) {
        dispatch(getFeatureImages());
        setImageFile(null);
        setUploadedImageUrl("");
      }
    });
  }

  useEffect(() => {
    dispatch(getFeatureImages());
  }, [dispatch]);

  

  return (
    <div className="space-y-8">
      <div className="rounded-[2rem] border border-white/70 bg-white/90 p-6 shadow-xl shadow-slate-200/70 backdrop-blur">
        <div className="mb-6">
          <p className="text-xs font-bold uppercase tracking-[0.3em] text-blue-600">
            Storefront
          </p>
          <h1 className="mt-2 text-3xl font-black tracking-tight text-slate-950">
            Feature image manager
          </h1>
          <p className="mt-2 text-sm text-slate-500">
            Upload polished hero imagery that appears on the shopping homepage.
          </p>
        </div>
        <ProductImageUpload
          imageFile={imageFile}
          setImageFile={setImageFile}
          uploadedImageUrl={uploadedImageUrl}
          setUploadedImageUrl={setUploadedImageUrl}
          setImageLoadingState={setImageLoadingState}
          imageLoadingState={imageLoadingState}
          isCustomStyling={true}
        />
        <Button
          onClick={handleUploadFeatureImage}
          className="mt-5 w-full rounded-full bg-slate-950 shadow-lg shadow-slate-950/20 hover:bg-slate-800"
          disabled={!uploadedImageUrl || imageLoadingState}
        >
          Upload feature image
        </Button>
      </div>
      <div className="grid gap-5 md:grid-cols-2">
        {featureImageList && featureImageList.length > 0
          ? featureImageList.map((featureImgItem) => (
              <div
                className="group relative overflow-hidden rounded-[1.5rem] border border-white/70 bg-white shadow-xl shadow-slate-200/70"
                key={featureImgItem._id || featureImgItem.image}
              >
                <img
                  src={featureImgItem.image}
                  alt="Featured product"
                  className="h-[280px] w-full object-cover transition duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/80 to-transparent p-5">
                  <p className="text-sm font-semibold text-white">Homepage hero</p>
                </div>
              </div>
            ))
          : null}
      </div>
    </div>
  );
}

export default AdminDashboard;
