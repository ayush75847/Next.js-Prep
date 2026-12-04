import ImageSlider from "../components/ImageSlider";
// import { clientFunction } from "../utils/client-utils";

export default function Page() {
  // const res= clientFunction();
  return (
    <main style={{ width: "600px", margin: "50px auto" }}>
      <h1>Image Slider</h1>
      <ImageSlider />
    </main>
  );
}
