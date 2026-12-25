import Image from "next/image"
import styles from "./pixel-desk.module.css"

export function PixelDesk() {
  return (
    <div className={styles.desk}>
      <Image
        src="/pystudio.webp"
        width={1536}
        height={1024}
        sizes="(max-width: 470px) 83vw, (max-width: 760px) 390px, (max-width: 1230px) 42vw, 507px"
        alt="A pixel cat napping on a lavender computer running Python"
        preload
      />
      {/* Pixel coordinates match the source illustration at every image size. */}
      <svg viewBox="0 0 1536 1024" aria-hidden="true">
        <defs>
          <path id="desk-z" d="M0 0h60v24H48v12H36v12H24v12h36v14H0V50h12V38h12V26h12V14H0Z" />
          <path id="desk-star" d="M-7 -72H7v44h7v14h14v7h44V7H28v7H14v14H7v44H-7V28h-7V14h-14V7h-44V-7h44v-7h14v-14h7Z" />
        </defs>
        <g fill="#ffdfff" transform="translate(371 75)">
          <use href="#desk-z" className={styles.sleep} />
          <use href="#desk-z" className={styles.sleep} />
        </g>
        <g fill="#fffde0">
          <g transform="translate(239 266)"><use href="#desk-star" className={styles.star} /></g>
          <g transform="translate(1145 169)"><use href="#desk-star" className={styles.star} /></g>
          <g transform="translate(1448 439)"><use href="#desk-star" className={styles.star} /></g>
        </g>
        <g fill="none" stroke="#e9d5ff" strokeWidth="15">
          <path className={styles.steam} d="M185 507v-20h12v-21h-13v-22h-12v-32h14v-22" />
          <path className={styles.steam} d="M216 453v-19h-14v-19h-12v-30h13v-19h12v-24" />
        </g>
        <path className={styles.cursor} fill="#200238" d="M491 595h41v16h-41z" />
        <path className={styles.led} fill="#85ffe4" d="M728 693h27v21h-27z" />
      </svg>
    </div>
  )
}
