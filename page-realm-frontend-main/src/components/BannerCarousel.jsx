import { Splide, SplideSlide } from '@splidejs/react-splide';
import '@splidejs/splide/css';

const banners = [
  { href: '/campaign/43109/', img: 'https://c.bookwalker.jp/ex/img/f/store_top_banner/68b7c6f48fd530.24953288.jpg', alt: 'PASH！ブックス１０周年＆コミックス７周年大感謝フェア',width: "450",height: "200" },
  { href: '/campaign/43044/', img: 'https://c.bookwalker.jp/ex/img/f/store_top_banner/686745efa836d3.94401422.jpg', alt: '秋田書店 夏の陣2025' ,width: "450",height: "200" },
  { href: '/campaign/43072/', img: 'https://c.bookwalker.jp/ex/img/f/store_top_banner/68c0d4a6733052.69419879.jpg', alt: '追放者食堂へようこそ！」アニメ応援御礼フェア♪' ,width: "450",height: "200" },
  { href: '/campaign/43083/', img: 'https://c.bookwalker.jp/ex/img/f/store_top_banner/68b916a380c4d7.24182644.jpg', alt: '『八彩国の後宮物語』『忠誠心がないと言われたので婚約を解消してあげました。』他　新刊配信記念フェア' ,width: "450",height: "200" },
  { href: '/campaign/43135/', img: 'https://c.bookwalker.jp/ex/img/f/store_top_banner/68b915a1ae1ae7.22525952.jpg', alt: '『ブルーアーカイブ 便利屋68業務日誌』5配信記念フェア' ,width: "450",height: "200" },
  { href: '/campaign/43135/', img: 'https://c.bookwalker.jp/ex/img/f/store_top_banner/68b7d74ecf2933.70445598.jpg', alt: 'ラワーレコミックス３周年記念キャンペーン' ,width: "450",height: "200" },

];

export default function BannerCarousel() {
  return (
    <section
      aria-label="キャンペーンバナースライダー"
      className="t-c-banner-slider relative w-full px-[40px] py-[25px] max-w-[1280px] mx-auto"
      data-set-ga-category="carousel_banner"
    >
      <Splide
        aria-label="carousel"
        options={{
          type: 'loop',
          focus: 'center',
          perPage: 2,               // 你目前的設定就保留
          perMove: 1,
          gap: '8px',
          autoplay: true,
          interval: 3500,
          pauseOnHover: true,
          pauseOnFocus: true,
          arrows: true,
          pagination: true,
          speed: 600,
          trimSpace: false,

          // ← 還原回原本高度（不是 2 倍）
          height: '300px',
          breakpoints: {
            1024: { height: '330px', perPage: 2, gap: '6px' },
            640:  { height: '300px', perPage: 1, gap: '4px', padding: '0.5rem' },
          },

          classes: {
            arrows:     't-c-banner-slider__arrows splide__arrows',
            arrow:      't-c-banner-slider__arrow splide__arrow',
            prev:       't-c-banner-slider__arrow--prev splide__arrow--prev',
            next:       't-c-banner-slider__arrow--next splide__arrow--next',
            pagination: 't-c-banner-slider__pager-pagination splide__pagination',
            page:       'splide__pagination__page',
          },
        }}
        // 保險起見：初始化後強制播放一次（不改視覺）
        onMounted={(splide) => splide.Components.Autoplay?.play()}
      >
        {banners.map((b, i) => (
          <SplideSlide key={i}>
            <a href={b.href} title={b.alt} className="block overflow-hidden">
              {/* 完整顯示、不裁切、不變形 */}
              <img
                src={b.img}
                alt={b.alt}
                className="w-full h-full object-contain rounded-xl bg-neutral-50"
                loading="lazy"
              />
            </a>
          </SplideSlide>
        ))}
      </Splide>

      {/* 只保留基礎視覺，不再動寬高 */}
      <style>{`
        .t-c-banner-slider .splide__slide {
          transition: transform 240ms ease, opacity 240ms ease, box-shadow 240ms ease;
          opacity: .66;
          transform: scale(.92);
        }
        .t-c-banner-slider .splide__slide.is-prev,
        .t-c-banner-slider .splide__slide.is-next {
          opacity: .85;
          transform: scale(.96);
        }
        .t-c-banner-slider .splide__slide.is-active {
          opacity: 1;
          transform: scale(1);
          z-index: 1;
          box-shadow: 0 10px 24px rgba(0,0,0,.12);
        }
        .t-c-banner-slider .splide__arrow {
          background: rgba(255,255,255,.85);
          width: 40px; height: 40px; border-radius: 9999px;
        }
        .t-c-banner-slider .splide__pagination__page {
          width: 10px; height: 10px; border-radius: 9999px;
          background: #d4d4d4; opacity: .8;
        }
        .t-c-banner-slider .splide__pagination__page.is-active {
          background: #C86B42; opacity: 1; transform: scale(1.1);
        }
      `}</style>
    </section>
  );
}
