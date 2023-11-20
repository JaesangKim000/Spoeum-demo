const CDN_ENDPOINT = process.env.REACT_APP_CDN_ENDPOINT
export const FETCH_HEADER_OPTIONS = {
	Accept: '*/*',
	'Access-Control-Allow-Origin': CDN_ENDPOINT,
	'AcceptAccess-Control-Request-Headers': 'content-type',
	'Content-Type': 'application/json',
	'Access-Control-Allow-Credentials': true,
}


