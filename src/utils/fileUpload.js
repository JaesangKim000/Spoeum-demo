import AWS from 'aws-sdk'

export const convertURLtoFile = async (url) => {
	const response = await fetch(url)
	const data = await response.blob()
	const ext = data.type.split('/').pop()
	const metadata = { type: data.type }
	return new File([data], `temp.${ext}`, metadata)
}

export const uploadS3 = (userId, type, file) => {
	const REGION = process.env.REACT_APP_S3_REGION
	const ACCESS_KEY_ID = process.env.REACT_APP_S3_ACCESS_KEY_ID
	const SECRET_ACCESS_KEY_ID = process.env.REACT_APP_S3_SECRET_ACCESS_KEY_ID

	AWS.config.update({
		region: REGION,
		accessKeyId: ACCESS_KEY_ID,
		secretAccessKey: SECRET_ACCESS_KEY_ID,
	})

	const fileName = file.name
	const lastDot = fileName.lastIndexOf('.')
	const fileExt = fileName.substring(lastDot, fileName.length).toLowerCase()

	const upload = new AWS.S3.ManagedUpload({
		params: {
			ACL: 'public-read',
			Bucket: 'spoeum',
			Key: `${type}/${userId}${fileExt}`,
			Body: file,
		},
	})

	upload
		.promise()
		.then((value) => {
			console.log(value)
		})
		.catch((errors) => {
			console.log(errors)
		})
}
