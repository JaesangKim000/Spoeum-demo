import AWS from 'aws-sdk'

const uploadS3 = (userId, type, file) => {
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
			Bucket: '버킷명',
			Key: `${type}_${userId}.${fileExt}`,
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
