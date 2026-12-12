/** Small spot illustrations drawn on the same grid as the wordmark. */
const art = {
  map: (
    <>
      <path
        fill="#cf8249"
        d="M0 4h2V3h3v1h3v1h2V4h3V3h3v11h-3v1h-3v1H8v-1H5v-1H3v1H0Z"
      />
      <path fill="#ffe5a0" d="M0 3h2V2h3v10H3v1H0zm10 0h3V2h3v10h-3v1h-3Z" />
      <path fill="#efb669" d="M5 2h2v1h3v10H8v-1H5Z" />
      <path fill="#71ab87" d="M0 3h2V2h2v3H3v1H0zm12 7h1V9h3v3h-3v1h-1Z" />
      <path fill="#9c513a" d="M2 9h2v1H2zm3-1h2v1H5zm3 1h1v1H8zm2-2h1v1h-1Z" />
      <path fill="#ff6547" d="M10 0h4v1h1v3h-1v1h-1v1h-1v1h-1V5h-1V4H9V1h1Z" />
      <path fill="#fff2ca" d="M11 1h2v2h-2z" />
    </>
  ),
  gear: (
    <>
      <path
        fill="#6696df"
        d="M6 0h4v2h2V1h2v1h1v2h-1v2h2v4h-2v2h1v2h-1v1h-2v-1h-2v2H6v-2H4v1H2v-1H1v-2h1v-2H0V6h2V4H1V2h1V1h2v1h2Z"
      />
      <path
        fill="#a5e7fa"
        d="M6 0h4v2H6zM2 2h2v2H2zm10 0h2v2h-2zM0 6h2v2H0zm6-2h4v1h1v1h1v4h-1v1h-1v1H6v-1H5v-1H4V6h1V5h1z"
      />
      <path fill="#28365e" d="M6 6h4v4H6z" />
    </>
  ),
  flame: (
    <>
      <path
        fill="#f54b32"
        d="M7 0h2v2h2v2h1v3h1V5h1v2h1v6h-2v2h-2v1H5v-1H3v-2H1V9h1V7h1V5h1v3h1V6h1V4h1z"
      />
      <path
        fill="#ff992b"
        d="M8 3h1v2h1v2h1v3h1V9h1v4h-2v2H5v-1H4v-1H3v-3h2v1h1V8h1V6h1z"
      />
      <path fill="#ffe474" d="M8 8h1v2h1v2h1v2h-1v1H6v-1H5v-2h2v-2h1z" />
      <path fill="#ffac48" d="M2 2h1v2H2zm11-1h1v2h-1z" />
    </>
  ),
  gem: (
    <>
      <path
        fill="#9876fc"
        d="M4 2h8v2h2v2h2v3h-2v2h-2v2h-2v2H6v-2H4v-2H2V9H0V6h2V4h2z"
      />
      <path fill="#603cbb" d="M9 8h7v1h-2v2h-2v2h-2v2H8z" />
      <path fill="#d3c4ff" d="M4 2h8v2H7v2H5v2H0V6h2V4h2z" />
      <path fill="#fff" d="M4 4h2v2H4zm5 2h2v2H9z" />
    </>
  ),
  chest: (
    <>
      <path fill="#ba653f" d="M2 2h12v1h1v1h1v10H0V4h1V3h1z" />
      <path fill="#773b37" d="M0 7h16v5H0z" />
      <path
        fill="#ffbf50"
        d="M2 2h12v1H2zM1 4h2v9H1zm12 0h2v9h-2zM0 7h16v1H0zm6-1h4v5H6zM0 13h16v1H0z"
      />
      <path fill="#ffea95" d="M1 3h2v2H1zm5 3h4v1H6z" />
      <path fill="#482536" d="M7 8h2v2H7z" />
    </>
  ),
  flag: (
    <>
      <path fill="#aaaecb" d="M2 1h2v14H2z" />
      <path fill="#ff694d" d="M4 2h7v1h4v1h-1v2h-1v1h1v1h1v2H9V9H4z" />
      <path fill="#bd4149" d="M9 4h2v5H9z" />
      <path fill="#ffd777" d="M2 0h2v2H2zM1 14h5v1H1z" />
    </>
  ),
  spark: (
    <path
      fill="currentColor"
      d="M5 1h2v3h1v2h2v1h2v2h-2v1H8v2H7v3H5v-3H4v-2H2V9H0V7h2V6h2V4h1zm8-1h1v2h2v1h-2v2h-1V3h-2V2h2zm0 11h1v1h1v1h-1v1h-1v-1h-1v-1h1z"
    />
  ),
};
export function PixelIcon({ name }: { name: keyof typeof art }) {
  return (
    <svg
      viewBox="0 0 16 16"
      width="28"
      height="28"
      shapeRendering="crispEdges"
      aria-hidden="true"
    >
      {art[name]}
    </svg>
  );
}
