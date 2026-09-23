import { cn } from "@/lib/utils";

export function ProductPreview({ compact = false }: { compact?: boolean }) {
  return (
    <div
      className={cn("product-preview", compact && "is-compact")}
      role="img"
      aria-label="Preview bergaya dari produk RandFolio"
    >
      <div className="browser-bar">
        <i />
        <i />
        <i />
        <span>randfolio.site/your-name</span>
      </div>
      <div className="preview-nav">
        <strong>YOUR / NAME</strong>
        <span>Work · About · Contact</span>
      </div>
      <div className="preview-body">
        <p>INDEPENDENT CREATIVE</p>
        <p className="preview-title">Ruang untuk karya yang layak diingat</p>
        <div className="preview-card">
          <span>THE RANDFOLIO METHOD</span>
          <strong>Karyamu makin jelas</strong>
        </div>
      </div>
      <div className="preview-note">
        <span /> Satu sistem yang utuh
      </div>
    </div>
  );
}
