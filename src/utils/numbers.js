import numeral from 'numeral'

export const formattingPrice = (price) => (!!price ? numeral(price).format('0,0') : 0)
export const parsePriceToNumber = (value) =>
	!!value ? parseInt(value.replace(/\$\s?|(,*)/g, '')) : 0
