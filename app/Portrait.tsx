// Keep the source photograph intact. Trace the silhouette in the photo's own coordinates.
export function Portrait() {
  return (
    <svg className="portrait" viewBox="0 0 560 500" role="img" aria-label="Portrait of Nithin Polavarapu">
      <defs>
        <clipPath id="silhouette">
          <path transform="translate(49 -8) scale(.4863)" d="
            M0 1024 V837 Q24 752 50 737 Q170 690 330 634 L370 573 L369 536
            Q346 506 337 465 Q320 465 317 439 Q310 433 312 412 L308 365
            Q308 357 316 353 Q288 310 290 275 Q278 246 303 217
            Q294 165 336 159 Q350 142 365 115 Q420 86 480 83
            Q510 88 566 117 Q652 143 649 192 Q647 210 634 220
            Q676 267 653 324 L641 352 L636 385 L634 430 Q630 457 613 460
            Q606 506 584 536 V567 Q595 573 638 652
            Q736 686 821 708 L897 744 Q924 750 950 875 V1024 Z" />
        </clipPath>
        <clipPath id="frame">
          <path d="M73 268V0H487V268A207 207 0 0 1 73 268Z" />
        </clipPath>
        <pattern id="print-dots" width="4" height="4" patternUnits="userSpaceOnUse">
          <circle cx="1" cy="1" r=".7" fill="#6d2109" opacity=".27" />
        </pattern>
        <path id="orbit-front" d="M10 270a270 99 0 0 0 540 0" transform="rotate(-22 280 270)" />
        <path id="spark" d="M0-37C3-9 8-4 32 0C8 4 3 9 0 37C-3 9-8 4-32 0C-8-4-3-9 0-37Z" />
      </defs>
      <g className="sparks" fill="currentColor">
        <use href="#spark" transform="translate(104 86) rotate(10)" />
        <use href="#spark" transform="translate(68 116) scale(.36)" />
        <use href="#spark" transform="translate(459 425) rotate(-10) scale(.8)" />
      </g>
      <g fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M10 270a270 99 0 0 1 540 0" transform="rotate(-22 280 270)" />
      </g>
      <circle cx="280" cy="268" r="207" fill="var(--orange)" />
      <circle cx="280" cy="268" r="207" fill="url(#print-dots)" />
      <use href="#orbit-front" fill="none" stroke="currentColor" strokeWidth="1.5" />
      <g clipPath="url(#frame)">
        <g clipPath="url(#silhouette)">
          <image href={import.meta.env.BASE_URL + 'profile.webp'} x="49" y="-8" width="462" height="498"
            style={{ filter: 'grayscale(1) contrast(1.12)' }} />
          <use href="#orbit-front" fill="none" stroke="white" strokeWidth="1.5" />
        </g>
      </g>
      <circle cx="34" cy="387" r="9" fill="currentColor" />
      <circle cx="512" cy="145" r="7" fill="var(--orange)" />
    </svg>
  );
}
