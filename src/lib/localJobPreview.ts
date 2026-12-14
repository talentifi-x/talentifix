export function isLocalJobPreview() {
  return (
    process.env.LOCAL_JOB_PREVIEW === "1" &&
    process.env.HOSTNAME === "127.0.0.1" &&
    !process.env.VERCEL
  );
}
