export function WebsitePreview() {
  return (
    <div
      className="website-preview"
      role="img"
      aria-label="Ilustrasi tampilan website personal"
    >
      <div className="website-preview__browser-bar">
        <i />
        <i />
        <i />
        <span>your-name.site</span>
      </div>
      <div className="website-preview__nav">
        <strong>YOUR / NAME</strong>
        <span>Work · About · Contact</span>
      </div>
      <div className="website-preview__body">
        <p>INDEPENDENT CREATIVE</p>
        <p className="website-preview__title">Ruang untuk karya yang layak diingat</p>
        <div className="website-preview__card">
          <span>PERSONAL WEBSITE, WITH DIRECTION</span>
          <strong>Karyamu makin jelas</strong>
        </div>
      </div>
      <div className="website-preview__note">
        <span /> Satu sistem yang utuh
      </div>
    </div>
  );
}
