// Since Swiper uses a shadow DOM in their web component, styling injection only works for inline styling.

const SwiperStyles = `
    :host {
        --swiper-navigation-size: 18px;
        --swiper-navigation-color: var(--color-neutral-10);
    }

    .swiper {
        max-width: 100%;
        max-height: 100%;
    }

    .swiper-pagination {
        display: flex;
        justify-content: center;
        align-items: center;
        width: 4rem;
        height: 4rem;
        left: unset;
        right: 4rem;
        bottom: 0;
        font-family: var(--font-family);
        font-weight: var(--font-weight-bold);
        background-color: var(--color-neutral-950);
    }

    .swiper-horizontal .swiper-button-next.swiper-button-disabled,
    .swiper-horizontal .swiper-button-prev.swiper-button-disabled {
        color: transparent;
        opacity: unset;
    }

    .swiper-horizontal .swiper-button-prev,
    .swiper-horizontal .swiper-button-next {
        color: var(--color-neutral-10);
        top: unset;
        bottom: 0;
    }

    .swiper-horizontal .swiper-button-prev {
        left: unset;
        right: 8rem;
        width: 4rem;
        height: 4rem;
        background-color: var(--color-neutral-950);
    }

    .swiper-horizontal .swiper-button-next {
        right: 0;
        width: 4rem;
        height: 4rem;
        background-color: var(--color-neutral-950);
    }

    .swiper-button-next svg, .swiper-button-prev svg {
        width: unset;
        height: unset;
    }
`;

export default SwiperStyles;
