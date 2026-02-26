import { S3Client } from '@aws-sdk/client-s3'

export const useR2Client = () => {
  const config = useRuntimeConfig()
  
  if (!config.r2AccountId || !config.r2AccessKeyId || !config.r2SecretAccessKey) {
    console.warn('R2 credentials missing in runtime config')
    return null
  }

  return new S3Client({
    region: 'auto',
    endpoint: `https://${config.r2AccountId}.r2.cloudflarestorage.com`,
    credentials: {
      accessKeyId: config.r2AccessKeyId,
      secretAccessKey: config.r2SecretAccessKey,
    },
  })
}
