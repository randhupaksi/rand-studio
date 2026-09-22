import { cn } from "@/lib/utils";

export function ProductPreview({ compact = false }: { compact?: boolean }) {
  return (
    <div
      className={cn("product-preview", compact && "is-compact")}
      role="img"
      aria-label="Stylized preview of the RandFolio product"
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
        <p className="preview-title">A home for work worth remembering</p>
        <div className="preview-card">
          <span>THE RANDFOLIO METHOD</span>
          <strong>Your work, made clear</strong>
        </div>
      </div>
      <div className="preview-note">
        <span /> One coherent system
      </div>
    </div>
  );
}
