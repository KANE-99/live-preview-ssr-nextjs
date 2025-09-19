import Contentstack from 'contentstack';

export const Stack = Contentstack.Stack(
{ 
  api_key: process.env.api_key,
  delivery_token: process.env.delivery_token,
  environment: process.env.environment,
  live_preview: {
    enable: true,
    management_token: process.env.management_token,
    host: process.env.management_host,

    // preview_token: process.env.preview_token,
    // host: process.env.preview_host,
  },
}
)

Stack.setHost(process.env.management_host)