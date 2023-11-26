import numeral from 'numeral'

export const formattingPrice = (price) => numeral(price).format('0,0')
