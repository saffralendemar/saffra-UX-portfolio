/**
 * Media — an exported Figma image whose file includes the layer's drop shadow.
 * `box` is the layer's size in Figma (px at 1x); `bleed` is how far the shadow reaches past it
 * on each side [top, right, bottom, left]. The image is drawn at its full size and pulled back
 * by the bleed, so the visible layer lines up with the Figma layout and the shadow overflows.
 * Everything scales with the container: sizes are converted to percentages of `box.width`.
 */
export default function Media({ src, alt, box, bleed = [0, 0, 0, 0], className, loading = 'lazy' }) {
  const [top, right, bottom, left] = bleed;
  const pct = (value) => `${(value / box.width) * 100}%`;
  const width = box.width + left + right;
  const height = box.height + top + bottom;
  return (
    <span className={className} style={{ display: 'block', width: '100%', maxWidth: box.width }}>
      <img
        src={src}
        alt={alt}
        width={width * 2}
        height={height * 2}
        loading={loading}
        decoding="async"
        style={{
          display: 'block',
          width: `calc(100% + ${pct(left + right)})`,
          maxWidth: 'none',
          height: 'auto',
          // Vertical margins in % are relative to the container width too, so these stay in proportion.
          margin: `-${pct(top)} -${pct(right)} -${pct(bottom)} -${pct(left)}`,
        }}
      />
    </span>
  );
}
