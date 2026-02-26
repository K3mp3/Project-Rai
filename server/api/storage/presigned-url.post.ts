import { PutObjectCommand } from '@aws-sdk/client-s3'
import { getSignedUrl } from '@aws-sdk/s3-request-presigner'

export default defineEventHandler(async (event) => {
  const body = await readBody(event)
  const { fileName, fileType } = body
  
  if (!fileName || !fileType) {
    throw createError({
      statusCode: 400,
      statusMessage: 'Missing fileName or fileType',
    })
  }

  const client = useR2Client()
  if (!client) {
    throw createError({
      statusCode: 500,
      statusMessage: 'R2 client not configured',
    })
  }

  const config = useRuntimeConfig()
  const key = `${Date.now()}-${fileName}`

  const command = new PutObjectCommand({
    Bucket: config.r2BucketName,
    Key: key,
    ContentType: fileType,
  })

  try {
    const url = await getSignedUrl(client, command, { expiresIn: 3600 })
    return {
      uploadUrl: url,
      key: key,
      publicUrl: `https://pub-${config.r2AccountId}.r2.dev/${key}` // Example public URL structure
    }
  } catch (error) {
    console.error('Error generating signed URL:', error)
    throw createError({
      statusCode: 500,
      statusMessage: 'Failed to generate upload URL',
    })
  }
})
