import { Meta } from "@solidjs/meta";
import { Show } from "solid-js";

type Image = readonly [path: string, width: number, height: number, alt: string];
const fallback: Image = ["/og-image.jpg", 1200, 630, "Creative Metal Industries logo"];
const images: Readonly<Record<string, Image>> = {
  "/duplex-2205-plate-supplier-india": ["/img/duplex-2205-flat-products.webp", 640, 640, "Overlapping flat metal sheets with exposed edges"],
  "/ms-flat-bar-supplier-india": ["/img-orig/ms-flat-bar.webp", 500, 371, "Stacked mild steel flat bars for a procurement enquiry"],
  "/ms-beam-ismb-supplier-india": ["/img-orig/ms_beam.webp", 500, 320, "Stacked rolled steel I-sections for a beam enquiry"],
  "/inconel-718-supplier-india": ["/img/Inconel.png", 680, 451, "Metal round bars representing a nickel-alloy product enquiry"],
  "/ss-304-316l-pipe-supplier-india": ["/img/ss_seamless_pipes.jpeg", 274, 184, "Metal pipes prepared for an industrial pipe enquiry"],
  "/ss-sheet-supplier-vadodara": ["/img/SS-Sheets.png", 800, 450, "Stacked stainless steel sheets for a Vadodara quotation"],
  "/carbon-steel-pipe-supplier-india": ["/img/cs_seamless_pipe.png", 500, 375, "Strapped steel pipes with blue end protectors"],
};

export function SocialImage(props: { pathname: string }) {
  const selected = () => images[props.pathname.replace(/\/$/, "")] ?? fallback;
  return <Show when={selected()} keyed>{([path, width, height, alt]) => {
    const url = "https://www.creativemetalind.com" + path;
    return <>
      <Meta property="og:image" content={url} />
      <Meta property="og:image:width" content={String(width)} />
      <Meta property="og:image:height" content={String(height)} />
      <Meta property="og:image:alt" content={alt} />
      <Meta name="twitter:image" content={url} />
      <Meta name="twitter:image:alt" content={alt} />
    </>;
  }}</Show>;
}
