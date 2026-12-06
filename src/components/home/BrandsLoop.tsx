import { LogoLoop } from "@/components/reactbits/LogoLoop";
import { LogoMark } from "@/components/site/Logo";

const brands = ["Apple", "Samsung", "PlayStation", "Xbox", "Nintendo", "Tecno", "Infinix", "Xiaomi", "Huawei", "Google Pixel", "HP", "Dell", "Lenovo"];

export function BrandsLoop() {
  return (
    <section aria-label="Marques réparées" className="border-y border-line/80 bg-paper py-7">
      <div className="container-x flex flex-col items-center gap-5 md:flex-row">
        <p className="shrink-0 text-sm text-muted md:w-56">Nous réparons toutes les marques, dont&nbsp;:</p>
        <LogoLoop
          className="w-full"
          duration={45}
          items={brands.map((b) => (
            <span key={b} className="flex items-center gap-10 text-2xl tracking-tight text-ink-2/80 sm:gap-20">
              {b}
              <LogoMark className="size-3.5 opacity-40 grayscale" />
            </span>
          ))}
        />
      </div>
    </section>
  );
}
