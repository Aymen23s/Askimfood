const config = {
  async rewrites() {
    return {
      beforeFiles: [{
        source: "/",
        has: [{ type: "host", value: "staff-askim\\.vercel\\.app" }],
        destination: "/staff",
      }],
      afterFiles: [],
      fallback: [],
    };
  },
};

export default config;
