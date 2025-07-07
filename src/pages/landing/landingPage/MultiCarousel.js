import Carousel from 'react-multi-carousel'
import 'react-multi-carousel/lib/styles.css'
import styles from './MultiCarousel.module.scss'
import React from 'react'

const MultiCarousel = () => {
	const responsive = {
		desktop: {
			breakpoint: { max: 3000, min: 1024 },
			items: 5,
			slidesToSlide: 1, // optional, default to 1.
		},
		tablet: {
			breakpoint: { max: 1024, min: 464 },
			items: 2,
			slidesToSlide: 2, // optional, default to 1.
		},
		mobile: {
			breakpoint: { max: 464, min: 0 },
			items: 1,
			slidesToSlide: 1, // optional, default to 1.
		},
	}

	return (
		<Carousel
			swipeable={false}
			draggable={false}
			showDots={false}
			infinite={true}
			autoPlay={true}
			arrows={false}
			responsive={responsive}
			autoPlaySpeed={3000}
			keyBoardControl={true}
			// customTransition="all .5"

			transitionDuration={3000}
			containerClass="carousel-container"
			removeArrowOnDeviceType={['tablet', 'mobile']}
			itemClass="carousel-item-padding-40-px">
			<div>Item 1</div>
			<div>Item 2</div>
			<div>Item 3</div>
			<div>Item 4</div>
			<div>Item 5</div>
		</Carousel>
	)
}

export default MultiCarousel
