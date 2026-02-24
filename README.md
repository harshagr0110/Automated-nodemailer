# Vercel Tracker Deploy Folder

This folder contains only the files needed to deploy the email tracking endpoint.

## Deploy steps

1. Push this folder to a GitHub repo.
2. Import that repo in Vercel.
3. Set environment variable in Vercel:
   - `MONGODB_URI`
4. Deploy.

## Test URL

After deploy, test:

`https://<your-vercel-domain>/track/test123`

Expected response: `200` with `Content-Type: image/gif`.
